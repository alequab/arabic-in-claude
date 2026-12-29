"""A local stand-in for the Messages API: no model, no account, no cost.

The answer comes from a script in SCRIPTS. A prompt picks its script by name ("play bash"); any other prompt gets
the default one. Each script is a list of replies; the reply for a request is found by counting the replies that came
after the prompt, so the server keeps no state apart from the errors it has to repeat.

    python fake_api.py --port 8820 --sample <folder> [--script plain] [--log requests.log]

It also stands in as the HTTPS proxy of the app under test, and refuses every outside host (they are in the log).
"""

import argparse
import json
import re
import threading
import time
import uuid
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

PORTS = range(8820, 8840)  # listed in ~\.claude\ports.md
LOREM = "This is a sample answer from the stand-in. It has a few words, a `code` part and a number, 42."


# Arabic as Claude writes it: names in Latin letters, some of them first, which is what turns a paragraph around.
ARABIC = """Claude Code برنامج من Anthropic يعمل على ملفات مشروعك.

السعر 12.5 USD، والتاريخ 2026-12-29، ومن الأسماء Bosch، Moulinex، Philips.

1. **Google:** مشروع جديد مع بطاقة دفع.
2. **للسياسة:** صفحة خصوصية في `docs/privacy.md`.

| File | الوصف |
|---|---|
| README.md | يشرح التثبيت |

تعرض هذه الفقرة الطويلة ما يحدث حين يلتف السطر في الطرفية، ففيها أسماء كثيرة مثل Visual Studio Code و GitHub Actions و
PowerShell، ويصادف أن يبدأ سطر منها باسم لاتيني مثل Windows Terminal أو برقم مثل 2.1.358، ومع ذلك يبقى ترتيب الكلمات صحيحًا.

This English sentence stays on the left."""


PLAY = re.compile(r"\bplay (\w+)")


def text(value, delay=0.0):
    """A text block, sent word by word with `delay` seconds between words."""
    return {"type": "text", "text": value, "delay": delay}


def think(seconds):
    return {"type": "thinking", "seconds": seconds}


def call(tool, **arguments):
    return {"type": "tool_use", "name": tool, "input": arguments}


# In a tool's input, `{sample}` becomes the sample folder and `{plan}` the plan file that the app names in plan mode.
README, NOTES = "{sample}/README.md", "{sample}/notes.txt"
SCRIPTS = {
    "plain": [[text(LOREM)]],
    "markdown": [[text("# Title\n\n- one\n- two\n\n| a | b |\n|---|---|\n| 1 | 2 |\n\n```js\nlet a = 1\n```\n")]],
    "arabic": [[text(ARABIC)]],
    "slow": [[text(LOREM, delay=0.35)]],
    "blink": [[think(1), text("Done.")]],
    "think": [[think(4), text("Done.")]],
    "wait": [[{"type": "wait", "seconds": 40}, text("Done.")]],
    "bash": [[call("Bash", command="mkdir made-by-test", description="Make a folder")], [text("Done.")]],
    "bashslow": [[call("Bash", command="sleep 6; echo ready", description="Wait six seconds")], [text("Done.")]],
    "bashfail": [[call("Bash", command="ls no-such-folder", description="List a missing folder")], [text("Done.")]],
    "bashempty": [[call("Bash", command="true", description="Say nothing")], [text("Done.")]],
    "glob": [[call("Glob", pattern="**/*.txt")], [text("Done.")]],
    "grep": [[call("Grep", pattern="line", path="{sample}")], [text("Done.")]],
    "manyslow": [
        [call("Read", file_path=README)],
        [think(3), call("Grep", pattern="line", path="{sample}")],
        [think(1), text("Done.")],
    ],
    "manyfail": [
        [call("Read", file_path=README), call("Read", file_path="{sample}/no-such-file.txt")],
        [call("Read", file_path=NOTES)],
        [text("Done.")],
    ],
    "background": [
        [call("Bash", command="sleep 20", description="Wait in the background", run_in_background=True)],
        [text("Started.")],
    ],
    "read": [[call("Read", file_path=README)], [text("Done.")]],
    "edit": [
        [call("Read", file_path=NOTES)],
        [call("Edit", file_path=NOTES, old_string="second line", new_string="line two")],
        [text("Done.")],
    ],
    "write": [[call("Write", file_path="{sample}/new-file.txt", content="one\ntwo\nthree\n")], [text("Done.")]],
    "many": [
        [call("Read", file_path=README), call("Grep", pattern="line", path="{sample}")],
        [call("Read", file_path=NOTES), call("Glob", pattern="**/*.txt")],
        [call("Bash", command="ls", description="List the folder")],
        [text("Done.")],
    ],
    "fetch": [[call("WebFetch", url="https://example.com/", prompt="What is it?")], [text("Done.")]],
    "search": [[call("WebSearch", query="sample")], [text("Done.")]],
    "agent": [
        [call("Agent", description="Look around", prompt="play many", subagent_type="general-purpose")],
        [text("Done.")],
    ],
    "ask": [
        [
            call(
                "AskUserQuestion",
                questions=[
                    {
                        "question": "Which color do you want?",
                        "header": "Color",
                        "multiSelect": False,
                        "options": [
                            {"label": "Red", "description": "A warm color"},
                            {"label": "Blue", "description": "A cool color"},
                        ],
                    }
                ],
            )
        ],
        [text("Done.")],
    ],
    "plan": [
        [call("ExitPlanMode")],  # refused, and the refusal names the plan file
        [call("Write", file_path="{plan}", content="# Plan\n\n1. Read the file\n2. Change one line\n")],
        [call("ExitPlanMode")],
        [text("Done.")],
    ],
    "error": [[{"type": "error", "status": 400, "error": "invalid_request_error", "times": 99}]],
    "overloaded": [[{"type": "error", "status": 529, "error": "overloaded_error", "times": 2}, text("Done.")]],
    "limit": [[{"type": "error", "status": 429, "error": "rate_limit_error", "times": 2, "after": 4}, text("Done.")]],
}


