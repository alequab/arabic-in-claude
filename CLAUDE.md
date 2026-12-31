# arabic-in-claude

`arabic-ui`, a mod (a Claude Code plugin with a hooks module) that puts Claude Code's interface into Arabic.

## Layout
- `mod\`: the mod itself, the only folder that people install. `.claude-plugin\marketplace.json` at the root points to it.
  - `hooks\menus.ts`: slash menu, `/config`, tips. `hooks\screen.tsx`: everything else that Claude Code draws.
    `hooks\rows.tsx`: tool rows. `hooks\builtins.ts`: panes of the mods built into Claude Code, and hints by the prompt.
    `hooks\messages.tsx`: Arabic messages from right to left, with the marks that `hooks\direction.ts` sets.
    `hooks\help.tsx`: `/help`, and the desktop's panel `/arabic-help`. `hooks\working.tsx`: the desktop's working line.
    `hooks\words.tsx`: an Arabic sentence of the mod's own in an app, word by word from the right.
    `hooks\debug.tsx`: `/arabic-debug`, with the texts that `hooks\seen.ts` keeps. A new hook calls `note()` there.
  - `hooks\phrase.ts`: finds the Arabic of a text (holes, numbers, plural forms, lines, colours).
  - `hooks\strings\`: the Arabic text. `types.ts` there is the format of every file.
  - `tests\`: run by `claude plugin test`.
- `code\`: tools for development, see `code\README.md`.
- `docs\coverage.md`: every event, call and component of the mod API, and what a mod can translate there.
- `docs\words.md`: every Arabic word chosen, with its source. `docs\lessons.md`: lessons, added as they happen.
- `.tmp\`: throwaway files (not committed). `.tmp\collected\`: the English texts that Claude Code handed to the collector.

## Commands
- Check everything: `node code\check.mjs` (add the path of another `claude.exe` to test that version too). After every change.
- See it live: `.tmp\venv\Scripts\python code\tui.py --mod mod --terminal wt --run try1 "type:/" "wait:/add-dir" shot:menu`
- What the desktop app would still show in English: `.tmp\venv\Scripts\python code\app.py --claude <its claude.exe>`
  (add `--surface web` for a cloud session on claude.ai/code, where nothing that a mod draws shows)
- After a Claude Code update: `code\collect.py`, then `node code\missing.mjs`, `code\app.py` and `code\same_requests.py`.
  After a change to the instruction of `/arabic-brief`: `node code\tokens.mjs ask` and `answers`, and a blind reader for the points kept.
  New texts show in English until translated.

## Text rules
- Keys are command names, config keys and tip ids. Everything else is matched by its English text.
- Each Arabic word comes from the glossary of github.com/alequab/arabic-on-github (`docs/glossary.md`,
  `docs/glossary-hardware.md`). A word that is missing there, or marked ؟ there, goes in `docs\words.md` with its source.
- Modern Standard Arabic, verbal nouns for actions (التثبيت, not ثبّت), Arabic punctuation (، ؛ ؟), Western digits,
  product names, commands, keys and paths in Latin letters.
- No brackets, no « » and no invisible marks in Arabic text: the terminal shows them reversed or as "�". A command
  description has a Latin word only at its end. The reasons are in `docs\lessons.md`.
- Text with no Arabic stays in English. Never guess: a wrong text is worse than an English one.
- Never change what a permission prompt asks or how its choices read. The mod only explains above it.
- Never change what the model reads or what is stored: only `ui.render` and the menus' own events. The two exceptions are
  `/arabic-steps` and `/arabic-brief` (`hooks\asking.ts`), which are off until the person turns them on.
- In the desktop app a mod's own text is laid out from the left, whatever `dir` says. A name goes before the Arabic in the
  text, or each word gets a `Text` of its own in a `row-reverse` box. Direction marks work only in rows that the app draws.

## Where the English comes from
- Only from what Claude Code hands to a mod or draws (the collector), `claude --help`, the public docs and changelog, and
  the public source of the built-in mods (`mods/` in github.com/anthropics/claude-code).
- Never from inside the program file: no unpacking, no string dumps, no decompiling.

## Rules
- No model and no API: tests run against `code\` stand-ins, with their own home and `CLAUDE_CONFIG_DIR` inside `.tmp\`.
- Paths come from the file's own location, never a fixed drive path.
- Secrets stay outside this folder and are read at run time.
- Installs, caches and temp files stay inside this folder.
- Every release raises `version` in `mod\.claude-plugin\plugin.json` and in `mod\hooks\strings\debug.ts`: people get a new
  version only when that number changes. `check.mjs` compares the two.
- The README follows the rules in that repo's `AGENTS.md`: check it with its `code/check_arabic_md.py --words`.
