"""Runs the real app through a set of scenes and writes the English texts that it hands to a mod.

    python collect.py                       all scenes, `claude` on PATH
    python collect.py --claude <program>    all scenes, another version; the results are merged
    python collect.py help config api-bash  only these scenes
    python collect.py --list

Writes `.tmp\\collected\\` (commands.json, config.json, tips.json, render.json,
modes.json, rows.json) and one text file for each screen in
`.tmp\\screens\\<version>\\`. Each scene is a run of its own, and several go at the same time (--jobs).
"""

import argparse
import json
import re
import sys
import time
import traceback
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import tui

OUT, SCREENS = tui.TMP / "collected", tui.TMP / "screens"
COLLECTOR = Path(__file__).resolve().parent / "collector"
SCENES = {}  # name: (function, options for Tui)
MANUAL = ("--permission-mode", "default")  # asks before each change; auto mode is the default since 2.1.35x


def scene(name, **options):
    def add(function):
        SCENES[name] = (function, options)
        return function

    return add


class Shots:
    """Saves the screens of one scene."""

    def __init__(self, app, folder, name, raw):
        self.app, self.folder, self.name, self.raw = app, folder, name, raw
        self.drawn = {"tips": [], "modes": [], "rows": []}  # what the scene read from the screen beside a mod's input
        for old in folder.glob(f"{name}[.-]*txt"):
            old.unlink()

    def __call__(self, part="", text=None):
        self.folder.mkdir(parents=True, exist_ok=True)
        path = self.folder / f"{self.name}{'-' if part else ''}{part}.txt"
        path.write_text(self.app.text() if text is None else text, encoding="utf-8", newline="\n")

    def handed(self):
        """What the collector has written so far in this run."""
        time.sleep(0.4)
        for _ in range(20):
            try:
                return json.loads(self.raw.read_text(encoding="utf-8"))
            except (OSError, ValueError):  # not there yet, or being written
                time.sleep(0.1)
        raise RuntimeError("The collector wrote nothing.")

    def pages(self, part, key, every, most):
        """Presses a key again and again and saves all the different screens in one file."""
        pages = [self.app.text()]
        for _ in range(most):
            self.app.key(key, every)
            self.app.settle(0.25, 2)
            shown = self.app.text()
            if shown in pages:
                break
            pages.append(shown)
        self(part, f"\n{'=' * 120}\n".join(pages))


def back_to_prompt(app):
    for _ in range(4):
        app.key("esc")
        app.settle(0.3, 2)
        if "? for shortcuts" in app.text() or re.search(r"^[❯>]\s*$", app.text(), re.M):
            break
    app.key("ctrl+u")


# --- Scenes without a model -------------------------------------------------------------------------------------------


@scene("start")
def start(app, shot):
    time.sleep(4)  # the second list of commands
    shot()


@scene("menu")
def menu(app, shot):
    app.type("/")
    app.settle()
    shot.pages("", "down", 4, 40)


@scene("help")
def help_tabs(app, shot):
    app.prompt("/help")
    app.settle()
    for number in range(1, 4):
        shot.pages(f"tab{number}", "down", 5, 40)
        app.key("right")
        app.settle(0.3, 2)


@scene("config")
def config(app, shot):
    app.prompt("/config")
    app.settle()
    shot.pages("", "down", 5, 20)
    app.key("esc")
    app.settle()
    shot("closed")


@scene("modes", args=("--allow-dangerously-skip-permissions", *MANUAL))
def modes(app, shot):
    if "Yes, I accept" in app.text():
        app.key("down")
        app.key("enter")
        app.ready()
    for number in range(1, 7):
        app.settle(1, 3)
        shot(f"{number}")
        shot.drawn["modes"].append({**(shot.handed()["hintNow"] or {}), "drawn": app.text().splitlines()[-1].strip()})
        app.key("shift+tab")


@scene(
    "own-commands",
    files={
        ".claude/skills/verify/SKILL.md": "---\nname: verify\ndescription: My own verify skill\n---\nSay hi.\n",
        ".claude/skills/deploy/SKILL.md": "---\nname: deploy\ndescription: My own deploy skill\n---\nSay hi.\n",
        "../home/config/skills/mine/SKILL.md": "---\nname: mine\ndescription: My own personal skill\n---\nSay hi.\n",
        ".claude/commands/oldstyle.md": "---\ndescription: My old-style command\nargument-hint: <thing>\n---\nSay hi.\n",
    },
)
def own_commands(app, shot):
    time.sleep(3)
    for name in ("verify", "deploy", "oldstyle"):
        app.type(f"/{name}")
        app.settle()
        shot(name)
        back_to_prompt(app)


