import { atom, read, update } from 'claude-code'
import type { EngineInterface, On, Timer } from 'claude-code'

import { fromRight } from './direction'
import { isFromAfar } from './help'
import { finder, inLines, inParts, own } from './phrase'
import type { Find } from './phrase'
import { seenChanges, seenTexts } from './seen'
import type { Place, Seen } from './seen'
import { appWords } from './strings/app'
import { offers, panes } from './strings/builtins'
import { commandPhrases, commands } from './strings/commands'
import { config } from './strings/config'
import { debugWords, places, version } from './strings/debug'
import { errors } from './strings/errors'
import { output } from './strings/output'
import { hints, notices, pills, progress, spinner, tasks } from './strings/phrases'
import { sentence } from './words'
import { stepOf, summaryOf } from './working'

const PANEL = 'arabic-debug'
const ARABIC = /\p{Script=Arabic}/u

/** More than a person reads in a panel. The report has them all. */
const MOST_SHOWN = 80

const filter = atom({ plugin: 'arabic-ui', key: 'debugFilter' } as const, 'missing', { shape: 'debugFilter-1' })
const drawnChanges = atom({ plugin: 'arabic-ui', key: 'debugChanges' } as const, 0, { shape: 'debugChanges-1' })

/** The direction marks by their Unicode names, since none of them can be seen. */
const MARKS: Readonly<Record<string, string>> = {
  '\u061c': 'ALM',
  '\u200e': 'LRM',
  '\u200f': 'RLM',
  '\u2066': 'LRI',
  '\u2067': 'RLI',
  '\u2069': 'PDI',
}

/** A text with its marks in sight. */
export const withMarksShown = (text: string): string =>
  text.replaceAll(/[\u061c\u200e\u200f\u2066\u2067\u2069]/g, mark => `<${own(MARKS, mark) ?? ''}>`)

const stepText: Find = text => {
  const step = stepOf(text)

  return summaryOf(text) ?? (step && [step.ar, step.name].filter(Boolean).join(' '))
}

