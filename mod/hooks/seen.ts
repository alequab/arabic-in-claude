import type { places } from './strings/debug'

/** Where a text came from: the name of the event or of the row, as the mod API has it. */
export type Place = keyof typeof places

/** A text that Claude Code handed to the mod. `ar` is absent when the mod has no Arabic for it. */
export type Seen = { place: Place; en: string; ar?: string }

const MOST = 500
const seen = new Map<string, Seen>()
let changes = 0

/** Without the colours of the terminal: a panel takes no control character. */
const plain = (text: string): string => text.replaceAll(/\u001b\[[\d;]*m/g, '').replaceAll(/[\u0000-\u001f\u007f]+/g, ' ').trim()

const NAMES = new Set(['Claude', 'Code', 'Anthropic', 'Opus', 'Sonnet', 'Haiku', 'Fable', 'GitHub'])

/** Whether a printed line says something, and is not a name, a path or a number alone, which stay as they are. */
const saysSomething = (text: string): boolean =>
  text.split(/\s+/).some(word => {
    const [, letters = ''] = /^["'(]*([A-Za-z][a-z'-]+)["').,:;!?…]*$/.exec(word) ?? []

    return letters !== '' && !NAMES.has(letters)
  })

/** Keeps a text for `/arabic-debug`, in memory only and until the session ends. The words of a person or of Claude never come here. */
export const note = (place: Place, en: string, ar: string | undefined): void => {
  const words = plain(en)
  // A step that Claude described in Arabic is in Arabic already.
  if (!/\p{L}/u.test(words) || /\p{Script=Arabic}/u.test(words)) return
  const key = `${place}\n${words}`
  const isNew = !seen.has(key)
  seen.delete(key)
  seen.set(key, { place, en: words, ...(ar !== undefined && { ar: plain(ar) }) })
  if (seen.size > MOST) seen.delete(seen.keys().next().value ?? '')
  if (isNew) changes += 1
}

/** Each line of a text and its Arabic, where the two have the same lines. */
export const noteLines = (place: Place, en: string, ar: string): void => {
  const [before, after] = [en.split('\n'), ar.split('\n')]
  if (before.length !== after.length) note(place, en, ar)
  else {
    before.forEach((line, i) => {
      const arabic = after[i] === line ? undefined : after[i]
      if (arabic !== undefined || saysSomething(plain(line))) note(place, line, arabic)
    })
  }
}

/** Every text so far, the newest first. */
export const seenTexts = (): Seen[] => [...seen.values()].reverse()

/** Goes up with each text that is new. */
export const seenChanges = (): number => changes
