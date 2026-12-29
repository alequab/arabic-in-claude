// Lists the collected English texts that have no Arabic in mod\hooks\strings\, with a count for each kind, and the ones
// that a new version of Claude Code has reworded since their Arabic was written.
//
//   node missing.mjs [--only commands|config|tips|render|reworded] [--version 2.1.353] [--counts]
//   node missing.mjs --accept      after the Arabic was checked against the new wording
//
// Exit code 1 when something is missing or reworded.

import { createHash } from 'node:crypto'
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { registerHooks } from 'node:module'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { join } from 'node:path'
import { parseArgs } from 'node:util'

const root = fileURLToPath(new URL('..', import.meta.url))
const strings = join(root, 'mod', 'hooks', 'strings')
const { values: options } = parseArgs({
  options: {
    only: { type: 'string' },
    version: { type: 'string' },
    counts: { type: 'boolean' },
    accept: { type: 'boolean' },
  },
})

// The mod's files import each other without `.ts`, which Node does not look for by itself.
registerHooks({
  resolve: (name, context, next) => next(/^\.{1,2}\/[^.]*$/.test(name) ? `${name}.ts` : name, context),
})

const read = kind => {
  const rows = JSON.parse(readFileSync(join(root, '.tmp', 'collected', `${kind}.json`), 'utf8'))
  const isWanted = row => options.version === undefined || row.versions.includes(options.version)

  return Array.isArray(rows)
    ? rows.filter(isWanted)
    : Object.fromEntries(Object.entries(rows).map(([name, list]) => [name, list.filter(isWanted)]))
}

/** Every exported table by its name, and every `{ en, ar }` phrase wherever it stands. */
const tables = {}
const phrases = []
const walk = value => {
  if (typeof value !== 'object' || value === null) return
  if (typeof value.en === 'string' && typeof value.ar === 'string') phrases.push(value.en)
  else Object.values(value).forEach(walk)
}
for (const file of readdirSync(strings).filter(name => name.endsWith('.ts') && name !== 'types.ts')) {
  const exported = await import(pathToFileURL(join(strings, file)))
  Object.assign(tables, exported)
  walk({ ...exported })
}
const has = (table, key) => Object.hasOwn(tables[table] ?? {}, key)

/** `{name}` stands for any text, `{n}` and `{n2}` for a whole number. */
const patterns = phrases.map(phrase => {
  const parts = phrase.split(/\{(\w+)\}/)
  const source = parts.map((part, i) =>
    i % 2 === 0 ? part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') : /^n\d*$/.test(part) ? '\\d[\\d,]*' : '[^\\n]+?',
  )

  return new RegExp(`^${source.join('')}$`, 'u')
})
const isKnown = text => patterns.some(pattern => pattern.test(text))

const COLOUR = /\u001b\[[\d;]*m/g

/** The parts of a printed text that have no Arabic: the whole, else each line, each run of one colour, each part. */
const unknownParts = text => {
  if (isKnown(text.trim())) return []
  const known = part => isKnown(part.trim()) || !/\p{L}{2}/u.test(part)

  return text
    .split('\n')
    .flatMap(line => (known(line.replace(COLOUR, '')) ? [] : line.split(COLOUR)))
    .flatMap(run => (known(run) ? [] : run.split(' · ')))
    .filter(part => !known(part))
    .map(part => part.trim())
}

/** What each component shows, as [kind, texts]. A component that is not here shows no text of Claude Code's own. */
const shown = {
  Spinner: ({ word, message }) => [has('verbs', word) ? '' : word, message ?? ''],
  TurnDuration: ({ word }) => [has('verbs', word) ? '' : word],
  InfoNotice: ({ text }) => [text],
  PromptHint: ({ hint }) => [hint],
  SessionMode: ({ modes }) => modes,
  ToolProgress: ({ hint }) => [hint ?? ''],
  CommandOutput: ({ text }) => [text],
  AssistantMessage: ({ text }) => (text.startsWith('API Error') ? [text] : []),
  Ask: ({ tool }) => [has('tools', tool) ? '' : `tool ${tool}`],
}

const missing = {
  commands: () =>
    read('commands').flatMap(({ name, description, argumentHint }) => {
      if (!has('commands', name)) return [`/${name}: ${description}`]

      return argumentHint && !tables.commands[name].hint ? [`/${name}, hint: ${argumentHint}`] : []
    }),
  config: () =>
    read('config').flatMap(({ key, label, description }) => {
      if (!has('config', key)) return [`${key}: ${label}`]

      return description && !tables.config[key].description ? [`${key}, description: ${description}`] : []
    }),
  tips: () =>
    read('tips')
      .filter(({ id }) => !has('tips', id) && !has('tips', id.split(':')[0]))
      .map(({ id, text }) => `${id}: ${text ?? '(never drawn)'}`),
  render: () =>
    Object.entries(read('render')).flatMap(([component, rows]) =>
      rows.flatMap(({ props }) => (shown[component]?.(props) ?? []).flatMap(unknownParts)).map(text => `${component}: ${text}`),
    ),
}

// Commands, settings and tips are found by their name, so new wording would keep the old Arabic without a word. Only a
// fingerprint of each English text is kept, not the text.
const known = join(root, 'code', 'english.json')
const fingerprint = text => createHash('sha256').update(text).digest('hex').slice(0, 12)
const wordings = () => {
  const found = {}
  const note = (kind, key, text) => {
    if (typeof text === 'string') ((found[kind] ??= {})[key] ??= new Set()).add(fingerprint(text))
  }
  for (const { name, description } of read('commands')) {
    // A description with the current state in it is found by its words, and shows in English when they change.
    if (has('commands', name) && !has('commandPhrases', name)) note('commands', name, description)
  }
  for (const { key, label, description = '' } of read('config')) if (has('config', key)) note('config', key, `${label}|${description}`)
  for (const { id, text } of read('tips')) if (has('tips', id)) note('tips', id, text)

  return found
}

if (options.accept) {
  const sorted = object => Object.fromEntries(Object.entries(object).sort(([a], [b]) => (a < b ? -1 : 1)))
  const rows = Object.entries(wordings()).map(([kind, texts]) => [
    kind,
    sorted(Object.fromEntries(Object.entries(texts).map(([key, prints]) => [key, [...prints].sort().join(' ')]))),
  ])
  writeFileSync(known, `${JSON.stringify(Object.fromEntries(rows), null, 1)}\n`)
  console.log(`Noted the wording of ${rows.map(([kind, texts]) => `${Object.keys(texts).length} ${kind}`).join(', ')}.`)
  process.exit()
}

missing.reworded = () => {
  const before = existsSync(known) ? JSON.parse(readFileSync(known, 'utf8')) : {}

  return Object.entries(wordings()).flatMap(([kind, texts]) =>
    Object.entries(texts)
      .filter(([key, prints]) => [...prints].some(print => !(before[kind]?.[key] ?? '').includes(print)))
      .map(([key]) => `${kind} ${key}: the English is new or has changed since its Arabic was checked`),
  )
}

let total = 0
for (const [kind, find] of Object.entries(missing)) {
  if (options.only !== undefined && options.only !== kind) continue
  const texts = [...new Set(find())].sort()
  total += texts.length
  console.log(`${kind}: ${texts.length} ${kind === 'reworded' ? 'to check again' : 'without Arabic'}`)
  if (!options.counts) texts.forEach(text => console.log(`  ${text}`))
}
process.exitCode = total > 0 ? 1 : 0
