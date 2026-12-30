import type { On, Origin, UiTipCandidate } from 'claude-code'

import { finder, own } from './phrase'
import { note } from './seen'
import { commandPhrases, commands } from './strings/commands'
import { config } from './strings/config'
import { tips } from './strings/tips'

const SHOWN_TIPS = 'shownTips'

const namesIn = (stored: unknown): string[] =>
  Array.isArray(stored) ? stored.filter(name => typeof name === 'string') : []

/** Claude Code's own, or one of the mods that ship inside it. */
const isBuiltIn = ({ tier }: Origin) => tier === 'core' || tier === 'builtin'

/** An organization's tips and a marketplace's are theirs to word, so they stay as they are. */
const isTheirs = (tip: UiTipCandidate) => tip.source === 'organization' || tip.source === 'marketplace'

/** A tip's Arabic. An id can end in a name that changes, such as the model in `prompt-audit:Opus 5.6`. */
const tipText = (id: string): string | undefined => {
  const [kind = '', name = ''] = id.split(/:(.*)/s)

  return own(tips, id) ?? (name === '' ? undefined : own(tips, kind)?.replace('{name}', () => name))
}

type Said = { english: string; arabic: string }

/** The list of skills that Claude reads, with the English back in every row that the menu shows in Arabic. */
export const inEnglish = (list: string, said: ReadonlyMap<string, Said>): string =>
  list
    .split('\n')
    .map(row => {
      // A skill can go by two names, as in `- ship-local (ship): ...`.
      const [start = '', name = '', other = ''] = /^- ([^:\s]+(?::[^:\s]+)*)(?: \(([^)]*)\))?: /.exec(row) ?? []
      const words = said.get(name) ?? said.get(other)
      if (words === undefined) return row
      const { english, arabic } = words
      const rest = row.slice(start.length)
      if (rest.startsWith(arabic)) return start + english + rest.slice(arabic.length)
      // A long list is cut to size, and then a row can hold only the start of the Arabic.
      const cut = rest.replace(/(?:…|\.{3})$/, '')

      return cut !== '' && arabic.startsWith(cut) ? `${start}${english.slice(0, rest.length)}…` : row
    })
    .join('\n')

/** The slash menu, `/config` and the tips. */
export const menus = (on: On) => {
  const said = new Map<string, Said>()

  on('command.describe', ($, e, next) => {
    const words = isBuiltIn(e.provider) ? own(commands, e.command) : undefined
    if (words === undefined) {
      if (isBuiltIn(e.provider)) note('command.describe', `/${e.command} ${e.description}`, undefined)

      return next(e)
    }
    const stateful = finder(own(commandPhrases, e.command) ?? [])
    const arabic = stateful(e.description) ?? words.description
    said.set(e.command, { english: e.description, arabic })
    note('command.describe', `/${e.command} ${e.description}`, arabic)

    return next({ ...e, description: arabic, argumentHint: words.hint ?? e.argumentHint })
  })

  // Claude Code takes the skills that it tells Claude about from the same descriptions. Claude must read the English,
  // because the description is what it chooses a skill by.
  on('prompt.attachment', { type: 'skill_listing' }, ($, e, next) => next({ ...e, text: inEnglish(e.text, said) }))

  on('config.describe', ($, e, next) => {
    const arabic = isBuiltIn(e.provider) ? own(config, e.key) : undefined
    if (isBuiltIn(e.provider)) note('config.describe', `${e.key}: ${e.label}`, arabic?.label)

    return next(arabic === undefined ? e : { ...e, ...arabic })
  })

  // Claude Code keeps no history of a tip that a mod words, so without this list the same one would come back.
  on('ui.tip', async ($, e, next) => {
    const shown = namesIn(await $.store.get(SHOWN_TIPS))
    const arabic = e.candidates.filter(tip => isTheirs(tip) || tipText(tip.id) !== undefined)
    const rested = arabic.filter(tip => !shown.includes(tip.id))
    const candidates = [rested, arabic, e.candidates].find(list => list.length > 0) ?? []
    const picked = await next({ ...e, candidates })
    const isOwn = candidates.some(tip => tip.id === picked.id && isTheirs(tip))
    const text = picked.id === null || isOwn ? undefined : tipText(picked.id)
    if (picked.id !== null && !isOwn) note('ui.tip', picked.id, text)
    if (picked.id === null || text === undefined) return picked
    await $.store.set(SHOWN_TIPS, rested.length > 0 ? [...shown, picked.id] : [picked.id])

    return { id: `ar-${picked.id.replace(/[^\w.-]/g, '-')}`.slice(0, 64), text, label: 'نصيحة' }
  })
}
