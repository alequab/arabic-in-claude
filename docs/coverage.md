# What a mod can put into Arabic

This page describes Claude Code 2.1.358. The hook shapes marked "tested" also pass on 2.1.353.

Sources:
- `d.ts:N` is a line of `.tmp/ref/claude-code.d.ts`, the types that 2.1.358 writes. `ref` is `.tmp/ref/reference.md`, with a section or line.
- "docs" is a page under `https://code.claude.com/docs/en/`, read on 2026-12-29. The pages about cloud sessions were read on 2026-12-30. "mods repo" is the public folder `mods/` of `github.com/anthropics/claude-code`.
- "tested" means that `claude plugin test` accepted the shape (`.tmp/coverage/`). The test kit checks the hook and its answer. It does not paint a screen.
- "live test" with a number points to the last section.

The mod loads in the `user` tier. That tier runs before the mods built into Claude Code, so it hears them and can reword them (d.ts:20822, docs `plugins/mods/events`).

Verdicts:
- **translate**: no known loss.
- **with care**: possible, and the row says what to keep.
- **should not**: possible, but it breaks a rule of this project or costs more than it gives.
- **not possible**: the API gives no way.

Surfaces are written T (terminal), D (desktop app), V (VS Code) and M (mobile app). They come from the types. The docs table is narrower: it lists no site for M, and AgentRow for T and V only (docs `plugins/mods/reference`, "Render sites"). The letters are for sessions on your own computer. A cloud session, as on claude.ai/code, has no letter, because nothing that a mod draws shows there (see the rules below).

## Rules for every row

