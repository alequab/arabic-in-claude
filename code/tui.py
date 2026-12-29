"""Runs the real Claude Code in a pseudo console and takes text snapshots of its screen.

Every run has its own folder with its own home, config and sample project, and talks only to `fake_api.py`.

    python tui.py --mod ..\\mod --terminal wt --run try1 "type:/" "wait:/help" "shot:menu"

Steps: type:TEXT  key:NAME[*TIMES]  prompt:TEXT (types it and presses Enter)  wait:TEXT  click:TEXT  settle  sleep:SECONDS
shot:NAME (writes NAME.txt and NAME.ansi in the run's folder)
"""

import argparse
import json
import os
import re
import shutil
import subprocess
import sys
import threading
import time
from pathlib import Path

import pyte
from wcwidth import wcwidth
from winpty import PTY, Backend

import fake_api

ROOT = Path(__file__).resolve().parent.parent
TMP = ROOT / ".tmp"
DUMMY_KEY = "dummy-key-for-the-local-stand-in-0000"

# What each terminal sets. Claude Code decides from these whether the terminal reorders right-to-left text itself.
TERMINALS = {
    "none": {},
    "wt": {"WT_SESSION": "00000000-0000-0000-0000-000000000000"},
    "vscode": {"TERM_PROGRAM": "vscode", "TERM_PROGRAM_VERSION": "1.107.0"},
}
KEPT = """ALLUSERSPROFILE COMSPEC COMMONPROGRAMFILES COMMONPROGRAMFILES(X86) COMMONPROGRAMW6432 NUMBER_OF_PROCESSORS OS PATH
PATHEXT PROCESSOR_ARCHITECTURE PROGRAMDATA PROGRAMFILES PROGRAMFILES(X86) PROGRAMW6432 SYSTEMDRIVE SYSTEMROOT WINDIR""".split()
KEYS = {
    "enter": "\r", "esc": "\x1b", "tab": "\t", "shift+tab": "\x1b[Z", "space": " ", "backspace": "\x7f",
    "up": "\x1b[A", "down": "\x1b[B", "right": "\x1b[C", "left": "\x1b[D",
    "pageup": "\x1b[5~", "pagedown": "\x1b[6~", "home": "\x1b[H", "end": "\x1b[F",
    **{f"ctrl+{letter}": chr(ord(letter) - 96) for letter in "abcdefghijklmnopqrstuvwxyz"},
}  # fmt: skip

STRINGS = re.compile(r"\x1b[\]P_^X].*?(?:\x07|\x1b\\)", re.S)  # titles, links, queries: nothing on the screen
CSI = re.compile(r"\x1b\[([<=>?]?)([\d;:]*)([ -/]*)([@-~])")
UNFINISHED = re.compile(r"\x1b(?:\[[<=>?\d;: -/]*|[\]P_^X][^\x07]*)?$")
INVISIBLE = re.compile("([\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff])")


def git_bash():
    """Git Bash next to the git on PATH. Without it Claude Code has no Bash tool here, as it does not find a Scoop git."""
    try:
        folder = subprocess.run(["git", "--exec-path"], capture_output=True, text=True, timeout=10).stdout.strip()
        bash = Path(folder).parents[2] / "bin" / "bash.exe"
        return {"CLAUDE_CODE_GIT_BASH_PATH": str(bash)} if bash.exists() else {}
    except (OSError, IndexError):
        return {}