def words_of(message):
    """The person's words in one message; empty for tool results and reminders alone."""
    content = message["content"]
    parts = [content] if isinstance(content, str) else [one.get("text", "") for one in content if one["type"] == "text"]
    words = "\n".join(part for part in parts if not part.lstrip().startswith("<system-reminder>")).strip()
    # After a refusal, the next prompt stands in one message with the refused call's result.
    has_result = not isinstance(content, str) and any(one["type"] == "tool_result" for one in content)
    return words if not has_result or PLAY.search(words) else ""


def pick(messages, default):
    """The script and the number of the reply that this request is for."""
    replies = 0
    for message in reversed(messages):
        if message["role"] == "assistant":
            replies += 1
            continue
        words = words_of(message) if message["role"] == "user" else ""
        if words:
            found = PLAY.findall(words)
            return (found[-1] if found and found[-1] in SCRIPTS else default), replies
    return default, replies


class Api(ThreadingHTTPServer):
    daemon_threads = True
    allow_reuse_address = False  # on Windows, reuse would let two runs share one port

    def __init__(self, port, sample, script="plain", log=None):
        super().__init__(("127.0.0.1", port), Handler)
        self.sample, self.script, self.log_path = str(sample).replace("\\", "/"), script, log
        self.errors, self.lock = {}, threading.Lock()

    def note(self, line):
        if self.log_path:
            with self.lock, open(self.log_path, "a", encoding="utf-8") as log:
                log.write(line + "\n")

    def start(self):
        threading.Thread(target=self.serve_forever, daemon=True).start()
        return self

    def handle_error(self, request, client_address):
        pass  # the app drops the connection when a turn is interrupted


