"""Plays the part of an app that hosts Claude Code, such as the desktop app, and lists what stays in English there.

    python app.py [--claude <program>] [--mod ..\\mod] [--surface desktop] [--all] ["command arguments" ...]

An app starts Claude Code without a terminal, joins it as a surface, and asks it for each row that it draws. This does the
same against `fake_api.py`. It checks the menu, then runs each command and asks for its printed text as the app would.
With no commands it runs those in COMMANDS. `--surface web` plays a cloud session on claude.ai/code: no surface joins, so
nothing asks a mod to draw, and what counts is the menu, the texts and the toasts as Claude Code sends them.
`--all` shows the Arabic lines too. Exit code 1 when a line stays in English.
"""

import argparse
import json
import queue
import re
import shutil
import subprocess
import sys
import threading
import time

import fake_api
from tui import ROOT, TMP, claude_program, surroundings, unlock

ARABIC = re.compile(r"[\u0600-\u06ff]")
WORD = re.compile(r"[A-Za-z]{2,}")
CODE = re.compile(r"`[^`]*`")
SENTENCE = re.compile(r"\b[a-z]{2,}(?: [a-z]{2,}){2,}\b")  # an English part in an Arabic line
VIEWPORT = {"columns": 120, "rows": 50}
ENTRY = {"desktop": "claude-desktop", "vscode": "claude-vscode", "mobile": "claude-desktop", "web": "remote"}

# Commands that print a text by themselves. Each can be asked in more than one way. `/config` alone is left out: it prints a
# line of names and values for each setting, and those would count as English.
COMMANDS = [
    "/context", "/usage", "/agents", "/focus", "/diff", "/help", "/plugin", "/reload-skills", "/reload-plugins",
    "/goal", "/goal clear", "/recap", "/compact", "/workflow-launch-exec", "/__remote-workflow",
    "/rename", "/rename sample", "/list-agents", "/color red", "/color default", "/color nonsense",
    "/model", "/model sonnet", "/model opusplan", "/model nonsense", "/model default", "/model help",
    "/mcp", "/mcp reconnect", "/mcp enable nonsense", "/mcp nonsense",
    "/effort", "/effort help", "/effort nonsense", "/effort low", "/effort medium", "/effort high", "/effort xhigh",
    "/effort max", "/effort auto", "/effort ultracode", "/effort ultracode off", "/fast", "/fast off", "/fast nonsense",
    "/output-style", "/output-style Concise", "/output-style", "/output-style nonsense", "/output-style default",
    "/autocompact", "/autocompact 500k", "/autocompact 5m", "/autocompact", "/autocompact nonsense", "/autocompact auto",
    "/config nonsense", "/config nonsense=1", "/config tips=false", "/config tips=2", "/config editor=nonsense",
    "/config theme=nonsense", "/config model=nonsense", "/config outputStyle=nonsense", "/config permissionMode=plan",
    "/config thinking=false", "/config chrome=true", "/config chrome=false", "/config autoUpdatesChannel=stable",
]  # fmt: skip


class App:
    """One session of Claude Code, hosted as the desktop app hosts it."""

    def __init__(self, run, claude=None, mods=(), surface="desktop", script="plain", args=()):
        self.folder, self.surface = TMP / "runs" / run, surface
        if self.folder.exists():
            shutil.rmtree(self.folder, onexc=unlock)
        home, self.sample = self.folder / "home", self.folder / "sample"
        for folder in (home / "temp", home / "config", self.sample):
            folder.mkdir(parents=True)
        (self.sample / "README.md").write_text("# Sample\n", encoding="utf-8")
        (self.sample / "notes.txt").write_text("first line\nsecond line\n", encoding="utf-8")
        subprocess.run(["git", "init", "-q"], cwd=self.sample, check=True, capture_output=True)
        self.api = fake_api.start(self.sample, script, self.folder / "api.log")

        command = [claude_program(claude), "-p", "--input-format", "stream-json", "--output-format", "stream-json", "--verbose",
                   "--permission-prompt-tool", "stdio", "--debug-file", str(self.folder / "debug.log"), *args]  # fmt: skip
        for mod in mods:
            copy = self.folder / "mods" / mod.name
            shutil.copytree(mod, copy)
            command += ["--plugin-dir", str(copy)]
        env = surroundings(home, f"http://127.0.0.1:{self.api.server_port}") | {"CLAUDE_CODE_ENTRYPOINT": ENTRY[surface]}
        if surface == "web":
            env["CLAUDE_CODE_REMOTE"] = "true"
        self.process = subprocess.Popen(command, cwd=self.sample, env=env, stdin=subprocess.PIPE, stdout=subprocess.PIPE,
                                        stderr=subprocess.DEVNULL, text=True, encoding="utf-8")  # fmt: skip
        self.rows, self.asked = queue.Queue(), 0
        threading.Thread(target=self.listen, daemon=True).start()
        started = self.request("initialize", timeout=30)
        self.menu = started["commands"]
        if surface != "web":  # claude.ai/code joins as no surface, so nothing asks a mod to draw there
            self.request("ui_attach", surface=surface, client_id="app", viewport=VIEWPORT)

    def listen(self):
        for line in self.process.stdout:
            self.rows.put(line)

    def send(self, row):
        self.process.stdin.write(json.dumps(row) + "\n")
        self.process.stdin.flush()

    def next(self, timeout=1.0):
        """The next row that Claude Code writes, or None when it stays quiet. A permission is granted at once."""
        try:
            row = json.loads(self.rows.get(timeout=timeout))
        except (queue.Empty, ValueError):
            return None
        if row.get("subtype") == "commands_changed":
            self.menu = row["commands"]
        if row.get("type") == "control_request" and row["request"].get("subtype") == "can_use_tool":
            answer = {"behavior": "allow", "updatedInput": row["request"]["input"]}
            response = {"subtype": "success", "request_id": row["request_id"], "response": answer}
            self.send({"type": "control_response", "response": response})
        return row

    def request(self, subtype, timeout=10, **fields):
        """Asks Claude Code for something, and gives its answer."""
        self.asked += 1
        name, end = f"ask-{self.asked}", time.monotonic() + timeout
        self.send({"type": "control_request", "request_id": name, "request": {"subtype": subtype, **fields}})
        while time.monotonic() < end:
            row = self.next()
            if row and row.get("type") == "control_response" and row["response"].get("request_id") == name:
                if row["response"]["subtype"] == "error":
                    raise RuntimeError(f"{subtype}: {row['response']['error']}")
                return row["response"].get("response") or {}
        raise RuntimeError(f"{subtype}: no answer")

    def draw(self, component, props, instance="one"):
        """What the app would draw for a row: the mod's tree, or Claude Code's own row with the props that it gets."""
        return self.request("ui_render", surface=self.surface, component=component, instance_id=instance, props=props,
                            client_id="app", viewport=VIEWPORT)  # fmt: skip

    def prompt(self, text, timeout=20):
        """Sends a prompt or a command, and gives every row up to the end of the turn."""
        self.send({"type": "user", "message": {"role": "user", "content": text}, "parent_tool_use_id": None, "session_id": ""})
        rows, end = [], time.monotonic() + timeout
        while time.monotonic() < end:
            row = self.next()
            if row:
                rows.append(row)
                if row.get("type") == "result":
                    break
        return rows

    def close(self):
        try:
            self.process.stdin.close()
            self.process.wait(8)
        except (subprocess.TimeoutExpired, OSError):
            subprocess.run(["taskkill", "/PID", str(self.process.pid), "/T", "/F"], capture_output=True)
        self.api.shutdown()
        self.api.server_close()

    def __enter__(self):
        return self

    def __exit__(self, *_):
        self.close()


