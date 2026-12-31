# Test tools

These tools run the real Claude Code with no model, no account and no API use. Each run has its own home, config and
sample project in `.tmp\runs\<name>\`, and a made-up key. The app can reach only the stand-in API on this computer:
the stand-in is also its proxy, and refuses every other host.

## Set up once

Run from the project folder:

    python -m venv .tmp\venv
    .tmp\venv\Scripts\python -m pip install --cache-dir .tmp\pip-cache -r code\requirements.txt

The Python tools below run with `.tmp\venv\Scripts\python`. Git must be on PATH. `missing.mjs` needs Node 24 or newer.

`claude` on PATH is the default program. To test another version, pass `--claude <program>` or set `CLAUDE_BIN`.

## check.mjs: check everything

    node code\check.mjs
    node code\check.mjs claude C:\path\to\another\claude.exe

It type-checks the mod, runs its tests and `claude plugin validate` on each program given, and counts the collected texts
with no Arabic. It takes a few seconds.

## tui.py: drive the app and take snapshots

    .tmp\venv\Scripts\python code\tui.py --mod mod --terminal wt --run try1 "type:/" "wait:/add-dir" shot:menu

- Steps run in order: `type:TEXT`, `prompt:TEXT` (types it and presses Enter), `key:NAME` or `key:down*5`, `wait:TEXT`,
  `click:TEXT` (fullscreen only), `settle`, `sleep:SECONDS`, `shot:NAME`.
- `shot:menu` writes `menu.txt` (the screen) and `menu.ansi` (all output so far) in the run's folder. The app's debug log
  is `debug.log`, the requests are in `api.log`.
- `--terminal` is `wt`, `vscode` or `none`. `--size 120x40` sets the size. `--env NAME=VALUE`, `--arg=--flag` and
  `--settings "{...}"` (settings.json as JSON) go to the app. `--settings` with `"tui": "default"` turns fullscreen off.
- `--mod` may be repeated. The tool loads a copy, so a later edit does not reach a running app.
- Runs at the same time need different `--run` names. A run deletes the old folder of its name.
- Exit code 1 when a wait or a click fails.

- `--git` commits the sample project first, which `/diff` needs.

To see a snapshot in a real terminal window, for example for a picture, open a window of the same size and replay it:

    wt -w new --size 120,40 .tmp\venv\Scripts\python code\replay.py 60 .tmp\runs\try1\menu.ansi

## app.py: what stays in English in the desktop app

    .tmp\venv\Scripts\python code\app.py --claude <program>
    .tmp\venv\Scripts\python code\app.py --all context "effort max"

The desktop app starts Claude Code without a terminal, joins it as a surface and asks it for each row. `app.py` does the
same: it counts the menu's rows in Arabic, runs commands and lists each printed line that stays in English. Commands can
be written without `/`, which Git Bash would turn into a path. Run it with the desktop app's own version: its engine is
under `Claude-Data\...\claude-code\<version>\`. It can't show how the app paints a row: a person has to look at that.

`--surface web` plays a cloud session on claude.ai/code. No surface joins there, so nothing that a mod draws shows: the tool
lists the menu, the printed texts and the toasts as Claude Code sends them.

`class App` can be used from another script: `prompt()` gives every row of a turn, `draw()` one drawing, `request()` any
other question. A wrong question is answered with what a right one looks like.

## fake_api.py: the stand-in API

`tui.py` and `collect.py` start it by themselves, on a free port from 8820 to 8839. A prompt picks its answer by name:
`play bash` runs a command, `play slow` answers slowly. To see a permission prompt, add
`--arg=--permission-mode --arg=default`, because auto mode does not ask. `play arabic` answers in Arabic with names in it.
The names are in `SCRIPTS`. A prompt that names no script gets `--script` (default `plain`).

## collect.py: write down the English texts

    .tmp\venv\Scripts\python code\collect.py                         all scenes, about 2.5 minutes
    .tmp\venv\Scripts\python code\collect.py help "api-bash*"        some scenes
    .tmp\venv\Scripts\python code\collect.py --list                  the names of the scenes
    .tmp\venv\Scripts\python code\collect.py --merge                 only write the merged files again

Each scene is a run of its own, and `--jobs` (default 5) of them go at the same time. The mod in `collector\` notes what
Claude Code hands to a mod. The results of all versions are merged in `.tmp\collected\`, each with its `versions`:

| File | What it holds |
|---|---|
| `commands.json` | slash commands: name, description, hint, provider |
| `own-commands.json` | how a person's own commands and skills look to a mod |
| `config.json` | rows of `/config`. `kind` is null for a row that `$.config.list()` leaves out |
| `tips.json` | tips under the spinner, with the words as drawn |
| `render.json` | what each component was given, by component |
| `modes.json` | each permission mode: its value, the hint and the drawn line |
| `rows.json` | tool rows: the drawn lines beside what the mod was given |

The screens are in `.tmp\screens\<version>\<scene>-<part>.txt`. The commands that no scene runs are in `SKIPPED` in
`collect.py`, with the reason.

## missing.mjs: what has no Arabic yet

    node code\missing.mjs
    node code\missing.mjs --only render --version 2.1.353 --counts

    node code\missing.mjs --accept

It compares `.tmp\collected\` with `mod\hooks\strings\` and exits with code 1 when a text has no Arabic. A command, config
row or tip counts as done when its key has Arabic. Other texts must match a phrase, as a whole, by line or by part.

Commands, settings and tips are found by name, so when a new version rewords one, its old Arabic would stay. `reworded`
lists those. Compare the Arabic with the new English, then run `--accept`, which notes the wording in `english.json` as
fingerprints, without the texts.

## tokens.mjs: how many tokens Arabic and English take

    node code\tokens.mjs
    node code\tokens.mjs ask
    node code\tokens.mjs answers
    node code\tokens.mjs files <agent>

It needs no key and calls no model. Every number is one that Claude Code has already written in its transcripts, and it prints
numbers alone, never a text of a chat. It needs Node 24 or newer.

- With no word after it, it reads the replies in the chats of this computer and prints the tokens a word and a letter take, by
  model and language. It leaves out what subagents wrote. A number after it reads that many of the newest transcripts.
- `ask` prints the prompts of the test: each question of `tokens.json` in English, in Arabic, and in Arabic with the instruction
  of `/arabic-brief`. Give each one to a subagent of its own in Claude Code (Agent tool, `subagent_type` Explore, which reads no
  `CLAUDE.md`). `answers` then finds those subagents by their prompt and prints what each reply took against the English one, and
  how much Claude thought before it, with one table for each effort level. A subagent runs at the level of the session, or at the one
  that you name when you start it. The level changes how much Claude thinks a lot.
- `files` gives the exact size of a text. Let a subagent run `cat` on one file in each message. Its next request grows by that
  file, so the difference is the file's tokens. The same file gives the same number each time.

After a change to the instruction, let a reader who doesn't know which reply is which count the points of the English reply that
each Arabic reply holds. A wording that saves tokens by dropping points looks just as good in the numbers of this tool.

## same_requests.py: does Claude read the same?

    .tmp\venv\Scripts\python code\same_requests.py [--claude <program>]

It plays one session with the mod and one without it, in the terminal, as the desktop app and as a cloud session on the
web, and compares every text of every request. The mod must not change what Claude reads. Run it after a change to a hook that is not a drawing, and after
a Claude Code update.
