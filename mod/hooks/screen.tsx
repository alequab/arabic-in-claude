import type { EngineInterface, On } from 'claude-code'

import { fromRight } from './direction'
import { anyOf, counted, finder, inLines, inParts, own } from './phrase'
import { errors } from './strings/errors'
import { help } from './strings/help'
import { output } from './strings/output'
import {
  hints,
  modeNames,
  modes,
  notices,
  pills,
  placeholders,
  progress,
  question,
  spinner,
  tasks,
  waiting,
} from './strings/phrases'
import { consent, tools } from './strings/tools'
import { anyVerbs, verbs } from './strings/verbs'
import { timeOfDay, timeSpan } from './time'
import { sentence } from './words'
import { startCounting, stopCounting } from './working'

const errorText = finder(errors)
const hintText = finder(hints)
const noticeText = finder(notices)
const pillText = finder(pills)
const progressText = finder(progress)
const spinnerText = finder(spinner)
const taskText = finder(tasks)
const outputText = new Map(
  Object.keys(output).map(command => [
    command,
    finder([...(own(output, command) ?? []), ...(own(output, '*') ?? [])]),
  ]),
)

/** The same seed always picks the same item, so a line that is drawn again does not change its words. */
const pick = <T,>(list: readonly T[], seed: string): T | undefined => {
  let sum = 0
  for (const letter of seed) sum = (sum * 31 + (letter.codePointAt(0) ?? 0)) >>> 0

  return list[sum % list.length]
}