/** Where to look for a text that a person asks about, by the place that it shows in. */
const tables = (): readonly (readonly [Place, Find])[] => {
  const words = (list: readonly { en: string; ar: string }[]) => finder(list)
  const said = Object.values(output).flat()

  return [
    ['Spinner', stepText],
    ['Spinner', words(spinner)],
    ['UserMessage', words(tasks)],
    ['PromptHint', words([...hints, ...pills])],
    ['InfoNotice', words(notices)],
    ['ToolProgress', words(progress)],
    ['AssistantMessage', words(errors)],
    ['command.describe', name => own(commands, name.replace(/^\//, ''))?.description],
    ['command.describe', words(Object.values(commandPhrases).flat())],
    ['config.describe', name => own(config, name)?.label],
    ['ui.offer', name => own(offers, name)],
    ['ui.status', words(Object.values(panes).flat())],
    ['CommandOutput', words(said)],
  ]
}

/** What the mod knows about one text: its Arabic with the place, and how a text with Arabic in it is put on the screen. */
export const checkText = (text: string): string => {
  const row = (name: string, what: string) => fromRight(`**${name}:** ${what}`)
  const found = tables().flatMap(([place, find]) => {
    const ar = inParts(text, find) ?? inLines(text, find)

    return ar === undefined ? [] : [row(debugWords.arabic, ar), row(debugWords.place, `${places[place]} \`${place}\``)]
  })
  const button = appWords.flatMap(group => group.words.filter(word => word.en.toLowerCase() === text.toLowerCase()).map(word => ({ ...word, title: group.title })))
  const meanings = button.flatMap(({ ar, what, title }) => [
    row(debugWords.arabic, what === undefined ? ar : `${ar}: ${what}`),
    row(debugWords.place, title),
  ])
  const known = [...found, ...meanings]
  if (ARABIC.test(text)) {
    return [row(debugWords.shown, ''), fromRight(text), row(debugWords.marks, ''), `\`\`\`text\n${withMarksShown(fromRight(text))}\n\`\`\``].join('\n\n')
  }

  return [row(debugWords.text, `\`${text}\``), ...(known.length > 0 ? known : [fromRight(debugWords.unknown)])].join('\n\n')
}

const isMissing = (one: Seen) => one.ar === undefined

/** Every text with its Arabic, in English around it: the report goes to whoever repairs the mod. */
export const report = (texts: readonly Seen[], about: string): string => {
  const rows = (list: readonly Seen[]) => list.map(({ place, en, ar }) => `- ${place}: ${en}${ar === undefined ? '' : ` => ${ar}`}`)
  const [missing, arabic] = [texts.filter(isMissing), texts.filter(one => !isMissing(one))]

  return [about, `\nStill in English (${missing.length}):`, ...rows(missing), `\nIn Arabic (${arabic.length}):`, ...rows(arabic)].join('\n')
}

let timer: Timer | undefined

const stop = () => {
  timer?.cancel()
  timer = undefined
}

/** Draws the panel again when a new text has come. */
async function follow($: EngineInterface) {
  stop()
  let last = seenChanges()
  timer = $.clock.every(2000, async () => {
    if (seenChanges() === last) return
    last = seenChanges()
    await update($, drawnChanges, () => last)
  })
}

/** `/arabic-debug`: which words came, what became of them, and how they appear. */
export const debug = (on: On) => {
  on('command.run', { command: debugWords.command }, async ($, e) => {
    const text = e.args.trim()
    if (text !== '') return { text: `\n\n${checkText(text)}`, isTextDisplayOnly: true }
    const { version: engine } = await $.session.version()
    const about = `arabic-ui ${version}, Claude Code ${engine}, ${(await $.session.surfaces()).join(' ') || 'no surface'}`
    const isPlaced = !isFromAfar(e.origin) && (await $.ui.open({ id: PANEL, title: debugWords.title })).isPlaced
    if (!isPlaced) return { text: `\n\n\`\`\`text\n${report(seenTexts(), about)}\n\`\`\``, isTextDisplayOnly: true }
    await follow($)

    return { text: debugWords.opened, isTextDisplayOnly: true }
  })

  on('ui.close', { id: PANEL }, ($, e, next) => {
    stop()

    return next(e)
  })

  on('ui.render', { component: 'Pane', requestId: PANEL }, async ($, e) => {
    const { Box, Text, Button } = $.ui.resolve(e)
    if (e.props.placement === 'widget') return <Text>{debugWords.title}</Text>
    await read($, drawnChanges)
    const wanted = await read($, filter)
    const texts = seenTexts()
    const missing = texts.filter(isMissing)
    const isTerminal = e.surface === 'terminal'
    const words = (text: string, isDim = false) =>
      isTerminal ? <Text dimColor={isDim}>{text}</Text> : sentence({ Box, Text }, text, isDim ? { dimColor: true } : {})
    const copy = async () => {
      const { version: engine } = await $.session.version()
      const text = report(seenTexts(), `arabic-ui ${version}, Claude Code ${engine}, ${e.surface}`)
      const { isCopied } = await $.ui.copy({ text, surface: e.surface })
      $.ui.toast(isCopied ? debugWords.copied : debugWords.failed)
    }
    const shown = (wanted === 'missing' ? missing : texts).slice(0, MOST_SHOWN)
    // The terminal's own `[ label ]` comes out as `] label [` around Arabic.
    const button = (key: string, label: string, onPress: () => unknown, isChosen = false) =>
      isTerminal ? (
        <Button key={key} label={`| ${isChosen ? `${label} •` : label} |`} plain onPress={onPress} />
      ) : (
        <Button key={key} label={label} variant={isChosen ? 'primary' : 'secondary'} onPress={onPress} />
      )

    return (
      <Box flexDirection="column" alignItems={isTerminal ? 'flex-start' : 'flex-end'} rowGap={isTerminal ? 1 : 'md'} width="100%">
        {words(debugWords.about, true)}
        <Box flexDirection="row-reverse" flexWrap="wrap" columnGap={isTerminal ? 1 : 'sm'}>
          {(['missing', 'all'] as const).map(name => {
            const count = name === 'missing' ? missing.length : texts.length

            return button(`filter:${name}`, `${debugWords.filters[name]} ${count}`, () => update($, filter, () => name), name === wanted)
          })}
          {button('copy', debugWords.copy, copy)}
        </Box>
        {shown.length === 0 && words(texts.length === 0 ? debugWords.empty : debugWords.allArabic)}
        {shown.map(({ place, en, ar }) => (
          <Box flexDirection="column" alignItems={isTerminal ? 'flex-start' : 'flex-end'}>
            <Box flexDirection="row-reverse" columnGap={isTerminal ? 1 : 'sm'}>
              {words(places[place], true)}
              <Text dimColor>{place}</Text>
            </Box>
            <Text>{en}</Text>
            {ar === undefined ? <Text color="warning">{debugWords.none}</Text> : words(ar)}
          </Box>
        ))}
        <Box flexDirection="row-reverse" columnGap={isTerminal ? 1 : 'sm'}>
          {words(debugWords.try, true)}
          <Text dimColor>{`/${debugWords.command} Ran a command`}</Text>
        </Box>
      </Box>
    )
  })
}
