import type { On } from 'claude-code'

import { fromRight } from './direction'
import { counted, finder, inParts, own } from './phrase'
import { note } from './seen'
import { spinner } from './strings/phrases'
import { deeds, deedsOn, running, steps, times } from './strings/steps'
import { failures } from './strings/tools'

const LONGEST_NAME = 48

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

const deedText = finder(deeds)

/** A part that names something, how often or for what: `used claude-in-chrome 2 times`, `used github: get issue`. */
const NAMED = /^(used|tried to use|ran skill|read|edited|created) (\S+?)(?: (\d+) times|: (.+)| and (\S+))?$/

/** What a file is called. `Read everything` is Claude's own description of a command, and stays as it is. */
const FILE = /[./\\]|^[A-Z][A-Z_-]+$/
const ABOUT_FILES = new Set(['read', 'edited', 'created'])

/** One part of a sum of steps in Arabic, or nothing when the mod does not know it. */
const partOf = (part: string): string | undefined => {
  const [verb = '', ...rest] = part.split(' ')
  const name = verb.toLowerCase()
  const said = [own(running, name) ?? name, ...rest].join(' ')
  const known = deedText(said)
  if (known !== undefined) return known
  const [, deed = '', thing = '', often, tool, other] = NAMED.exec(said) ?? []
  const ar = own(deedsOn, deed)
  if (ar === undefined || (ABOUT_FILES.has(deed) && !FILE.test(thing))) return undefined
  if (often !== undefined) return `${ar} ${thing} ${counted(times, Number(often))}`
  if (tool !== undefined) return `${ar} ${thing}: ${tool}`

  return other === undefined ? `${ar} ${thing}` : `${ar} ${thing} و${other}`
}

/** A sum of steps such as `Ran 2 commands, searched code` in Arabic, or nothing when the mod does not know one of its parts. */
export const summaryOf = (text: string): string | undefined => {
  const [, done = text, some, one] = /^(.*?)(?: \((\d+) failed\)|, (\d+) failed)$/.exec(text) ?? []
  const parts = done.split(', ').map(partOf)
  if (parts.includes(undefined)) return undefined
  const failed = Number(some ?? one ?? 0)

  return [...parts, ...(failed > 0 ? [counted(failures, failed)] : [])].join('، ')
}

/**
 * The line at the end of the conversation in the desktop app that says what Claude is doing. The app draws it whole: Claude's
 * own icon, the words, the time and the tokens. The mod gives it the words in Arabic and nothing else, since no mod can draw
 * that icon, and the time and the tokens come from the app (`42s · 3.8K tokens`).
 */
export const working = (on: On) => {
  on('ui.render', { component: 'Spinner', surface: 'desktop' }, async ($, e, next) => {
    const { word, message } = e.props
    const said = message === null ? undefined : inParts(message, spinnerText)
    const step = message === null ? stepOf(word) : undefined
    const summary = message === null && step === undefined ? summaryOf(word) : undefined
    const arabic = said ?? summary ?? (step && [step.ar, step.name].filter(Boolean).join(' '))
    note('Spinner', message ?? word, arabic)
    if (arabic === undefined) return next(e)
    // The app lays its line out from the left. The marks turn an Arabic text with names or numbers in it around.
    const text = fromRight(arabic)

    return next({ ...e, props: { ...e.props, ...(message === null ? { word: text } : { message: text }), suffix: '' } })
  })
}