- VS Code frames what a mod draws or rewrites and labels it "Edited by the ... plugin" (docs `plugins/mods/interface`, "Draw in the VS Code extension"). Each Arabic row there may carry that label.
- `dir="rtl"` on a `Text` sets the reading direction in the terminal. Without it a row reads by its first strong letter (d.ts:19945). A prop such as `text` or `hint` has no direction.
- In the desktop app `dir` on a mod's own text does nothing yet, and all of it is laid out from the left ([#118593](https://github.com/anthropics/claude-code/issues/118593)). There each word can be a `Text` of its own in a `row-reverse` box that wraps.
- The desktop app gives each paragraph, heading, list and table of a message the direction of its first letter ([#107185](https://github.com/anthropics/claude-code/issues/107185)). Direction marks in a rewritten `text` work there, so the app keeps drawing the message.
- In a cloud session the hooks run, but what a mod draws appears "Not in every session" (docs `plugins/mods/overview`, "Where mods run"). Public reports say that nothing drawn shows: [#106320](https://github.com/anthropics/claude-code/issues/106320), for claude.ai/code and the Claude app, confirmed again on 2026-12-09 with 2.1.340, and [#120687](https://github.com/anthropics/claude-code/issues/120687), for the cloud threads of a project, tested on 2026-12-24. `$.session.surfaces()` is empty there, so no `ui.render` hook takes effect: no direction marks in messages, no working line, rows, notices or panel. What a command prints does show, and command descriptions are data and not a drawing. If the site starts to draw mods, the other parts can appear without a change to the mod. The same holds for a session of a computer that is opened there (Remote Control). That was seen on 2026-12-30: every row was in English, and a mod's command was in the site's list.
- A row that a hook is handed counts as rewritten, even when it is given back as it was. Put the condition in the matcher.
- A tree of your own hides what the mods beneath draw at that place. A rewritten prop does not.
- A rewrite in `ui.render` changes the drawing only. A rewrite in `session.append`, `prompt.*`, `tool.*` or `skill.prompt` changes what is stored or what the model reads.
- On a machine with an organization's settings, the built-in guard `sec-default` can pass by a person's hooks on events such as `settings.read` (docs `plugins/mods/admin`; mods repo, `sec-default/hooks/register.ts`).

## Components that Claude Code draws

Each one is `on('ui.render', { component: '<name>' }, hook)`.

| Component | What the person sees | Surfaces | Verdict | How, and what to keep |
| --- | --- | --- | --- | --- |
| `Spinner` | The moving line of a turn | T D V | with care | Pass on `word`, `message` and `suffix` (d.ts:15648). Tested. Time, tokens and effort stay English, since no prop carries them. `message` can hold a text that is not Claude Code's, so change known texts only. On D, `word` names the step, such as `Creating notes.md`. A word from the person's own `spinnerVerbs` must stay. The real app was heard saying `Reading lessons.md`, `Searching files docs/*.md`, `Running a command` and `Loading tools`. `Compacting session` and the summary of finished steps, such as `Ran 2 commands, searched code`, come in `word` too. The mod puts both in Arabic, and leaves a summary in English when it does not know one of its parts. For a shell command it shows the description that Claude wrote, which stays. The app draws the line whole, with Claude's own icon, and the mod gives it the words alone. An own tree could put the time in Arabic too, but it takes the place of the icon, and the app still writes `6.8K tokens · Thinking` after it (seen by a person). |
| `TurnDuration` | `Baked for 3s`, or what a finished turn still waits for | T | with care | A new `word` leaves the English `for 3s`, so draw your own `Text` from `durationMs` and `waitingFor` (d.ts:15681). Tested. The tree loses the clock (`done 6:05 PM`), the budget and the count of hidden messages, which the hook is not given. `waitingFor` is also absent when the counts differ (d.ts:15699), so an own tree can hide that Claude still waits. Call `next(e)` when `isExpanded`, or when `$.agent.list()` shows a running agent. |
| `InfoNotice` | A dim status line under the logo | T | translate | Pass on `text` (d.ts:15729). Tested. The `/command` after it stays. An organization's message must stay. |
| `PromptHint` | The line under the prompt: hints, permission mode, live counters | T D M | with care | A new `hint` replaces the whole line, and its pills are no longer live (d.ts:15828, 15851). The colour of a permission mode is probably lost too (live test 1). `tail` adds text and keeps the line. For a mode, draw a tree with theme colours such as `error`, `warning`, `autoAccept` and `planMode` (d.ts:20282). Read the mode from `$.state.get({ plugin: 'engine', key: 'mode' })` (d.ts:7377). |
| `SessionMode` | Labels such as `focus` and `memory paused` | T D | translate | Pass on `modes`, item by item (d.ts:15809). Tested. Unknown labels stay, since other mods add theirs here. |
| `Placeholder` | The dim example in the empty prompt box | T | translate | Pass on `text`. The hook reads `null`, not the English example, so this is new text and not a translation (d.ts:15927). Tested. Every other hint comes first. |
| `ToolProgress` | `(ctrl+b to run in background)` | T | translate | Pass on `hint` and keep the key, which the person can rebind (d.ts:15629). Tested. |
| `CommandOutput` | What a slash command printed | T D V M | with care | Pass on `text`. The stored row and the model keep the English (d.ts:15573). Tested. Match by `command`. Keep numbers, links and Markdown. Error lines keep their colour. Texts of `/diff` such as `Diff panel shown` arrive here too. In an app the same commands print other words than in the terminal: `code/app.py` lists what stays in English. |
| `ToolGroup` | `Read 3 files, ran 2 shell commands` | T D V M | with care | `isExpanded` is the only prop that changes the screen, so draw your own tree from `calls` (d.ts:15523). Tested. Call `next(e)` unless `isCallsOnly` is true. A live group can show a summary of the current task there, and an own tree hides it (d.ts:15541). In the desktop app the mod draws a `Button` of its own and, once pressed, passes `isExpanded: true` on, and the app then draws every step (seen by a person). The app folds notices into the row too (`finished a background subagent`), and no prop tells of them. In the other apps the Arabic stands beside the row. |
| `ToolUse` | A tool call's row | T D V M | with care | The name and the input are data and stay. The one word that is Claude Code's is `Interrupted`. Match `{ props: { isInterrupted: true } }` and answer a `Box` with `await next(e)` and one dim `Text` under it (d.ts:15423). Tested. The Arabic name of the action stands beside the row. |
| `ToolResult` | The result under a tool row | T D V M | with care | Draw your own tree only for a result that has one plain line. Leave diffs, output and images. An error is drawn from its text and not from `output` (d.ts:15488), so whether the hook gets that text is live test 2. Keep the `error` colour. Never rewrite `output`: it must fit the tool's schema (d.ts:15458). |
| `UserMessage` | The person's prompt, a background task's notice, a message from an agent or a session | T D V M | with care | Rewrite `text` only where `origin.kind` is `task-notification` (d.ts:15255). Tested. The name and the reason in it are not Claude Code's. `auto-continuation` may carry Claude Code's text too: open question 2. Never touch `composer`, `peer`, `channel` or `plugin`. Arabic prompts get the same direction marks as replies. In the desktop app a person's prompt has `origin.kind` `sdk`, and a notice gets a label of the app's (`Background command completed`) before its text, which an own tree replaces. `[Request interrupted by user]` comes as a `user` row there. |
| `AssistantMessage` | A block of Claude's reply | T D V M | with care | Only when the whole text is one of Claude Code's own error messages (d.ts:15315). Tested. The props do not say that a block is an error, so a reply that quotes an error word for word is changed too. For Arabic, `hooks/direction.ts` adds direction marks to `text`, on every surface. |
| `Ask` | A tool's permission prompt | T | with care | Explain above it, never in it: a column `Box` with `Text`, then `await next(e)` once, last (d.ts:15186). Tested. The matcher must name `Ask` as a string. In fullscreen it gets only blank rows, and may get none. The prompt's words, keys and choices cannot change. |
| `AskUserQuestion` | The question dialog | T D V M | with care | The words around the questions cannot change. A short Arabic help above works: `Box` with `Text`, then `await next(e)` once (d.ts:15153). Tested. Limit: 12 rows on T, 48 elsewhere, counted at 40 columns. The questions are the model's or a mod's, so never pass new `questions`. |
| `AgentRow` | An agent's row in the agent list | T D V M | should not | `label` is a model's progress text or the call's description (d.ts:265). The hook is not given the words that Claude Code adds, so a `body` would hide them (d.ts:16227). |
| `Welcome` | The logo with version, model, plan and folder | T | with care | All props are read only (d.ts:15771). An own tree loses the mascot. One Arabic line under `await next(e)` works. Tested. The parts are names, so there is little to gain. |
| `StatusLine` | The output of the person's own command | T | should not | It is not Claude Code's text (d.ts:15880). |
| `CodeBlock` | A fenced block in a reply | T | should not | It is the model's text (d.ts:15364). |
| `CommandRow` | The command's name in the slash menu | T D | not possible | It holds the name only, and the terminal draws its own row for a label with a right-to-left letter (d.ts:16247). The description goes through `command.describe`. |
| `ContextMenu` | The right-click menu of the desktop app | D | with care | A hook only adds rows. The app keeps its own, and the hook never sees them (d.ts:16277). The mod adds one on selected text that holds direction marks: it copies the text without them. Tested. |
| `Pane` | A mod's pane. For the built-in mods: `/diff`, `/plan` | T D V M | with care | See "Mods built into Claude Code". The close mark, the tab row and the scroll count are the engine's and stay. |
| `AbovePrompt` | A mod's row above the prompt, and the surveys | T D V M | with care | The same for built-in mods. The surveys, `[-]` and `n more` are the engine's and stay (d.ts:15945). |
| `BesidePrompt` | A mod's cell beside the prompt | T D | with care | The same for built-in mods. No public built-in mod draws one. Keep within `maxColumns`. |
| `Placed` | A row that a mod placed in the transcript | T D V M | with care | The same for built-in mods. No public built-in mod places one. |

## Events that carry text

| Event | What the person sees | Surfaces | Verdict | How, and what to keep |
| --- | --- | --- | --- | --- |
| `ui.render` | See the components above and below | T D V M | with care | One row for each component. |
| `command.describe` | The description and hint in the slash menu and `/help` | T, others live test 8 | with care | Match `provider.tier` `core` or `builtin`, then pass on `description` and `argumentHint` (d.ts:2413). Tested. Claude Code also builds the list of skills for the model from it, so `prompt.attachment` must put the English back (`skill_listing`). A description can change with the state, so compare the English before you replace it. On claude.ai/code the `/` menu shows the site's own descriptions, and none for the command of a mod (seen on 2026-12-30). |
| `config.describe` | The label and help of a `/config` row | T, others live test 8 | translate | Match `provider.tier`, then pass on `label` and `description` (d.ts:2690). Tested. The values (`auto`, `default`) are not on the event and stay English. Rows of built-in mods come here too, such as `cc-plugin-agents-md.instructionFiles`. |
| `ui.tip` | The tip under the spinner | T | with care | The event gives ids and no words. Let `next(e)` pick, then answer `{ id, text, label }` (d.ts:23557). Tested. Such a tip keeps no history (ref, line 315), so keep your own list in `$.store`. Leave `organization` and `marketplace` tips as they are. A tip that a new version rewords keeps its old Arabic. |
| `ui.offer` | Claude Code's own hint and upsell messages by the prompt | T | with care | The event gives an id and no words (d.ts:22935). For a known `hint` id: raise `$.ui.toast(ar, { place: 'bar', key })` and answer `{ isShown: false }`. Tested. The answer is kept, so without `$.ui.invalidate('ui.offer')` a hint would come once and never again. It never fired in four app sessions. Ids seen: `stash-hint`, `kill-paste-hint`, `external-editor-hint`. Links are lost. Leave `upsell`, which can hold a price or a condition, and leave unknown ids. |
| `command.run` | A command's own page, such as `/help` | T D V M | with care | Answer `{ text, isTextDisplayOnly: true }` without `next` (d.ts:2582). Tested. Without that flag the model reads the Arabic. The page shows under the mod's name. Do not use it to translate other commands: the printed row would be stored in Arabic. Use `CommandOutput`. `/arabic-help` opens the panel, which also has the words of cloud sessions. Where no panel opens, it prints the Arabic meaning of the site's English buttons by place: starting a cloud session, the environment dialog, the session page, scheduled tasks, the permission card and the modes. `/arabic-help commands` prints the commands. The direction marks are in the printed text already, because no hook sees it drawn. It reads `CLAUDE_CODE_REMOTE` with `$.env.get` to know that it is in a cloud session, and then adds the setup script for Arabic replies. A command that is typed on claude.ai/code or on a phone comes with `origin.kind` `bridge`. A panel would open at the computer, so the page is printed. `/arabic-debug` shows each text that a hook was given with its Arabic, from memory (`hooks/seen.ts`). |
| `config.set` | Why the menu refused a change | T | not possible | A `deny` after `next(e)` fails the hook (d.ts:2838). |
| `vcs.diff` | The reason in `Diff unavailable (...)` | T D V | should not | `{ unknown }` can be reworded (tested), but other mods read the same answer. Reword it in the pane. |
| `vcs.isolate`, `vcs.status`, `vcs.release` | Reasons and notes about a worktree, at exit or in a tool's result | T | should not | The model reads the tool's result (d.ts:24025), and the answers decide what is deleted. |
| `prompt.autocomplete` | Rows under the prompt for `@` and other marks | T | not possible | Claude Code's own rows are not on the event (d.ts:13174). |
| `prompt.suggest` | The dim guess at the next prompt | T D V | should not | It is the model's text, and it becomes the person's prompt. |
| `turn.complete` | A line under the answer | T | should not | Claude Code shows none of its own there (d.ts:7031). |
| `session.append` | Notices, such as the one after a compaction, and every other row | T D V M | should not | For `{ door: 'notice' }` the text can be rewritten (tested), and the model never reads a notice. But the change is stored in the transcript, which this project forbids. No render component exists for a notice, so this is the only way in. The screen may show the English first (d.ts:6851). |
| `session.receive`, `session.send` | Messages between sessions and agents | T D V M | should not | The model reads them. |
| `session.compact`, `session.load` | One line that says why nothing happened | T | should not | The reason is written by the hook that refused (d.ts:17168, 17697). |
| `agent.spawn`, `agent.report` | A task's short description, an agent's report | T D V M | should not | Both are the model's text, and the model reads the report. |
| `prompt.submit`, `prompt.fill`, `prompt.edit`, `prompt.change` | The person's own prompt | T D V M | should not | It is the person's text. |
| `prompt.section`, `prompt.compose`, `prompt.attachment`, `skill.prompt`, `tool.describe`, `attribution.text` | Mostly nothing. The last one lands in commits | none | should not | The model reads them. |
| `prompt.context` | What a conversation begins with for Claude | none | with care | The model reads it, so the mod adds to it only after the person typed `/arabic-steps` or `/arabic-brief`. The first adds a block that asks Claude to label its steps in Arabic, and those labels show everywhere, also on claude.ai/code (seen on 2026-12-30). The second adds one that asks for Arabic replies in fewer words. It is asked once for each conversation, and again after `/clear` or a compaction. Tested. |
| `tool.call`, `tool.check`, `tool.judge`, `tool.run` | The reason in a permission prompt, a refusal, a result | T D V M | should not | They decide permissions, and the model reads the texts. |

## Calls on `$` that carry text

Any mod can make these calls, and Claude Code's built-in mods do. Hook the event by name and change it only when `next.origin.tier === 'builtin'` and the text is known.

| Call | What the person sees | Verdict | How, and what to keep |
| --- | --- | --- | --- |
| `ui.open` | The title of a pane's tab | with care | Pass on `title`. The `id` is pinned (d.ts:11130). Tested. |
| `ui.status` | A line under the prompt with the mod's name | with care | Pass on `text`. Tested. The `diff` mod uses it. |
| `ui.log` | A dim line in the transcript | with care | Pass on `text` where `to` is `transcript`. Tested. The `agents-md` and `sec-default` mods use it. An organization's refusal must stay. |
| `ui.toast` | A short message | with care | Pass on `text`. Tested. `claude plugin validate` then says "may draw a footer line with no plugin name". No public built-in mod raises one. |
| `ui.notify` | A system notification from a mod | with care | Pass on `text` and `title`. Tested. Claude Code's own notifications do not come here: see `classic.Notification`. |
| `ui.notice` | A line beside an open dialog | with care | Only for your own help, on surfaces where `Ask` is not raised: open question 1. From `tool.check`, call `next(e)`, then `$.ui.notice(e.tool_use_id, ar)` when the decision is `ask`, and return the same verdict. Tested. This puts the mod in the permission path, so the owner decides. |
| `command.register` | The menu text of a built-in mod's command, such as `/diff` | translate | Use `command.describe`, which covers it. A hook on this call makes `validate` say that the mod may change what others register. |
| `settings.read` | Texts that settings hold: `spinnerVerbs`, `spinnerTipsOverride`, `companyAnnouncements` | should not | A hook can hand Claude Code other settings (tested; docs `plugins/mods/events`). Arabic `spinnerVerbs` would work without a render hook. But the hook reads every setting, `env` and key helpers included, and it can override the person's choice. |
| `ui.ask` (no event of its own) | A question that a mod asks | should not | The question is that mod's, and the answer is compared with the English label (d.ts:3320). |
| `agent.register`, `tool.register`, `tool.list` | Descriptions in `/agents` and `/mcp` | should not | The model reads them. |
| `command.list`, `config.list` | Nothing by itself | should not | They answer other mods. Read them for your own page. `config.list` already has the Arabic labels (d.ts:4458). |
| `mcp.connect` | A sentence that a mod may show | should not | It answers the calling mod, which may compare it. |
| `prompt.paint` | Marks that a mod draws over the draft | should not | They are other mods' own. |
| `audio.speak` | Speech | should not | Claude Code says nothing through it. Only mods do. It is the only call that a person hears as words. |

## Settings hooks (`classic.*`) that carry text

| Event | What the person sees | Verdict | Why |
| --- | --- | --- | --- |
| `classic.Notification` | `Claude is waiting for your input` and others, outside the window | not possible | The answer has no field for the text (d.ts:2022). A second Arabic notification through `$.ui.notify` would come beside the English one. |
| `classic.MessageDisplay` | Claude's reply as it appears | should not | `displayContent` replaces it, but it is the model's text (d.ts:2001). |
| `classic.PermissionRequest`, `classic.PreToolUse`, `classic.PermissionDenied`, `classic.PreModelSwitch` | A reason in a prompt or a refusal | should not | They decide permissions. |
| `classic.Elicitation`, `classic.ElicitationResult` | An MCP server's question | not possible | The text is the server's. A hook can only answer in the person's place (d.ts:5784). |
| `classic.StopFailure` | An API error | not possible | It only reports. The text on the screen is an `AssistantMessage`. |

## Mods built into Claude Code

Their drawings reach the hook as plain trees, not as a closed node. So a hook can change each string and keep the buttons:

`on('ui.render', { component: 'Pane', plugin: ['diff', 'cc-plugin-diff'] }, async ($, e, next) => inArabic(await next(e)))`

Tested on all four surfaces, with an inline mod in the `builtin` tier. The buttons and the text field still reached their own handlers.

Keep these when you change a tree:
- Without `plugin` in the matcher, a hook does not hear another mod's panes or rows.
- Change only strings that are children of `Text` or `Button`, and `label`, `placeholder`, `submitLabel` and `valueText`. Match whole known texts.
- Never change `Code`, `Markdown`, `Raster`, `Svg`, a file path, a `key`, a `hotkey` or `press`.
- Keep one row as one row. The `diff` mod counts rows to scroll and to find the file under a click.

| Mod | What the person sees | Verdict | How |
| --- | --- | --- | --- |
| `cc-plugin-diff` | The `/diff` pane, its status line and its printed line | with care | `Pane`, `ui.open`, `ui.status`, `CommandOutput` and `command.describe`. Its texts are in the mods repo, such as `Loading diff…` and `Uncommitted changes`. |
| `cc-plugin-plan` | The `/plan` sidebar | with care | `Pane`. The plan is the model's text. The words are not public: collect them live. |
| `cc-plugin-you-should-know` | A note above the prompt. Off by default | with care | Change the frame only. The note is a model's text. |
| `cc-plugin-easel` | Charts, and two `/config` rows | with care | `config.describe` for the rows. A chart holds data and is drawn as cells or `Svg`: leave it. |
| `cc-plugin-agents-md` | One `/config` row and log lines | with care | `config.describe` and `ui.log`. |
| `cc-plugin-sec-default`, `privacy`, `hipaa-default` | Refusals | should not | They speak for an organization or guard an address, and the model reads the refusals. |
| `cc-plugin-telemetry`, `cc-plugin-plugin-authoring`, the tips mod | Nothing drawn. Their names show in `/plugin` | not possible | No hook hears the rows of `/plugin`. The tips themselves go through `ui.tip`. |

## Parts of a plugin that are not hooks

| Part | What the person sees | Verdict | How, or why not |
| --- | --- | --- | --- |
| `plugin.json` `displayName`, `description` | The mod's own row in `/plugin` | translate | It is the mod's own text. |
| `userConfig` | The mod's own options in `/config` | translate | Write `title` and `description` in Arabic. |
| `settings.json` in the plugin | Defaults under the person's own settings | with care | The changelog says that plugins can ship one, and the types name a `plugin` layer beneath `user` (d.ts:18704). `validate` accepted `spinnerVerbs` in it, but also a made-up key, so that proves nothing: live test 6. If it works, it is the best way for the verbs. No hook reads settings, and the person's own setting wins. |
| `output-styles/` | The style's name in `/output-style`. It also steers Claude's replies | should not | It changes the system prompt. |
| `themes/` | Colours, and the theme's name in `/theme` | not possible | A theme holds no text of Claude Code. |
| `skills/`, `commands/`, `agents/`, `workflows/` | New names in the menus | should not | They add text for the model and translate nothing. |
| `monitors`, `channels`, `mcpServers`, `lspServers`, `bin/`, `types`, `dependencies`, `evals` | Only the mod's own names | not possible | They hold no text of Claude Code. |

## Settings that the person can choose

The mod should name these in its README and never set them.

| Setting | What it changes |
| --- | --- |
| `language` | The language of Claude's replies, of session titles and of dictation. It is an instruction to the model. On claude.ai/code `/config` opens the site's settings page (docs `claude-code-on-the-web`), so there a line in the environment's **Setup script** that writes to `~/.claude/CLAUDE.md` takes its place, for new sessions in that environment (docs `cloud-environments`, "Add personal preferences without committing to the repo", for environments that Anthropic hosts). |
| `spinnerVerbs` | The words of the spinner. The past-tense words (`Baked`) are not mentioned in the docs. |
| `spinnerTipsOverride` | Extra tips, or tips in place of the built-in ones. |
| `timeFormat` | The clock. `24-hour` removes `AM` and `PM`. |
| `modelPicker` | Labels and descriptions of rows in `/model`. It also changes which models are listed. |
| `companyAnnouncements` | An organization's message. |

## Text that no name in the API reaches

None of these has an event, a component or a call:
- the words and choices of the permission prompts, and the plan approval dialog
- the frame, search box and values of `/config`
- the screens of `/model`, `/mcp`, `/plugin`, `/permissions`, `/resume`, `/agents`, `/status` and `/context`
- the agent view (`claude agents`)
- the first-run, sign-in and folder trust screens
- warnings and results on the notification line (d.ts:6111)
- system notices in the transcript, apart from the stored row
- the survey, the exit dialog, the terminal's title and `claude --help`
- the menus, sidebars, buttons, settings and permission cards of the desktop app, claude.ai/code, VS Code and the mobile app. claude.ai
  has 36 interface languages, and none of them is written from right to left (seen on 2026-12-30). The desktop app has 11 and no Arabic (requests [#115115](https://github.com/anthropics/claude-code/issues/115115) and
  [#116775](https://github.com/anthropics/claude-code/issues/116775)). In the browser an extension can translate them
- the desktop app's WSL sessions, and its SSH sessions when the mod is only on your own computer: no hooks run there

## Names that carry no text of Claude Code for a person

Events: `ui.resolve`, `ui.press`, `ui.input`, `ui.select`, `ui.message`, `ui.fault`, `ui.pointer`, `ui.scroll`, `ui.focus`, `ui.key`, `agent.offer`, `prompt.mention`, `tool.offer`, `telemetry.log`, `telemetry.mark`, `vcs.detect`, `vcs.list`, `session.start`, `session.attach`, `session.detach`, `session.measure`, `session.stop`, `session.state`, `session.end`, `plugin.register`, `turn.start`, `turn.step`, `engine.create`. Calls: `model.complete`, `model.classify`, `model.fork`, `model.stream`, `audio.play`, `mcp.call`, `session.cwd`, `session.root`, `session.model`, `session.turns`, `session.id`, `session.messages`, `session.repo`, `session.surface`, `session.surfaces`, `session.authorize`, `session.identity`, `session.usage`, `session.version`, `session.info`, `session.machine`, `session.redact`, `session.waitUntil`, `turn.abort`, `prompt.read`, `prompt.media`, `agent.list`, `agent.limits`, `agent.call`, `ui.invalidate`, `ui.close`, `ui.panes`, `ui.place`, `ui.selection`, `ui.copy`, `ui.view`, `ui.cancelNotify`, `ui.blit`, `theme.set`, `theme.clear`, `fs.read`, `fs.write`, `fs.remove`, `fs.rename`, `fs.copy`, `fs.list`, `fs.exists`, `fs.stat`, `fs.ancestors`, `store.get`, `store.set`, `store.delete`, `store.keys`, `state.get`, `state.set`, `clock.now`, `clock.sleep`, `clock.after`, `clock.every`, `http.fetch`, `http.stream`, `process.run`, `process.spawn`, `process.hookEnv`, `process.open`, `process.send`, `process.end`, `process.read`, `process.signal`, `process.close`, `env.get`, `env.set`, `wasm.compile`, `plugin.name`, `plugin.root`. Settings hooks: `classic.ConfigChange`, `classic.CwdChanged`, `classic.DirectoryAdded`, `classic.FileChanged`, `classic.InstructionsLoaded`, `classic.Interrupt`, `classic.PostCompact`, `classic.PostModelSwitch`, `classic.PostToolBatch`, `classic.PostToolUse`, `classic.PostToolUseFailure`, `classic.PreCompact`, `classic.PreSkillShellCommand`, `classic.SessionEnd`, `classic.SessionStart`, `classic.Setup`, `classic.Stop`, `classic.SubagentStart`, `classic.SubagentStop`, `classic.TaskCompleted`, `classic.TaskCreated`, `classic.TeammateIdle`, `classic.UserPromptExpansion`, `classic.UserPromptSubmit`, `classic.WorktreeCreate`, `classic.WorktreeRemove`. Components: `AbovePromptList`, `BesidePromptList`, `Backdrop`, `Underlay`, `UnderlayList`.

Two of these need a note. `ui.resolve` can swap the `Text` element of every other mod (tested). It hears all their words, and even a hook that only passes has every table built again, so do not use it. `turn.step` streams the model's reply, which is not Claude Code's text.

## Live tests

Done on 2026-12-29 with the stand-in API, on 2.1.353 and 2.1.358 unless noted:

1. **PromptHint colours and pills.** The mode's own label stays in front of a rewritten `hint`, in its colour. A rewrite
   does end the live counters, so the mod rewrites only a line whose parts it knows all, and else adds `tail`.
2. **ToolResult on an error.** The hook gets the text of the error in `output`. The mod leaves errors alone.
3. **`/help` and what Claude reads.** The page is in no request. The list of skills was, see `command.describe` above.
4. **The menu's search** (2.1.353). It looks in the drawn description, so an English word of the old one finds nothing. Arabic
   letters after `/` open no menu.
5. **Built-in panes.** `/diff` reads right, and its buttons and files are untouched.
6. **TurnDuration while agents run.** `waitingFor` is there while the line waits. With an agent running and no
   `waitingFor`, the mod leaves the line to Claude Code.
7. **Spinner.** The moving highlight cuts Arabic letters apart, so the word is a `Text` of its own (see `lessons.md`).
8. **The slash menu outside the terminal** (2.1.358). Claude Code was started the way the desktop app and VS Code start it. It
   handed over its list of commands with every description in Arabic: 45 of 45, and 44 of 44 for VS Code. A chat that was
   open before the install gets the Arabic list after `/reload-plugins`.
9. **The desktop app itself** (app 20.3155.2, 2.1.358). A small mod in a real chat noted what the app asks for: messages, tool
   rows and groups, the step line, the prompt hint (always empty), and the places for a band and a cell by the prompt.
10. **Two copies at once.** With the mod installed and also loaded with `--plugin-dir`, the text above a permission prompt
   still comes once.

Still open:

1. **How the apps draw it.** Look at the slash menu, the Arabic messages, the words beside tool rows and the panel in D and V.
   Claude may not view its own app's window, so a person has to look.
2. **Rows of a finished usage limit.** Let the wait for one end, and look at the row that comes.
3. **The other apps.** VS Code and Claude Code on the web were played with `code/app.py` alone. claude.ai/code was seen
   with a session of a computer, and not with a cloud session. Look there at the page of `/arabic-help`, and at whether
   anything drawn shows.
4. **Plan approval.** See if `Ask` is raised with `tool` `ExitPlanMode` when a plan is written.
5. **A Windows that starts with Arabic.** The app turns its frame from right to left there. See if the words of the mod's own
   rows (tool groups, notices, the working line) still stand in order.