@scene("keys")
def keys(app, shot):
    app.type("?")
    app.settle()
    shot("shortcuts")
    app.key("backspace")
    app.key("esc")
    app.type("!")
    app.settle()
    shot("shell-empty")
    app.type("ls")
    app.settle()
    shot("shell-draft")
    app.key("enter")
    app.settle(1.5, 10)
    shot("shell-done")
    back_to_prompt(app)
    app.type("a draft")
    app.settle()
    shot("draft")
    app.key("esc")
    app.settle(0.3, 2)
    shot("draft-esc")
    app.key("esc")
    app.settle(0.3, 2)
    shot("draft-cleared")
    app.type("@")
    app.settle(1, 4)
    shot("files")
    app.key("backspace")
    for name in ("ctrl+r", "ctrl+o", "ctrl+t", "ctrl+s", "ctrl+g", "ctrl+z", "ctrl+b"):
        app.key(name)
        app.settle(0.6, 3)
        shot(name.replace("+", "-"))
        back_to_prompt(app)
    app.key("esc", 2)
    app.settle(0.4, 2)
    shot("esc-esc")
    back_to_prompt(app)
    for name in ("ctrl+d", "ctrl+c"):
        time.sleep(1.5)
        app.key(name)
        app.settle(0.3, 1)
        shot(f"{name.replace('+', '-')}-once")


# Commands that print or open something without a model, in groups that share one run.
COMMANDS = [
    ["cost", "usage", "status", "context", "model", "permissions", "hooks", "mcp"],
    ["memory", "rename x", "export", "doctor", "theme", "vim", "keybindings", "release-notes"],
    ["tasks", "skills", "plugin", "agents", "diff", "rewind", "resume", "add-dir"],
    ["output-style", "effort", "fast", "focus", "color", "goal", "autocompact", "auto-mode-setup"],
    ["workflows", "list-agents", "reload-plugins", "reload-skills", "sandbox", "scroll-speed", "ide", "cd"],
    ["recap", "btw", "branch", "compact", "powerup", "plan", "no-such-command", "add-dir no-such-folder"],
    ["rename", "add-dir ..", "model nonsense", "config nonsense=1", "config verbose=true", "effort nonsense", "clear", "exit"],
]
SKIPPED = {
    "bug": "sends feedback", "feedback": "sends feedback", "login": "logs in", "logout": "logs out",
    "setup-bedrock": "logs in", "setup-vertex": "logs in", "mobile": "leads to a download", "passes": "opens a browser",
    "radio": "opens a browser", "stickers": "opens a browser", "pro-trial-expired": "needs an account",
    "terminal-setup": "changes the terminal's settings", "heapdump": "writes a memory dump", "tui": "restarts the app",
    "background": "leaves a process behind", "fork": "needs a model", "subtask": "needs a model",
    "copy": "changes the clipboard", "help": "scene help", "config": "scene config",
}  # fmt: skip


def commands_scene(names):
    def run(app, shot):
        for name in names:
            app.prompt(f"/{name}")
            app.settle(0.9, 6)
            shot(re.sub(r"\W+", "-", name).strip("-"))
            back_to_prompt(app)
            app.settle(0.3, 2)

    return run


for index, names in enumerate(COMMANDS, 1):
    scene(f"commands{index}")(commands_scene(names))


# --- Scenes with the stand-in API -------------------------------------------------------------------------------------

ASKS = re.compile(r"Do you want|Would you like|[Ee]nter to select|[Ee]sc to cancel")


def play(app, shot, script, answer=None, looks=(1.2,), most=25):
    """Sends "play <script>", answers its questions with yes or no, and takes snapshots on the way."""
    app.prompt(f"play {script}")
    start, asked = time.monotonic(), 0
    for number, moment in enumerate(looks, 1):
        time.sleep(max(0, start + moment - time.monotonic()))
        shot(f"working{number}")
    while time.monotonic() - start < most:
        if ASKS.search(app.text()) and answer and asked < 4:
            asked += 1
            app.settle(0.4, 2)
            shot(f"question{asked}")
            app.key("enter" if answer == "yes" else "esc")
            time.sleep(0.5)
        elif app.settle(1.2, 1.5) and not ASKS.search(app.text()):
            break
    shot("done")
    app.key("ctrl+o")
    app.settle(0.5, 3)
    shot("transcript")


