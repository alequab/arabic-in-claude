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

## 2026-12-30: a stand-in that did more than the real thing
- Problem: the test of Claude Code on the web joined the session as a surface, because the desktop app does. The real site joins
  as none, so it draws nothing that a mod makes. The README of 0.1.0 promised the parts of the desktop app there, which was wrong.
- Fix: `code\app.py --surface web` joins as nothing. What is left there is the menu and what `/arabic-help` prints.
- Rule: before you play a client, read what people report about that client. Never write "works" of a place that nobody has tried.

## 2026-12-30: the desktop app calls every row expanded
- Problem: a notice kept the app's English label. The Arabic row was for `isExpanded: false`, and the app, which has no ctrl+o,
  always sends `true`. The test sent `false` and passed.
- Rule: a test of a row takes its props from a note of the real app, not from the terminal's habits.

## 2026-12-30: the app sums up steps in parts
- Found: the working line and the closed rows say `Ran 2 commands, searched code`: parts with a comma between them. People quote
  them in public reports, which gave most of the parts without a look into the app.
- Fix: each part is found by itself (`deeds` in `strings\steps.ts`). When one part is unknown, the whole line stays in English.

## 2026-12-30: Claude Code writes the mod's name before what a command prints
- Problem: `arabic-ui: ` came before the Arabic title and turned the line around.
- Fix: the page starts with an empty line, so the name stands alone.
- Seen again the same day: the replies of `/arabic-steps` and `/arabic-brief` had no empty line. The name turned them around, and the
  word `Claude` split the sentence into two parts in the wrong order. The tests passed. One look at the terminal showed it.
- Rule: every text that a command prints starts with an empty line, and each new one is looked at once with `code\tui.py`.

## 2026-12-30: one look at the real site was worth more than all the reading
- Problem: three claims about Claude Code on the web came from the docs, from reports and from a stand-in. Two were wrong: that the
  parts of the app show there, and that the `/` menu shows the mod's descriptions.
- Fix: at the owner's request the site was opened in their browser. It also writes out the summary of every row, which gave the
  whole grammar of the working line (`used github 2 times`, `and 2 more actions`, `1 failed`).
- Rule: ask for one look at the real place before you write about it.

## 2026-12-30: a panel takes no control character
- Problem: `/arabic-debug` stayed empty in the terminal after `/context`, whose lines carry colour codes. The unit tests had none.
- Fix: `seen.ts` keeps plain text.

## 2026-12-30: on the web, Claude is the one who can write Arabic
- Found: claude.ai/code draws every row itself, but a step with one command shows the description that Claude wrote for it. An
  Arabic description came out as an Arabic row there, with nothing in the browser.
- Found: the `language` setting tells Claude about replies, explanations and comments, and says nothing of these descriptions.
- Fix: `/arabic-steps` asks Claude for them, through `prompt.context`. That event comes once for each conversation and again after
  `/clear` or a compaction, so a change in the middle never makes Claude read everything again. `prompt.compose` would.

## 2026-12-30: `row-reverse` turns around on a page that goes from right to left
- Found: the mod sets the words of its own rows from the right with `flexDirection="row-reverse"`. On a page with `dir="rtl"` the
  same setting starts at the left, and «تشغيل أمرين» reads «أمرين تشغيل». Measured in a browser, not in the app.
- Open: the desktop app turns its frame around when Arabic is the first language of Windows. Whether its rows turn too must be
  seen by a person there.

## 2026-12-30: the app's own icon is worth more than an Arabic time
- Problem: to put the time of the working line in Arabic, the mod drew the line itself, with an icon of its own. The owner wants
  Claude's icon and no other, and the app still wrote its tokens after the line. A line 400 wide only pushed them to the far end,
  and one of full width left them where they were (seen by the owner).
- Fix: the mod hands the app the Arabic words, and the app draws its line. The time and the tokens stay in English.
- Rule: change the words of a drawing before you replace the drawing.

## 2026-12-30: a script that changes texts on a page with React
- One text can be changed twice before an observer hears of it. The second report then finds the script's own word and takes it for
  the page's. Fix: collect the changed texts first, then handle each one once.
- One label can stand in several texts side by side (`18` and ` to reconnect`). They are read together, and the Arabic goes into
  the first.
- A test that empties a box which belongs to React breaks React, not the script.
- A page takes longer to draw than a script to run. Time the script alone, or the browser gets the blame or the praise.

## 2026-12-30: an open part of a phrase took in the next part of the line
- Problem: `Retrying in 5s · attempt 2/10` came out as «تُعاد المحاولة بعد 5s · attempt 2/10». The `{time}` of the first part reached to
  the end of the line, so the second part was never read by itself. With another part before it, the line was right.
- Fix: in `phrase.ts` an open part stops at ` · `, unless the phrase has that sign itself.
- Rule: test a line of parts with the open part first, not only last.

## 2026-12-30: the desktop app says some things in its own words
- Found: 8 of the 45 rows of the app's `/` menu describe the command in other words than the terminal does, such as "Set a setting by
  key" for `/config`, and 4 more are hidden in the terminal. The mod is not affected, because it goes by the command's name. A tool
  that goes by the text misses them.
- Rule: "it covers the app" is a claim to count. Take every text that the app gets (`code/app.py`), and compare them one by one.

## 2026-12-30: Arabic costs tokens by the letter
- Found: the tokenizer of the newer Claude models takes nearly one token for each Arabic letter: 4 for `كتاب` and 5 for `مدرسة`, against 1
  for `book` and `school`. A vowel mark is one token more, and `٢٠٢٦` takes 10 against 4 for `2026`. Arabic in Latin letters saves nothing
  worth having. No mod can change any of it.
- Found: the constructions that translated Arabic is known for hardly occur in what Claude writes today: `يقوم بـ` 0 times and `تم` once in
  2,000 words, in 129 replies of Opus 5.5. An instruction against them would save next to nothing.
- Found: exact counts need no key. A subagent that runs `cat` on one file in each message grows its next request by that file.
- Rule: count what Claude really writes before you write a rule against it (`node code\tokens.mjs`).

## 2026-12-30: a shorter reply is easy, a shorter reply that says everything is not
- Problem: eleven wordings of one instruction were tried. "Two thirds of the words" brought the Arabic below the cost of English, and
  "no more and no less" to the same cost, and both had dropped points. The token counts showed nothing of it.
- Problem: the first good wording left pronouns with nothing to point at, verbs with no object, and Latin words that have an Arabic one.
- Fix: "Save on words, never on points", and one rule for each fault. A reader who doesn't know which reply is which counted the points,
  and a second one judged the Arabic.
- Found late: a rule about wording can make Claude think longer. At the highest effort level the first good wording added 1,107 tokens of
  thinking for each reply (95% range 117 to 2,205). The final one added 186 (-271 to 605), about what its shorter replies saved.
- Found later still: at medium effort Claude did not think before any of the same ten requests, so the whole saving stayed (1.63 times the
  English tokens before, 1.26 after). The first test had run at the level of the session, which nobody had chosen for it.
- Rule: choose the effort level of a test on purpose, start with the one that people use, and never mix two levels in one average.
- Rule: a change to what Claude is asked is checked in four ways: tokens of the reply, tokens of the thinking, points kept, and the
  language. One of them alone misleads.
- Rule: a rule about vowel marks backfires. Told to leave them out, Claude dropped the tanwin too. Told to write tanwin, it wrote
  «سريعةٌ مؤقتةٌ».