class Handler(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def log_message(self, *_):
        pass

    def answer(self, value, status=200, headers=()):
        body = json.dumps(value).encode()
        self.send_response(status)
        self.send_header("content-type", "application/json")
        self.send_header("content-length", str(len(body)))
        for name, content in headers:
            self.send_header(name, content)
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(body)

    def do_CONNECT(self):
        self.server.note(f"refused outside host {self.path}")
        self.send_error(403)
        self.close_connection = True

    def do_GET(self):
        if self.path.startswith("http"):
            return self.do_CONNECT()
        self.server.note(f"{self.command} {self.path}")
        self.answer({"data": [], "has_more": False})

    do_HEAD = do_GET

    def do_POST(self):
        body = self.rfile.read(int(self.headers.get("content-length") or 0))
        if self.path.startswith("http"):
            return self.do_CONNECT()
        path = self.path.split("?")[0]
        if path.endswith("/count_tokens"):
            self.server.note(f"POST {path}")
            return self.answer({"input_tokens": 1000})
        if not path.endswith("/messages"):
            self.server.note(f"POST {path}")
            return self.answer({})
        self.plan = re.search(r'[A-Za-z]:[^\s"`]*?[\\/]plans[\\/][\w-]+\.md', body.decode())
        self.messages(json.loads(body))

    def messages(self, request):
        tools = [tool.get("name") for tool in request.get("tools") or []]
        if tools:
            script, step = pick(request["messages"], self.server.script)
            replies = SCRIPTS[script]
            blocks = replies[min(step, len(replies) - 1)]
        else:  # a side job of the app, such as a title for the session
            script, step = "side", 0
            blocks = [text('{"title": "Sample session"}')]
        self.server.note(f"POST /v1/messages script={script} reply={step} tools={','.join(map(str, tools))}")

        for block in blocks:
            if block["type"] != "error":
                continue
            with self.server.lock:
                count = self.server.errors.get(script, 0)
                self.server.errors[script] = count + 1
            if count < block["times"]:
                error = {"type": block["error"], "message": "Sample error from the stand-in"}
                headers = [("retry-after", str(block["after"]))] if "after" in block else []
                return self.answer({"type": "error", "error": error}, block["status"], headers)
            self.server.errors[script] = 0
        self.reply(request, [block for block in blocks if block["type"] != "error"])

    def reply(self, request, blocks):
        def fill(value):
            if isinstance(value, dict):
                return {key: fill(one) for key, one in value.items()}
            if isinstance(value, list):
                return [fill(one) for one in value]
            if not isinstance(value, str):
                return value
            plan = re.sub(r"\\+", "/", self.plan[0]) if self.plan else ""
            return value.replace("{sample}", self.server.sample).replace("{plan}", plan)

        content, events = [], []  # events: (seconds to wait first, event)
        for block in blocks:
            if block["type"] == "wait":
                events += [(1, {"type": "ping"})] * block["seconds"]
                continue
            index = len(content)
            if block["type"] == "text":
                start = {"type": "text", "text": ""}
                pieces = re.findall(r"\s*\S+\s*$|\s*\S+", block["text"]) if block["delay"] else [block["text"]]
                deltas = [(block["delay"], {"type": "text_delta", "text": piece}) for piece in pieces]
                content.append({"type": "text", "text": block["text"]})
            elif block["type"] == "thinking":
                start = {"type": "thinking", "thinking": "", "signature": ""}
                deltas = [(1, {"type": "thinking_delta", "thinking": "Sample thought. "})] * block["seconds"]
                deltas.append((0, {"type": "signature_delta", "signature": "c2FtcGxl"}))
                content.append({"type": "thinking", "thinking": "Sample thought. ", "signature": "c2FtcGxl"})
            else:
                start = {"type": "tool_use", "id": f"toolu_{uuid.uuid4().hex[:24]}", "name": block["name"], "input": {}}
                deltas = [(0, {"type": "input_json_delta", "partial_json": json.dumps(fill(block["input"]))})]
                content.append({**start, "input": fill(block["input"])})
            events.append((0, {"type": "content_block_start", "index": index, "content_block": start}))
            events += [(wait, {"type": "content_block_delta", "index": index, "delta": delta}) for wait, delta in deltas]
            events.append((0, {"type": "content_block_stop", "index": index}))

        stop = "tool_use" if any(block["type"] == "tool_use" for block in content) else "end_turn"
        message = {
            "id": f"msg_{uuid.uuid4().hex[:24]}",
            "type": "message",
            "role": "assistant",
            "model": request.get("model"),
            "content": [],
            "stop_reason": None,
            "stop_sequence": None,
            "usage": {"input_tokens": 1000, "output_tokens": 1},
        }
        if not request.get("stream"):
            usage = {"input_tokens": 1000, "output_tokens": 50}
            return self.answer({**message, "content": content, "stop_reason": stop, "usage": usage})

        self.send_response(200)
        self.send_header("content-type", "text/event-stream")
        self.send_header("connection", "close")
        self.end_headers()
        self.close_connection = True
        end = {"type": "message_delta", "delta": {"stop_reason": stop, "stop_sequence": None}, "usage": {"output_tokens": 50}}
        for wait, event in [(0, {"type": "message_start", "message": message}), *events, (0, end), (0, {"type": "message_stop"})]:
            time.sleep(wait)
            self.wfile.write(f"event: {event['type']}\ndata: {json.dumps(event)}\n\n".encode())
            self.wfile.flush()


def start(sample, script="plain", log=None):
    """Starts the stand-in in this process on the first free port of PORTS."""
    for port in PORTS:
        try:
            return Api(port, sample, script, log).start()
        except OSError:
            continue
    raise SystemExit(f"No free port in {PORTS.start}-{PORTS.stop - 1}.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--port", type=int, default=PORTS.start)
    parser.add_argument("--sample", default=".", help="folder whose files the scripts read and change")
    parser.add_argument("--script", default="plain", choices=SCRIPTS)
    parser.add_argument("--log", help="file for one line per request")
    options = parser.parse_args()
    server = Api(options.port, options.sample, options.script, options.log)
    print(f"http://127.0.0.1:{options.port}  (Ctrl+C stops it)")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
