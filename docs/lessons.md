# Lessons: claude-code-arabic

Add an entry when something goes wrong and gets fixed, or when a discovery would save time next time.

Format:

## YYYY-MM-DD: short title
- Problem: what happened
- Fix: what worked
- Rule: what to do next time

## 2026-12-29: how Claude Code draws Arabic on Windows
- Found: the app writes the letters in display order itself, in every Windows terminal. Windows Terminal joins them. So a text
  snapshot looks reversed and is right.
- Found: brackets and « » are not mirrored: `(x)` shows as `)x(`. Seen in Windows Terminal. The brackets of a `Button` are
  the app's own and turn too, so an Arabic button is `plain` with `|` at both ends.
- Found: each `Text` is ordered by itself, from its first strong letter. A slash menu row is one text that starts with
  `/name`, so a Latin word in the middle of a description swaps the Arabic on its two sides.
- Found: U+2066 to U+2069 show as "�". U+200E and U+200F are dropped.
- Rule: no brackets and no « » in Arabic text. A command description has a Latin word only at its end. Two columns are two
  `Text` elements.

## 2026-12-29: a drawing of the mod's own loses what the hook isn't told
- Problem: the closing line lost its time ("done 10:56 PM"), and a group with no calls in it (thinking alone) drew an empty line.
- Fix: the time comes from `turn.complete`, matched by the turn's length. The line can be drawn before that event, so it waits
  up to half a second. A group is drawn only when it is finished, closed and holds calls alone.
- Rule: before you replace a line, compare it with the English one in every state: live, finished, failed, refused, expanded.

## 2026-12-29: Claude Code's own row can't stand in a box with a width
- Problem: "a tree ToolUse refuses: engine node under a Box with prop width". The hook was skipped and the row stayed English.
- Fix: the row fills its line by itself, so a label after it lands at the right edge: `gap`, and `flexShrink={0}` on the label.

## 2026-12-29: test without an account or a model
- `claude plugin test mod` needs neither. A hook that asks `$` for something (`settings.read`, `state.get`, `agent.list`) needs
  a stand-in for it in the test, or it is skipped and the English shows.
- The live app runs against `code\fake_api.py` with its own home folder. Never with the owner's `~\.claude`.

## 2026-12-29: the moving highlight scrambles Arabic
- Problem: the spinner colours its word letter by letter, so joined letters came apart and changed places in half of the
  frames. Marks and spaces around the word did not help. A single snapshot looked right and hid it: count over many frames.
- Fix: the Arabic is a `Text` of its own beside Claude Code's line, whose word is U+200F (an empty word brings the English
  back). Right in 177 of 177 frames on 2.1.353 and 2.1.358.

## 2026-12-29: a fresh reader finds what the writer can't
- Problem: «التجديف» (rowing) also means blasphemy, and "try again in a moment" had become "it will be tried again".
- Fix: a Sonnet reader that had not written the text compared each pair with the English. 38 findings, all applied.
- Rule: every new text goes past a fresh reader before it ships.

## 2026-12-29: `command.describe` also reaches Claude
- Problem: Claude Code builds the list of skills for the model from the same descriptions as the menu. The Arabic went into
  it (10,296 characters became 5,110), so Claude lost the English that it chooses a skill by. All tests passed: none of
  them looked at a request.
- Fix: a hook on `prompt.attachment`, type `skill_listing`, puts each original description back. `code\same_requests.py`
  compares whole requests with and without the mod: the same on 2.1.353 and 2.1.358.
- Missed at first: a row with two names, `- ship-local (ship): ...`. The stand-in session has no such skill, so the comparison
  passed. It showed in a real session of the desktop app: look at the list there too after a change.
- Left: `/context` reckons the size of the skills from the menu's descriptions, so its figure for them is too low.
- Rule: "it changes only the screen" is a claim to measure at the API, not to conclude from the types.

## 2026-12-29: test tools can touch the owner's own things
- Problem: a run pressed "Copy to clipboard" in `/export` and replaced the owner's clipboard. The home folder and the config
  are isolated, the clipboard is not.
- Rule: no scene that copies, opens a browser or plays sound. `SKIPPED` in `code\collect.py` lists them.

## 2026-12-30: right to left in the desktop app
- Found (public reports, app 19 and 20): the app sets the direction of each paragraph, heading, list and table from its first
  letter, a list from its first item and a table from its first header cell. So Arabic that opens with a name turns around.
- Found: `dir="rtl"` on a mod's own `Text` does nothing there, so a reply that the mod draws itself comes out worse. Marks in
  the text of the app's own row do work: U+061C and U+200F at the start, U+2067 around the line, U+2066 around each name.
- Fix: `direction.ts` rewrites the drawn text and leaves the drawing to the app, which keeps links, tables and the copy button.
  In the mod's own panel each word is a `Text` in a `row-reverse` box that wraps.
- Rule: search the public reports before building on what a type promises. They saved a drawing of our own that would have failed.

## 2026-12-30: a row that is only passed on counts as changed
- Problem: a hook on every message gave each one back as it was, and Claude Code still told the app "rewritten". VS Code puts
  the mod's name on such a row.
- Fix: the matcher holds the condition (`props: { text: /.../ }`), so the hook does not run for any other row.

## 2026-12-30: play the app's part to see what it gets
- Found: Claude Code explains its own wire format when a question is wrong (`ui_attach`, `ui_render`, `ui_press`).
  `code\app.py` uses it. It showed that most of what commands print in the app differs from the terminal and was in English.
- Found: only the app itself knows its words for a step ("Reading lessons.md"). A small mod that notes them, loaded in a real
  chat for a few minutes, gave the list.

## 2026-12-30: an update by hand needs two commands
- Problem: `claude plugin update` said "already at the latest version" with a newer one on the server, on 2.1.353 and 2.1.358.
- Fix: `claude plugin marketplace update <source>` first. Tested against a git server on this computer.
- Rule: people get a new version only when `version` in `plugin.json` goes up. Raise it in every release.

## 2026-12-30: Git Bash paths with MSYS_NO_PATHCONV
- Problem: with that variable set, `/c/Work/...` reached git and Claude Code as it was, and they made a folder `C:\c\`.
- Rule: with the variable set, give Windows programs `C:/...` paths only.

## 2026-12-30: what only a person can see in the desktop app
- Claude may not view its own app's window, and a tree says nothing about how the app paints it. The owner's screenshots showed
  five faults that every test had passed: a name in the middle of a line that swapped the words around it, an English label
  before a notice, a doubled token number, a frozen icon, and a line that fell back to English.
- Rule: a new drawing for the app goes into one chat first, and a person looks at it before it is published.

## 2026-12-30: a counter that gives up
- Problem: the working line counts the seconds. When the app did not ask for the line for ten seconds, the counter ended itself
  and the app's half-English line came back.
- Fix: the counter rests, keeps when the turn started, and goes on at the next drawing.

## 2026-12-30: what the loader refuses
- One hook for each event without a matcher in the whole mod. A function that takes `on` may not give a value back. `$` goes into
  another file only through a declared `function`, not through a `const`.
- Rule: run `claude plugin test` after each small step. The types say nothing of these.
