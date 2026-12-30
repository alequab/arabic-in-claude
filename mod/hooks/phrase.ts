import type { Phrase, Plural } from './strings/types'

/** What a table holds under a name, and nothing for a name such as `constructor` that every object has. */
export const own = <T,>(table: Readonly<Record<string, T>>, name: string): T | undefined =>
  Object.hasOwn(table, name) ? table[name] : undefined

/** Which of the six Arabic plural forms a whole number takes. */
export const pluralForm = (n: number): keyof Plural => {
  if (n === 0) return 'zero'
  if (n === 1) return 'one'
  if (n === 2) return 'two'
  const rest = n % 100
  if (rest >= 3 && rest <= 10) return 'few'
  if (rest >= 11) return 'many'
  return 'other'
}

/** The words for a number of things, the number written where the form has `{n}`. */
export const counted = (words: Plural, n: number): string =>
  words[pluralForm(n)].replace('{n}', String(n))

const HOLE = /\{(\w+)\}/g

type Reader = {
  pattern: RegExp
  names: readonly string[]
  phrase: Phrase
  /** How much of the text is fixed. The phrase with the most fixed text is tried first. */
  weight: number
}

const escaped = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

const isNumber = (name: string) => /^n\d*$/.test(name)

const readerOf = (phrase: Phrase): Reader => {
  const names: string[] = []
  // In `Retrying in 5s · attempt 2/10` each part is read by itself, so the time must not take in the next part.
  const anything = phrase.en.includes(' · ') ? '([^\\n]+?)' : '((?:(?! · )[^\\n])+?)'
  let source = ''
  let end = 0
  for (const hole of phrase.en.matchAll(HOLE)) {
    const name = hole[1] ?? ''
    source += escaped(phrase.en.slice(end, hole.index))
    source += isNumber(name) ? '(\\d[\\d,]*)' : anything
    names.push(name)
    end = hole.index + hole[0].length
  }
  source += escaped(phrase.en.slice(end))

  return {
    pattern: new RegExp(`^${source}$`, 'u'),
    names,
    phrase,
    weight: phrase.en.replace(HOLE, '').length,
  }
}

/**
 * What the phrases match, in one expression. A hook that asks for it hears only the texts it knows: a row that a mod is
 * handed counts as changed, even when it is given back as it was, and VS Code puts the mod's name on such a row.
 */
export const anyOf = (phrases: readonly Phrase[]): RegExp =>
  new RegExp(`^\\s*(?:${phrases.map(phrase => readerOf(phrase).pattern.source.slice(1, -1)).join('|')})\\s*$`, 'u')

const written = (reader: Reader, found: RegExpExecArray): string => {
  const values = new Map(reader.names.map((name, i) => [name, found[i + 1] ?? '']))

  return reader.phrase.ar.replace(HOLE, (hole, name: string) => {
    const value = values.get(name)
    if (value === undefined) return hole
    const words = reader.phrase.plural?.[name]
    if (words === undefined) return value
    const form = words[pluralForm(Number(value.replaceAll(',', '')))]

    return form.replace(`{${name}}`, value).replace('{n}', value)
  })
}

/** Finds the Arabic of a whole text, or nothing. */
export type Find = (text: string) => string | undefined

/** A `Find` over a list of phrases. */
export const finder = (phrases: readonly Phrase[]): Find => {
  const whole = new Map<string, string>()
  const readers: Reader[] = []
  for (const phrase of phrases) {
    if (phrase.en.search(HOLE) === -1) whole.set(phrase.en, phrase.ar)
    else readers.push(readerOf(phrase))
  }
  readers.sort((a, b) => b.weight - a.weight)

  return text => {
    const known = whole.get(text)
    if (known !== undefined) return known
    for (const reader of readers) {
      const found = reader.pattern.exec(text)
      if (found !== null) return written(reader, found)
    }

    return undefined
  }
}

/** The whole text in Arabic, with the spaces around it as they were. */
const inWhole = (text: string, find: Find): string | undefined => {
  const words = text.trim()
  const arabic = words === '' ? undefined : find(words)

  return arabic === undefined ? undefined : text.replace(words, () => arabic)
}

/**
 * The text with each part that has Arabic put into Arabic, and the rest as it was.
 * Nothing when no part has any.
 */
const byParts = (text: string, separator: string, find: Find): string | undefined => {
  let isChanged = false
  const parts = text.split(separator).map(part => {
    const arabic = inWhole(part, find)
    isChanged ||= arabic !== undefined

    return arabic ?? part
  })

  return isChanged ? parts.join(separator) : undefined
}

/** A line of parts such as `? for shortcuts · esc to interrupt`: the whole line first, then each part. */
export const inParts = (text: string, find: Find): string | undefined =>
  inWhole(text, find) ?? byParts(text, ' · ', find)

const COLOUR = /(\u001b\[[\d;]*m)/

/** A line whose words stand between colour codes: each run of words by itself, the colours as they were. */
const inColours = (line: string, find: Find): string | undefined => {
  if (!COLOUR.test(line)) return inParts(line, find)
  let isChanged = false
  const runs = line.split(COLOUR).map(run => {
    const arabic = COLOUR.test(run) ? undefined : inParts(run, find)
    isChanged ||= arabic !== undefined

    return arabic ?? run
  })

  return isChanged ? runs.join('') : undefined
}

/** A printed text of several lines: the whole text first, then line by line, then the parts of a line. */
export const inLines = (text: string, find: Find): string | undefined =>
  inWhole(text, find) ?? byParts(text, '\n', line => inColours(line, find))