def api_scene(name, script, **options):
    scene(name, args=MANUAL)(lambda app, shot: play(app, shot, script, **options))


for one in ("bash", "edit", "write", "fetch", "ask"):
    api_scene(f"api-{one}-yes", one, answer="yes")
    api_scene(f"api-{one}-no", one, answer="no")
for one in ("plain", "markdown", "read", "bashfail", "search", "error"):
    api_scene(f"api-{one}", one, answer="yes")
api_scene("api-slow", "slow", looks=(0.6, 2, 4, 6))
api_scene("api-think", "think", looks=(1.5, 3.5))
api_scene("api-bashslow", "bashslow", answer="yes", looks=(1, 2, 5, 8))
api_scene("api-many", "many", answer="yes")
api_scene("api-agent", "agent", answer="yes", looks=(1, 2))
api_scene("api-overloaded", "overloaded", looks=(0.5, 1, 2, 4), most=30)
api_scene("api-limit", "limit", looks=(1, 3, 6), most=30)
api_scene("api-wait", "wait", looks=(2, 12, 32), most=45)


@scene("api-plan", args=("--permission-mode", "plan"))
def plan(app, shot):
    play(app, shot, "plan", answer="yes")


@scene("api-auto")
def auto(app, shot):
    play(app, shot, "bash", answer="yes")


@scene("api-background", args=MANUAL)
def background(app, shot):
    play(app, shot, "background", answer="yes")
    app.key("esc")
    app.prompt("/tasks")
    app.settle()
    shot("tasks")


@scene("api-interrupt", args=MANUAL)
def interrupt(app, shot):
    app.prompt("play wait")
    time.sleep(1.5)
    app.type("a second message")
    app.settle(0.3, 1)
    shot("draft-while-working")
    app.key("enter")
    time.sleep(1)
    shot("queued")
    app.key("esc")
    time.sleep(0.6)
    shot("esc1")
    app.key("esc")
    app.settle(1, 4)
    shot("esc2")


@scene("api-session", args=MANUAL)
def session(app, shot):
    """The commands that show more once there is a conversation."""
    play(app, shot, "write", answer="yes")
    app.key("esc")
    for name in ("cost", "usage", "context", "rewind", "export", "branch", "compact", "clear", "resume"):
        app.prompt(f"/{name}")
        app.settle(1.2, 8)
        shot(name)
        back_to_prompt(app)


TIP = re.compile(r"…[^\n]*\n\s*⎿\s+(\S[^\n]*(?:\n[ ]{5}\S[^\n]*)*)")


def tips(app, shot):
    """One tip after the other. The collector picks a tip as a prompt is sent, and the next turn draws it."""
    due, screens, end = None, [], time.monotonic() + 58
    while time.monotonic() < end:
        app.prompt("play blink")
        if app.wait(TIP, 1.6 if due else 0.5) and due:
            screen = app.text()
            screens.append(screen)
            words = re.sub(r"\s*\n\s*", " ", TIP.search(screen)[1]).strip()
            shot.drawn["tips"].append({"id": due, "text": words})
        app.wait(re.compile(r"^(?!.*\(\d+s).*$", re.S), 5)
        app.settle(0.4, 2)
        picked = shot.handed()["pickedTips"]
        if picked and picked[-1] == due:
            break  # no tip is left
        due = picked[-1] if picked else None
    shot("", f"\n{'=' * 120}\n".join(screens))


OLD_HAND = {"numStartups": 300, "firstStartTime": "2026-01-01T00:00:00.000Z"}
TIP_RUNS = {
    "new": {},
    "wt": {"terminal": "wt", "config": OLD_HAND},
    "vscode": {"terminal": "vscode", "config": OLD_HAND},
    "git": {"git": True, "config": OLD_HAND, "files": {"CLAUDE.md": "# Rules\n"}},
    "main": {"settings": {"tui": "default"}, "config": OLD_HAND, "terminal": "wt"},
}
for name, options in TIP_RUNS.items():
    scene(f"tips-{name}", args=MANUAL, env={"COLLECT_TIPS": "1"}, **options)(tips)


# --- Tool rows: the drawn lines beside the props ----------------------------------------------------------------------

