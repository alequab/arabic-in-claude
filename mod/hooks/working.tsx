import { atom, read, update } from 'claude-code'
import type { EngineInterface, On, Timer } from 'claude-code'

import { finder, inParts } from './phrase'
import { spinner } from './strings/phrases'
import { steps } from './strings/steps'
import { timeSpan } from './time'
import { sentence } from './words'

const LONGEST_NAME = 48

/** The app's words while no step runs. */
const WORKING = 'Working'
const THINKING = 'Thinking'

const spinnerText = finder(spinner)

type Step = { ar: string; name?: string }

/** What the app says a step is doing, in Arabic, and the file or the search that it names. */
export const stepOf = (word: string): Step | undefined => {
  for (const { en, ar } of steps) {
    const [before = '', hole] = en.split(/\{(name|text)\}/)
    if (hole === undefined && word === en) return { ar }
    const name = hole !== undefined && word.startsWith(before) ? word.slice(before.length) : ''
    if (name === '' || (hole === 'name' && /\s/.test(name))) continue

    return { ar, name: name.length > LONGEST_NAME ? `${name.slice(0, LONGEST_NAME)}…` : name }
  }

  return undefined
}

/** Counts the seconds of a turn, so that the line is drawn again each second. Nothing else reads it. */
const second = atom({ plugin: 'arabic-ui', key: 'second' } as const, 0, { shape: 'second-1' })

/** Three dots that go round, in the place of the app's own. They move by themselves, and stand still for whoever asked for that. */
const DOTS = [
  '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="#d97757"><style>',
  '@keyframes turn{to{transform:rotate(360deg)}}@keyframes beat{50%{opacity:.35}}',
  'g{transform-origin:8px 8px;animation:turn 2.4s linear infinite}circle{animation:beat 1.2s ease-in-out infinite}',
  'circle:nth-child(2){animation-delay:-.4s}circle:nth-child(3){animation-delay:-.8s}',
  '@media (prefers-reduced-motion:reduce){g,circle{animation:none}}</style>',
  '<g><circle cx="8" cy="3.2" r="1.8"/><circle cx="12.2" cy="10.4" r="1.8"/><circle cx="3.8" cy="10.4" r="1.8"/></g></svg>',
].join('')

/** When the turn that runs now started, for a session that the desktop app shows. */
let startedAt: number | undefined
let timer: Timer | undefined
let drawnAt = 0

/** Draws the line again each second. While nobody looks at it the app does not ask for it, and the counting rests. */
async function tick($: EngineInterface) {
  drawnAt = await $.clock.now()
  timer ??= $.clock.every(1000, async () => {
    if ((await $.clock.now()) - drawnAt > 5_000) rest()
    else await update($, second, n => n + 1)
  })
}

const rest = () => {
  timer?.cancel()
  timer = undefined
}

export const stopCounting = () => {
  rest()
  startedAt = undefined
}

/**
 * Claude Code takes one hook for the start and one for the end of a turn, so `screen.tsx` calls these two. It follows `$`
 * into another file only through a declared function.
 */
export async function startCounting($: EngineInterface) {
  if ((await $.session.surfaces()).includes('desktop')) startedAt = await $.clock.now()
}

/**
 * The line at the end of the conversation in the desktop app that says what Claude is doing. The app draws the step and the
 * time in one place, which the mod takes over whole. The `6.8K tokens · Thinking` after them is another place, and no mod
 * reaches it, so nothing of it is said twice here.
 */
export const working = (on: On) => {
  on('ui.render', { component: 'Spinner', surface: 'desktop' }, async ($, e, next) => {
    const { word, message, mode } = e.props
    const said = message === null ? undefined : inParts(message, spinnerText)
    const step = message === null ? stepOf(word) : said === undefined ? undefined : { ar: said }
    if (startedAt === undefined) {
      if (step === undefined) return next(e)
      // The app lays its line out from the left, so the name comes first in the text: a reader from the right then meets the
      // Arabic, and the name after it. Dots after Arabic would land at its start.
      const text = step.name === undefined ? step.ar : `${step.name} ${step.ar}`

      return next({ ...e, props: { ...e.props, ...(message === null ? { word: text } : { message: text }), suffix: '' } })
    }
    const { Box, Svg, Text } = $.ui.resolve(e)
    await read($, second)
    await tick($)
    const isResting = message === null && word === WORKING && mode === 'thinking'
    const named = isResting ? stepOf(THINKING) : step
    const doing = named === undefined ? (message ?? word) : [named.ar, named.name].filter(Boolean).join(' ')

    return (
      <Box flexDirection="row-reverse" justifyContent="flex-end" alignItems="center" columnGap="sm">
        <Box flexShrink={0}>
          <Svg source={DOTS} alt={stepOf(WORKING)?.ar ?? WORKING} width={16} height={16} />
        </Box>
        {sentence({ Box, Text }, `${doing} · ${timeSpan(drawnAt - startedAt)}`, { dimColor: true })}
      </Box>
    )
  })
}