/** One of Claude Code's playful words (`Sauteing`, `Baked`), known or new. */
const verbFor = (word: string) =>
  own(verbs, word) ?? (/^\p{Lu}[\p{Ll}'-]+(?:ing|ed)$/u.test(word) ? pick(anyVerbs, word) : undefined)

/** A mark with no width, for a word that must be there and is not to be seen. An empty one brings the English back. */
const UNSEEN = '\u200f'

/** Whether the person chose this word in the `spinnerVerbs` setting. Their words are never replaced. */
const isTheirWord = async ($: EngineInterface, word: string): Promise<boolean> => {
  const setting: unknown = await $.settings.read({ key: 'spinnerVerbs' })
  const theirs = typeof setting === 'object' && setting !== null && 'verbs' in setting ? setting.verbs : undefined

  return Array.isArray(theirs) && theirs.includes(word)
}

/** A key to words that the mod can't change, in one line: `Yes: نعم · No: لا`. */
const keyTo = (words: readonly { en: string; ar: string }[]) => words.map(({ en, ar }) => `${en}: ${ar}`).join(' · ')

/** Everything that Claude Code draws and lets a mod word. A text with no Arabic stays as it was. */
export const screen = (on: On) => {
  /** How each turn ended, by its length in milliseconds: the closing line is given the length alone. */
  const endings = new Map<number, { at: number; hasAgents: boolean }>()
  /** The turn that is running now. `ended` settles once its ending is in the map. */
  let running: { ended: Promise<void>; end: () => void } | undefined

  on('turn.start', async ($, e, next) => {
    if (e.agentId === undefined) {
      await startCounting($)
      let end = () => {}
      const ended = new Promise<void>(resolve => {
        end = resolve
      })
      running = { ended, end }
    }

    return next(e)
  })

  on('turn.complete', async ($, e, next) => {
    if (e.agentId === undefined) {
      stopCounting()
      const at = await $.clock.now()
      const agents = await $.agent.list()
      endings.set(e.durationMs, { at, hasAgents: agents.some(one => one.status === 'running') })
      running?.end()
      running = undefined
    }

    return next(e)
  })

  // The desktop app's line is in `working.tsx`.
  on('ui.render', { component: 'Spinner', surface: ['terminal', 'vscode'] }, async ($, e, next) => {
    const { word, message, suffix } = e.props
    if (message === null && (await isTheirWord($, word))) return next(e)
    const arabic = message === null ? (spinnerText(word) ?? verbFor(word)?.now) : inParts(message, spinnerText)
    if (arabic === undefined) return next(e)
    if (e.surface !== 'terminal') {
      return next({ ...e, props: { ...e.props, ...(message === null ? { word: arabic } : { message: arabic }) } })
    }
    // The terminal moves a highlight over the word, which cuts joined letters apart and scrambles them. So the word
    // is a text of its own, and Claude Code's line beside it keeps the star, the time and the tokens.
    const { Box, Text } = $.ui.resolve(e)
    const blank = message === null ? { word: UNSEEN } : { message: UNSEEN }
    const line = await next({ ...e, props: { ...e.props, ...blank, suffix: '' } })

    return (
      <Box gap={1}>
        <Box flexShrink={0} marginTop={1}>
          <Text color="claude">{/[….]$/.test(arabic) ? arabic : arabic + suffix}</Text>
        </Box>
        {line}
      </Box>
    )
  })

  on('ui.render', { component: 'TurnDuration' }, async ($, e, next) => {
    const { word, durationMs, isExpanded, waitingFor } = e.props
    // The full view keeps Claude Code's own line, which can hold more than a mod is told.
    if (isExpanded) return next(e)
    const { Text } = $.ui.resolve(e)
    if (waitingFor !== undefined) {
      const { agents, workflows } = waitingFor
      const what = [
        agents.length > 0 && counted(waiting.agents, agents.length),
        workflows > 0 && counted(waiting.workflows, workflows),
      ].filter(Boolean)

      return <Text dimColor>✻ بانتظار {what.join(' و')}</Text>
    }
    const verb = verbFor(word)
    // The line can be drawn a moment before the turn's end is told.
    if (running !== undefined && !endings.has(durationMs)) await Promise.race([running.ended, $.clock.sleep(500)])
    const ended = endings.get(durationMs)
    // With agents still running, Claude Code's line can say that it waits, and the mod isn't told: that line stays.
    if (verb === undefined || ended?.hasAgents || (await isTheirWord($, word))) return next(e)
    const ending = ended === undefined ? '' : ` · الساعة ${timeOfDay(new Date(ended.at))}`

    return (
      <Text dimColor>
        ✻ {verb.done} في {timeSpan(durationMs)}
        {ending}
      </Text>
    )
  })

  on('ui.render', { component: 'InfoNotice' }, ($, e, next) =>
    next({ ...e, props: { ...e.props, text: inParts(e.props.text, noticeText) ?? e.props.text } }),
  )

  on('ui.render', { component: 'PromptHint' }, async ($, e, next) => {
    const parts = e.props.hint === '' ? [] : e.props.hint.split(' · ')
    const words = parts.map(hintText)
    const { value: mode = '' } = await $.state.get({ plugin: 'engine', key: 'mode' })
    // The mode's own label stays in front in its colour, which can be a warning. This says it in Arabic.
    const name = own(modeNames, mode)
    if (words.length > 0 && words.every(word => word !== undefined)) {
      return next({ ...e, props: { ...e.props, hint: [name, ...words].filter(Boolean).join(' · ') } })
    }
    // A live counter (`1 shell`) works only in Claude Code's own line, so the Arabic follows that line.
    const counters = parts.map(pillText).filter(Boolean)

    return next(
      counters.length === 0 ? e : { ...e, props: { ...e.props, tail: ` · ${[name, ...counters].filter(Boolean).join(' · ')}` } },
    )
  })

  on('ui.render', { component: 'SessionMode' }, ($, e, next) =>
    next({ ...e, props: { ...e.props, modes: e.props.modes.map(mode => own(modes, mode) ?? mode) } }),
  )

  on('ui.render', { component: 'Placeholder' }, ($, e, next) => {
    const { file, sessionId } = e.props
    const examples = placeholders.filter(text => file !== null || !text.includes('{file}'))
    const text = pick(examples, sessionId)?.replace('{file}', () => file ?? '')

    return next(text === undefined ? e : { ...e, props: { ...e.props, text } })
  })

  on('ui.render', { component: 'ToolProgress' }, ($, e, next) =>
    next({ ...e, props: { ...e.props, hint: progressText(e.props.hint) ?? e.props.hint } }),
  )

  on('ui.render', { component: 'CommandOutput' }, ($, e, next) => {
    // In the terminal each piece of a row reads by its own first letter, so names and Arabic stand in two columns.
    // Claude Code puts the mod's name before the page, and it stays there.
    const page = e.props.text.indexOf(`**${help.title}**`)
    if (e.surface === 'terminal' && e.props.command === 'help' && page !== -1) {
      const { Box, Text } = $.ui.resolve(e)

      return (
        <Box flexDirection="column" paddingLeft={2}>
          <Text dimColor>{e.props.text.slice(0, page).trim()}</Text>
          {e.props.text
            .slice(page)
            .split('\n')
            .map(line => {
              const [, name, what] = /^- `([^`]+)` (.*)$/.exec(line) ?? []
              if (name === undefined) {
                return <Text bold={line.startsWith('**')}>{line.replaceAll(/\*\*|`/g, '') || ' '}</Text>
              }

              return (
                <Box>
                  <Box width={28} flexShrink={0}>
                    <Text color="suggestion">{name}</Text>
                  </Box>
                  <Text>{what}</Text>
                </Box>
              )
            })}
        </Box>
      )
    }
    const find = outputText.get(e.props.command) ?? outputText.get('*')
    const words = (find && inLines(e.props.text, find)) ?? e.props.text
    const text = e.surface === 'terminal' ? words : fromRight(words)

    return next(text === e.props.text ? e : { ...e, props: { ...e.props, text } })
  })

  on('ui.render', { component: 'UserMessage', props: { origin: { kind: 'task-notification' } } }, ($, e, next) => {
    // Under the notice of a workflow that failed stand lines that are not Claude Code's words.
    const text = inLines(e.props.text, taskText)
    if (text === undefined) return next(e)
    // The desktop app puts a label of its own before the text ("Background command completed"), which says the same.
    if (e.surface === 'desktop' && !e.props.isExpanded && !text.includes('\n')) {
      const { Box, Text } = $.ui.resolve(e)

      return sentence({ Box, Text }, text, { dimColor: true })
    }

    return next({ ...e, props: { ...e.props, text } })
  })

  // An app is sent this one as if the person had written it.
  on('ui.render', { component: 'UserMessage', props: { text: /^\[Request interrupted by user/ } }, ($, e, next) => {
    const text = errorText(e.props.text.trim())

    return next(text === undefined ? e : { ...e, props: { ...e.props, text } })
  })

  // Only a whole reply that is one of Claude Code's own error messages: what Claude writes is never touched.
  on('ui.render', { component: 'AssistantMessage', props: { text: anyOf(errors) } }, ($, e, next) => {
    const text = e.props.isSummary ? undefined : errorText(e.props.text.trim())

    return next(text === undefined ? e : { ...e, props: { ...e.props, text } })
  })

  // The permission prompt itself stays Claude Code's: this only explains, above it, what is being asked.
  on('ui.render', { component: 'Ask' }, async ($, e, next) => {
    const about = own(tools, e.props.tool) ?? (e.props.tool.startsWith('mcp__') ? own(tools, 'mcp') : undefined)
    if (about === undefined) return next(e)
    const { Box, Text } = $.ui.resolve(e)

    return (
      <Box flexDirection="column">
        <Text dir="rtl">{about.ask}</Text>
        <Text dir="rtl" dimColor>
          {keyTo(consent)}
        </Text>
        {await next(e)}
      </Box>
    )
  })
  // The question and its answers are Claude's own words. The key explains the words and keys around them.
  on('ui.render', { component: 'AskUserQuestion', surface: 'terminal' }, async ($, e, next) => {
    const { Box, Text } = $.ui.resolve(e)

    return (
      <Box flexDirection="column">
        <Text dir="rtl" dimColor>
          {keyTo(question)}
        </Text>
        {await next(e)}
      </Box>
    )
  })
}