ROWS = [
    [("read", None), ("glob", None), ("grep", None), ("many", None), ("manyfail", None)],
    [("manyslow", None), ("write", "yes"), ("write", "no"), ("edit", "yes")],
    [("fetch", "yes"), ("search", "yes"), ("bashempty", "yes"), ("bash", "yes"), ("bash", "no")],
    [("bashslow", "stop"), ("bashfail", "yes"), ("edit", "no"), ("agent", "yes")],
]


def rows_scene(steps):
    def block(app, script):
        """The part of the screen from the last prompt to the input box."""
        text = app.text()
        text = text[max(text.rfind(f"play {script}"), 0):]
        return re.split(r"\n─{20,}", text)[0].rstrip().splitlines()[1:]

    def run(app, shot):
        for script, answer in steps:
            before, live, began = len(shot.handed()["render"]), [], time.monotonic()
            app.prompt(f"play {script}")
            while time.monotonic() - began < 13:
                time.sleep(0.25)
                if ASKS.search(app.text()):
                    app.settle(0.3, 1)
                    app.key("esc" if answer == "no" else "enter")
                    time.sleep(0.4)
                    continue
                if answer == "stop" and time.monotonic() - began > 3.5:
                    app.key("esc")
                    began -= 10
                    app.settle(0.5, 1)
                now = block(app, script)
                if now and now not in live:
                    live.append(now)
                if app.settle(0.8, 0.9) and now == block(app, script) and time.monotonic() - began > 1.5:
                    break
            done = block(app, script)
            app.key("ctrl+o")
            app.settle(0.5, 3)
            opened = block(app, script)
            app.key("ctrl+o")
            app.settle(0.4, 2)
            handed = [row for row in shot.handed()["render"][before:] if row["component"].startswith("Tool")]
            row = {"script": script, "answer": answer, "live": live[:-1], "done": done, "ctrl+o": opened, "handed": handed}
            shot.drawn["rows"].append(row)
            shot(f"{script}-{answer or 'done'}")

    return run


for index, steps in enumerate(ROWS, 1):
    scene(f"rows-full{index}", args=MANUAL)(rows_scene(steps))
    scene(f"rows-main{index}", args=MANUAL, settings={"tui": "default"})(rows_scene(steps))


# --- Running and merging ----------------------------------------------------------------------------------------------


def run(name, program, version):
    function, options = SCENES[name]
    raw = OUT / "raw" / version / f"{name}.json"
    raw.parent.mkdir(parents=True, exist_ok=True)
    options = {**options, "env": {**options.get("env", {}), "COLLECT_OUT": str(raw)}}
    began, problem = time.monotonic(), None
    raw.unlink(missing_ok=True)
    try:
        with tui.Tui(f"{version}-{name}", program, [COLLECTOR], **options) as app:
            try:
                app.ready()
                shot = Shots(app, SCREENS / version, name, raw)
                function(app, shot)
                time.sleep(0.8)  # the collector's last write
                if any(shot.drawn.values()):
                    drawn = OUT / "drawn" / version / f"{name}.json"
                    drawn.parent.mkdir(parents=True, exist_ok=True)
                    drawn.write_text(json.dumps(shot.drawn, ensure_ascii=False), encoding="utf-8")
            finally:
                app.save("last")
    except Exception:
        problem = traceback.format_exc()
    if problem is None and not raw.exists():
        problem = "The collector wrote nothing.\n"
    print(f"{version}  {name:18} {time.monotonic() - began:5.1f} s  {'FAILED' if problem else 'ok'}", flush=True)
    if problem:
        print(problem, file=sys.stderr, flush=True)
    return problem is None


# What differs from run to run and is no text.
DROPPED = {"sessionId", "tool_use_id", "durationMs", "scroll", "view", "bodyColumns", "bodyRows", "columns", "maxColumns",
           "floatColumns", "floatRows", "rows", "maxRows", "viewport", "rowIds", "startedAt", "agentId", "uuid", "timestamp",
           "startTime", "tokenCount", "tokenSamples"}  # fmt: skip
SAMPLE = re.compile(r"[A-Za-z]:(?:\\+|/)[^\s\"']*?runs(?:\\+|/)[^\\/\s\"']+(?:\\+|/)(sample|home|mods|debug)\b")
IDS = re.compile(r"\b(?:toolu_\w+|msg_\w+|a[0-9a-f]{16}|(?<=127\.0\.0\.1:)\d+|[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12})\b")