def surroundings(home, url):
    """The environment of a run: its own home and config, the stand-in for the network, and nothing of this session."""
    home = str(home)
    variables = {name: os.environ[name] for name in KEPT if name in os.environ}
    variables |= {
        "HOME": home, "USERPROFILE": home, "APPDATA": home, "LOCALAPPDATA": home,
        "TEMP": str(Path(home) / "temp"), "TMP": str(Path(home) / "temp"),
        "CLAUDE_CONFIG_DIR": str(Path(home) / "config"),
        "ANTHROPIC_BASE_URL": url, "ANTHROPIC_API_KEY": DUMMY_KEY,
        "EDITOR": "whoami", "VISUAL": "whoami",  # opens no window for commands that start an editor
        "HTTPS_PROXY": url, "HTTP_PROXY": url, "NO_PROXY": "127.0.0.1",  # the stand-in refuses every other host
        "DISABLE_TELEMETRY": "1", "DISABLE_ERROR_REPORTING": "1", "DISABLE_AUTOUPDATER": "1",
        "CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC": "1",
        "ENABLE_TOOL_SEARCH": "false",  # every tool can be called at once
    }  # fmt: skip
    return variables | git_bash()


def claude_version(program):
    """`2.1.353`, asked with none of this session's variables."""
    env = {name: os.environ[name] for name in KEPT if name in os.environ}
    env |= {"USERPROFILE": str(TMP / "home"), "CLAUDE_CONFIG_DIR": str(TMP / "home" / "config"), "DISABLE_AUTOUPDATER": "1"}
    return subprocess.run([program, "--version"], env=env, capture_output=True, text=True, timeout=30).stdout.split()[0]


def claude_program(given=None):
    program = given or os.environ.get("CLAUDE_BIN") or "claude"
    found = shutil.which(program)
    if found is None:
        raise SystemExit(f"Claude Code not found: {program}")
    return found


def unlock(remove, path, _):
    """Git makes its object files read-only, and Windows does not delete those."""
    os.chmod(path, 0o700)
    remove(path)


class Screen(pyte.Screen):
    """pyte drops the direction marks and what follows them; this keeps each one with the letter before it."""

    def draw(self, data):
        for part in INVISIBLE.split(data):
            if not INVISIBLE.fullmatch(part):
                super().draw(part)
                continue
            line = self.buffer[self.cursor.y]
            at = max(self.cursor.x - 1, 0)
            line[at] = line[at]._replace(data=line[at].data + part)