def words_of(node):
    """The texts in a tree, in order."""
    if isinstance(node, str):
        yield node
    elif isinstance(node, dict):
        props = node.get("props") or {}
        yield from (props[name] for name in ("text", "source", "label") if isinstance(props.get(name), str))
        for child in node.get("children") or []:
            yield from words_of(child)


def printed(app, command):
    """Each text that a command prints, as the app would draw it. The web gets it as it is, and a toast as a row of its own."""
    for row in app.prompt(command):
        content = row.get("message", {}).get("content") if isinstance(row.get("message"), dict) else None
        if row.get("type") == "user" and row.get("isReplay"):  # what `/compact` and a change of the model print
            texts = re.findall(r"<local-command-stdout>(.*?)</local-command-stdout>", str(content), re.S)
        elif row.get("type") == "assistant":
            texts = [block["text"] for block in content if block.get("type") == "text"]
        elif row.get("subtype") == "ui_toast" and app.surface == "web":
            texts = [row["text"]]
        else:
            continue
        run = row.get("local_command_run") or {"command": command[1:].split()[0], "args": ""}
        for text in texts:
            if app.surface == "web":
                yield text
                continue
            props = {"command": run["command"], "args": run.get("args", ""), "text": text, "isErrored": False}
            drawn = app.draw("CommandOutput", props, instance=str(app.asked))
            is_row = drawn["tree"].get("type") == "engine"
            yield drawn["props"]["text"] if is_row else "\n".join(words_of(drawn["tree"]))


def count_menu(menu):
    english = [row["name"] for row in menu if not ARABIC.search(row["description"])]
    print(f"menu: {len(menu) - len(english)} of {len(menu)} commands in Arabic", *english)


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("commands", nargs="*", help="commands to run, each with its arguments in one text, with or without the /")
    parser.add_argument("--claude", help="the program (default: CLAUDE_BIN, then claude on PATH)")
    parser.add_argument("--mod", default=str(ROOT / "mod"), help="folder of the mod")
    parser.add_argument("--surface", choices=ENTRY, default="desktop")
    parser.add_argument("--all", action="store_true", help="show the lines that are in Arabic too")
    parser.add_argument("--run", default="app", help="name of the run's folder; parallel runs need their own")
    options = parser.parse_args()
    sys.stdout.reconfigure(encoding="utf-8")

    left = 0
    with App(options.run, options.claude, [type(ROOT)(options.mod)], options.surface) as app:
        menu = app.menu
        count_menu(menu)
        for command in [f"/{one.removeprefix('/')}" for one in options.commands] or COMMANDS:
            print(f"\n{command}")
            for text in printed(app, command):
                for line in text.splitlines():
                    is_english = bool(SENTENCE.search(CODE.sub(" ", line)) if ARABIC.search(line) else WORD.search(line))
                    left += is_english
                    if is_english or (options.all and line.strip()):
                        print(f"  {'EN' if is_english else '  '} {line}")
        if app.menu is not menu:
            print("\nafter commands_changed")
            count_menu(app.menu)
    print(f"\n{left} lines stay in English. Some hold only names and values.")
    return left > 0


if __name__ == "__main__":
    sys.exit(main())