def clean(value):
    if isinstance(value, dict):
        return {key: clean(one) for key, one in value.items() if key not in DROPPED}
    if isinstance(value, list):
        return [clean(one) for one in value]
    return IDS.sub("<id>", SAMPLE.sub(r"<\1>", value)) if isinstance(value, str) else value


def merge():
    """Joins the raw files of every scene and version. Each distinct value stands once, with the versions that have it."""
    kinds = {"commands": {}, "own-commands": {}, "config": {}, "tips": {}, "render": {}, "modes": {}, "rows": {}}

    def drawn(path):
        file = OUT / "drawn" / path.parent.name / path.name
        return json.loads(file.read_text(encoding="utf-8")) if file.exists() else {"tips": [], "modes": [], "rows": []}

    def add(kind, value, version):
        value = clean(value)
        kinds[kind].setdefault(json.dumps(value, ensure_ascii=False), (value, set()))[1].add(version)

    for path in sorted((OUT / "raw").glob("*/*.json")):
        version, data = path.parent.name, json.loads(path.read_text(encoding="utf-8"))
        about = {(row["name"], row["description"]): row for row in data["commands"]}
        for row in data["commandDescribe"]:
            # The engine and the plugins built into Claude Code; the rest are a person's own (scene own-commands).
            kind = "commands" if row["provider"]["tier"] in ("core", "builtin") else "own-commands"
            source = about.get((row["command"], row["description"]), {}).get("source")
            source = source or next((one["source"] for (name, _), one in about.items() if name == row["command"]), None)
            add(kind, {"name": row.pop("command"), **row, "source": source}, version)
        about = {row["key"]: row for row in data["configs"]}
        for row in data["configDescribe"]:
            more = about.get(row["key"], {})
            add("config", {**row, "kind": more.get("kind"), "options": more.get("options")}, version)
        for row in data["tips"]:
            words = sorted({one["text"] for one in drawn(path)["tips"] if one["id"] == row["id"]})
            for text in words or [None]:
                add("tips", {**row, "text": text}, version)
        for row in drawn(path)["modes"]:
            add("modes", row, version)
        for row in drawn(path)["rows"]:
            add("rows", {"scene": path.stem, **row}, version)
        for row in data["render"]:
            add("render", row, version)

    # A tip without its words is only worth a line while no run has drawn it.
    worded = {value["id"] for value, _ in kinds["tips"].values() if value["text"]}
    kinds["tips"] = {key: one for key, one in kinds["tips"].items() if one[0]["text"] or one[0]["id"] not in worded}

    lists = {}
    for kind, values in kinds.items():
        rows = [{**value, "versions": sorted(versions)} for _, (value, versions) in sorted(values.items())]
        lists[kind] = rows
    render = {}
    for row in lists["render"]:
        plugin = {"plugin": row["plugin"]} if row.get("plugin") else {}
        render.setdefault(row["component"], []).append({**plugin, "props": row["props"], "versions": row["versions"]})
    lists["render"] = dict(sorted(render.items()))
    for kind, value in lists.items():
        text = json.dumps(value, ensure_ascii=False, indent=1) + "\n"
        (OUT / f"{kind}.json").write_text(text, encoding="utf-8", newline="\n")
    return lists


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("scenes", nargs="*", help="names from --list; a name with * takes all that match (default: all)")
    parser.add_argument("--claude", help="the program (default: CLAUDE_BIN, then claude on PATH)")
    parser.add_argument("--jobs", type=int, default=5, help="runs at the same time (default 5)")
    parser.add_argument("--list", action="store_true", help="print the scenes and stop")
    parser.add_argument("--merge", action="store_true", help="only write the merged files again")
    options = parser.parse_args()
    if options.list:
        return print("\n".join(SCENES))
    ok = True
    if not options.merge:
        names = [name for name in SCENES if not options.scenes or any(Path(name).match(one) for one in options.scenes)]
        if not names:
            raise SystemExit("No such scene. See --list.")
        program = tui.claude_program(options.claude)
        version = tui.claude_version(program)
        with ThreadPoolExecutor(options.jobs) as pool:
            ok = all(list(pool.map(lambda name: run(name, program, version), names)))
    for kind, rows in merge().items():
        for version in sorted({version for row in (sum(rows.values(), []) if kind == "render" else rows) for version in row["versions"]}):
            if kind == "render":
                print(kind, version, {name: sum(version in row["versions"] for row in values) for name, values in rows.items()})
            else:
                print(kind, version, sum(version in row["versions"] for row in rows))
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