class Tui:
    def __init__(self, run, claude=None, mods=(), terminal="none", size=(120, 40), env=None, args=(), script="plain", settings=None,
                 files=None, config=None, git=False):  # fmt: skip
        """`settings`, `config`: settings.json and more of .claude.json. `files`: more files of the sample project.
        `git`: whether they are committed."""
        self.folder = TMP / "runs" / run
        if self.folder.exists():
            shutil.rmtree(self.folder, onexc=unlock)
        self.home, self.sample = self.folder / "home", self.folder / "sample"
        for folder in (self.home / "temp", self.home / "config", self.sample):
            folder.mkdir(parents=True)
        self.api = fake_api.start(self.sample, script, self.folder / "api.log")
        url = f"http://127.0.0.1:{self.api.server_port}"
        self.prepare(settings or {}, files or {}, config or {}, git)

        self.program = claude_program(claude)
        command = [self.program, "--debug-file", str(self.folder / "debug.log")]
        for mod in mods:
            # A copy, because Claude Code writes its type files into the folder it loads.
            copy = self.folder / "mods" / Path(mod).name
            shutil.copytree(mod, copy)
            command += ["--plugin-dir", str(copy)]
        command += args

        variables = surroundings(self.home, url)
        variables |= TERMINALS[terminal] | (env or {})

        self.raw, self.rest, self.changed = [], "", time.monotonic()
        self.screen = Screen(*size)
        self.stream = pyte.Stream(self.screen)
        self.lock = threading.Lock()
        self.pty = PTY(*size, backend=Backend.ConPTY)
        block = "".join(f"{name}={value}\0" for name, value in variables.items()) + "\0"
        self.pty.spawn(self.program, " " + subprocess.list2cmdline(command[1:]), str(self.sample), block)
        self.pid = self.pty.pid
        threading.Thread(target=self.pump, daemon=True).start()

    def prepare(self, settings, files, more, git):
        """Writes the sample project, and a config folder where the first-run questions are already answered."""
        (self.sample / "README.md").write_text("# Sample\n\nA small project for tests.\n", encoding="utf-8")
        (self.sample / "notes.txt").write_text("first line\nsecond line\nthird line\n", encoding="utf-8")
        for name, content in files.items():
            (self.sample / name).parent.mkdir(parents=True, exist_ok=True)
            (self.sample / name).write_text(content, encoding="utf-8")
        # Its own repository also stops the search for project files above this folder.
        subprocess.run(["git", "init", "-q"], cwd=self.sample, check=True, capture_output=True)
        if git:
            for command in (["add", "."], ["-c", "user.name=test", "-c", "user.email=test@localhost", "commit", "-qm", "First"]):
                subprocess.run(["git", *command], cwd=self.sample, check=True, capture_output=True)
        settings = {"claudeMdExcludes": [(ROOT / "CLAUDE.md").as_posix()], **settings}
        config = {
            "hasCompletedOnboarding": True,
            "lastOnboardingVersion": "99.0.0",
            "theme": "dark",
            "customApiKeyResponses": {"approved": [DUMMY_KEY[-20:]], "rejected": []},
            "projects": {str(self.sample).replace("\\", "/"): {"hasTrustDialogAccepted": True, "hasCompletedProjectOnboarding": True}},
            **more,
        }
        (self.home / "config" / ".claude.json").write_text(json.dumps(config), encoding="utf-8")
        (self.home / "config" / "settings.json").write_text(json.dumps(settings), encoding="utf-8")

    def pump(self):
        while True:
            try:
                data = self.pty.read(blocking=True)
            except Exception:
                return  # the console is closed
            if not data:
                time.sleep(0.01)
                if not self.pty.isalive():
                    return
                continue
            with self.lock:
                self.raw.append(data)
                data = STRINGS.sub("", self.rest + data)
                cut = UNFINISHED.search(data)
                self.rest = data[cut.start():] if cut else ""
                data = data[: cut.start()] if cut else data
                self.stream.feed(CSI.sub(self.keep, data))
                self.changed = time.monotonic()

    @staticmethod
    def keep(match):
        """Drops the control sequences that pyte would print as text."""
        private, numbers, middle, final = match.groups()
        known = not middle and ":" not in numbers and (not private or (private == "?" and final in "hl"))
        return match[0] if known else ""

    def text(self):
        with self.lock:
            lines = []
            for y in range(self.screen.lines):
                row, line, skip = self.screen.buffer[y], "", False
                for x in range(self.screen.columns):
                    if not skip:
                        line += row[x].data
                    skip = not skip and wcwidth(row[x].data[:1] or " ") == 2
                lines.append(line.rstrip(" "))
            return "\n".join(lines).rstrip("\n") + "\n"

    def alive(self):
        return self.pty.isalive()

    def type(self, value):
        for letter in value:
            self.pty.write(letter)
            time.sleep(0.015)

    def key(self, name, times=1):
        for _ in range(times):
            self.pty.write(KEYS[name])
            time.sleep(0.08)

    def click(self, wanted):
        """Clicks on the first place where the screen shows the text; False when it does not."""
        for y, line in enumerate(self.text().splitlines(), 1):
            if wanted in line:
                x = line.index(wanted) + 1
                self.pty.write(f"\x1b[<0;{x};{y}M")
                self.pty.write(f"\x1b[<0;{x};{y}m")
                return True
        return False

    def prompt(self, value):
        self.type(value)
        self.settle(0.4, 3)
        self.key("enter")

    def wait(self, wanted, timeout=15):
        """Waits until the screen shows the text (or the regular expression); False when the time is up."""
        end = time.monotonic() + timeout
        while time.monotonic() < end:
            shown = self.text()
            if wanted.search(shown) if isinstance(wanted, re.Pattern) else wanted in shown:
                return True
            if not self.alive():
                return False
            time.sleep(0.05)
        return False

    def settle(self, quiet=0.7, timeout=8):
        """Waits until nothing was drawn for `quiet` seconds."""
        end = time.monotonic() + timeout
        time.sleep(0.1)
        while time.monotonic() < end:
            if time.monotonic() - self.changed > quiet:
                return True
            time.sleep(0.05)
        return False

    def ready(self, timeout=30):
        """Waits for the prompt box; answers a question about the folder or the key if one still comes."""
        end = time.monotonic() + timeout
        while time.monotonic() < end:
            self.settle(0.7, 5)
            shown = self.text()
            if re.search(r"trust this folder|Do you want to use this API key", shown):
                self.key("up" if "API key" in shown else "enter")
                if "API key" in shown:
                    self.key("enter")
            elif re.search(r"^\s*[❯>]", shown, re.M):
                return True
            elif not self.alive():
                break
        raise RuntimeError(f"Claude Code did not get to its prompt. Screen:\n{self.text()}")

    def save(self, name, folder=None):
        folder = Path(folder or self.folder)
        folder.mkdir(parents=True, exist_ok=True)
        (folder / f"{name}.txt").write_text(self.text(), encoding="utf-8", newline="\n")
        with self.lock:
            (folder / f"{name}.ansi").write_text("".join(self.raw), encoding="utf-8", newline="")

    def close(self):
        """Ends Claude Code and everything it started, by process id."""
        if self.alive():
            subprocess.run(["taskkill", "/PID", str(self.pid), "/T", "/F"], capture_output=True)
        self.api.shutdown()
        self.api.server_close()

    def __enter__(self):
        return self

    def __exit__(self, *_):
        self.close()

    def step(self, step):
        """One step of the command line; False when a wait ran out of time."""
        verb, _, value = step.partition(":")
        if verb == "key":
            name, _, times = value.partition("*")
            self.key(name, int(times or 1))
        elif verb in ("wait", "click"):
            return getattr(self, verb)(value)
        elif verb == "settle":
            return self.settle()
        elif verb == "sleep":
            time.sleep(float(value))
        elif verb == "shot":
            self.save(value)
        elif verb in ("type", "prompt"):
            getattr(self, verb)(value)
        else:
            raise SystemExit(f"Unknown step: {step}")
        return True


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("steps", nargs="*")
    parser.add_argument("--claude", help="the program (default: CLAUDE_BIN, then claude on PATH)")
    parser.add_argument("--mod", action="append", default=[], help="folder of a mod to load; may be repeated")
    parser.add_argument("--terminal", choices=TERMINALS, default="none")
    parser.add_argument("--size", default="120x40", help="columns x rows")
    parser.add_argument("--env", action="append", default=[], help="NAME=VALUE; may be repeated")
    parser.add_argument("--arg", action="append", default=[], help="one more argument for claude; may be repeated")
    parser.add_argument("--settings", type=json.loads, help="settings.json of the run, as JSON")
    parser.add_argument("--script", default="plain", choices=fake_api.SCRIPTS, help="answer to a prompt that names no script")
    parser.add_argument("--git", action="store_true", help="commit the sample project first, for /diff")
    parser.add_argument("--run", default="tui", help="name of the run's folder in .tmp\\runs; parallel runs need their own")
    options = parser.parse_args()
    sys.stdout.reconfigure(encoding="utf-8")

    size = tuple(int(number) for number in options.size.split("x"))
    env = dict(pair.split("=", 1) for pair in options.env)
    failed = False
    with Tui(options.run, options.claude, options.mod, options.terminal, size, env, options.arg, options.script,
             options.settings, git=options.git) as app:
        app.ready()
        for step in options.steps or ["shot:start"]:
            if not app.step(step):
                print(f"Time ran out: {step}", file=sys.stderr)
                failed = True
        app.settle(timeout=2)
        print(app.text())
        print(f"Run folder: {app.folder}")
    return failed


if __name__ == "__main__":
    sys.exit(main())
