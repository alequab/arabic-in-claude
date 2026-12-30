"""Checks that Claude reads the same with the mod as without it.

    python same_requests.py [--claude <program>]

It plays one short session against the stand-in API, once without the mod and once with it, and compares every text of every
request: Claude's instructions, the tools and the messages. It does so in the terminal, as the desktop app and as a cloud session on the web. Ids, times and the run's own
folder are left out. Exit code 1 when a request differs.
"""

import argparse
import json
import re
import sys
import threading

import fake_api
from app import App
from tui import ROOT, Tui

# `/context` is left out: it reckons the size of the skills from the descriptions in the menu, so with the mod its figure
# for them is lower, and Claude is told that figure.
PROMPTS = ["/rename sample", "play many", "play bashempty", "play blink", "play plain"]
CHANGING = re.compile(r"same-[\w-]+|cc_version=[\w.]+|\bpid \d+|cch=[0-9a-f]+|[0-9a-f]{8}-[0-9a-f-]{27}|toolu_\w+|\b[0-9a-f]{16,}\b|\b\d+(\.\d+)?k? tokens\b")

# The mod's own page is asked for only with the mod. That it was asked for is told, and the page itself must not be there.
EXPECTED = re.compile(r"<command-name>/(?:arabic-)?help</command-name>")

bodies = {}
answer = fake_api.Handler.messages


def noted(self, body):
    """Keeps what a request holds. The run is known by its folder, which every session names in its first message."""
    run = re.search(r"same-(?:app-|web-)?with(?:out)?", json.dumps(body, ensure_ascii=False))
    if run:
        bodies.setdefault(run[0], []).append({part: body.get(part) for part in ("system", "tools", "messages")})
    return answer(self, body)


def play(name, mods, first, claude):
    with Tui(name, claude, mods, "wt", args=["--permission-mode", "acceptEdits"]) as app:
        app.ready()
        for text in first + PROMPTS:
            app.prompt(text)
            app.settle(1.0, 8)


def host(name, mods, first, claude):
    with App(name, claude, mods, "web" if "-web-" in name else "desktop", args=["--permission-mode", "acceptEdits"]) as app:
        for text in first + PROMPTS:
            app.prompt(text)


def texts(value, path=""):
    if isinstance(value, str):
        yield path, CHANGING.sub("*", value)
    elif isinstance(value, list):
        for i, item in enumerate(value):
            yield from texts(item, f"{path}[{i}]")
    elif isinstance(value, dict):
        for name, item in value.items():
            yield from texts(item, f"{path}.{name}")


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--claude", help="the program (default: CLAUDE_BIN, then claude on PATH)")
    options = parser.parse_args()
    sys.stdout.reconfigure(encoding="utf-8")
    fake_api.Handler.messages = noted

    # Without the mod `/help` opens a panel, which would take the keys of the next prompts.
    mod = [ROOT / "mod"]
    runs = [(play, "same-without", [], []), (play, "same-with", mod, ["/help"]),
            (host, "same-app-without", [], []), (host, "same-app-with", mod, ["/arabic-help"]),
            (host, "same-web-without", [], []),
            (host, "same-web-with", mod, ["/arabic-help", "/arabic-help commands"])]  # fmt: skip
    threads = [threading.Thread(target=run, args=(*rest, options.claude)) for run, *rest in runs]
    for thread in threads:
        thread.start()
    for thread in threads:
        thread.join()

    # Two sessions don't send their side requests in the same order, so each text only has to be in both.
    failed = False
    for place, name in (("terminal", "same"), ("app", "same-app"), ("web", "same-web")):
        plain, changed = f"{name}-without", f"{name}-with"
        without, with_mod = ({text for body in bodies.get(name, []) for _, text in texts(body)} for name in (plain, changed))
        print(f"{place}: {len(bodies.get(plain, []))} requests without the mod, {len(bodies.get(changed, []))} with it")
        if not without or not with_mod:
            raise SystemExit("A session sent nothing, so there is nothing to compare.")
        with_mod = {text for text in with_mod if not EXPECTED.search(text)}
        only = [("only without the mod", without - with_mod), ("only with the mod", with_mod - without)]
        for title, found in only:
            for text in sorted(found):
                print(f"  {title}: {text[:300]!r}")
        differs = any(found for _, found in only)
        failed |= differs
        print("  DIFFERENT" if differs else f"  SAME: {len(without)} texts")
    return failed


if __name__ == "__main__":
    sys.exit(main())
