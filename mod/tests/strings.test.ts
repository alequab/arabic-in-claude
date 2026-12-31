import { describe, expect, test } from 'claude-code/testing'

import { appWords } from '../hooks/strings/app'
import { askingWords, briefWords } from '../hooks/strings/asking'
import { offers, panes } from '../hooks/strings/builtins'
import { commandPhrases, commands } from '../hooks/strings/commands'
import { config } from '../hooks/strings/config'
import { debugWords, places } from '../hooks/strings/debug'
import { errors } from '../hooks/strings/errors'
import { help } from '../hooks/strings/help'
import { output } from '../hooks/strings/output'
import { panel } from '../hooks/strings/panel'
import * as phrases from '../hooks/strings/phrases'
import { results, resultWords } from '../hooks/strings/results'
import { deeds, deedsOn, steps, times } from '../hooks/strings/steps'
import { tips } from '../hooks/strings/tips'
import { consent, counts, failures, tools } from '../hooks/strings/tools'
import type { Phrase, Plural } from '../hooks/strings/types'
import { anyVerbs, verbs } from '../hooks/strings/verbs'

const ARABIC = /\p{Script=Arabic}/u
const HOLE = /\{\w+\}/g

const lists: readonly Phrase[] = [
  ...phrases.hints,
  ...phrases.pills,
  ...phrases.notices,
  ...phrases.progress,
  ...phrases.spinner,
  ...phrases.tasks,
  ...errors,
  ...deeds,
  ...[commandPhrases, output, results, panes].flatMap(table => Object.values(table).flat()),
]

const plurals: readonly Plural[] = [
  phrases.waiting.agents,
  phrases.waiting.workflows,
  ...Object.values(counts),
  failures,
  times,
  ...Object.values(resultWords),
  ...lists.flatMap(phrase => Object.values(phrase.plural ?? {})),
]

const texts: readonly string[] = [
  ...lists.map(phrase => phrase.ar),
  ...plurals.flatMap(words => Object.values(words)),
  ...Object.values(commands).flatMap(({ description, hint = '' }) => [description, hint]),
  ...Object.values(config).flatMap(({ label, description = '' }) => [label, description]),
  ...Object.values(tools).flatMap(({ ask, row }) => [ask, row]),
  ...[...Object.values(verbs), ...anyVerbs].flatMap(({ now, done }) => [now, done]),
  ...[...consent, ...phrases.question].map(({ ar }) => ar),
  ...[tips, offers, phrases.modes, phrases.modeNames].flatMap(table => Object.values(table)),
  ...phrases.placeholders,
  ...[help.title, help.rest, help.keysTitle, ...help.intro, ...help.keys.map(({ what }) => what)],
  ...help.groups.map(({ title }) => title),
  ...[help.app.description, ...help.app.intro, help.tipsTitle, ...help.tips.map(({ what }) => what)],
  ...[panel.title, panel.opened, panel.mode, panel.type, panel.told, panel.copy, panel.notCopied, panel.page.about, panel.page.more, panel.page.cloud, ...Object.values(panel.sections), ...Object.values(panel.about)],
  ...appWords.flatMap(({ title, words }) => [title, ...words.flatMap(({ ar, what = '' }) => [ar, what])]),
  ...steps.map(({ ar }) => ar),
  ...Object.values(deedsOn),
  ...Object.values(places),
  ...Object.values(askingWords),
  ...Object.values(briefWords),
  ...Object.values(debugWords).flatMap(one => (typeof one === 'string' ? [one] : Object.values(one))),
  phrases.interrupted,
]

const arabic = texts.filter(text => ARABIC.test(text))

describe('strings', () => {
  test('no Arabic text has a bracket, « » or an invisible mark: the terminal shows them wrongly', async () => {
    const wrong = /[()[\]{}<>«»\u200b-\u200f\u2028-\u202e\u2060-\u2069\ufeff\u0640]/u

    expect(arabic.filter(text => wrong.test(text.replace(HOLE, '')))).toEqual([])
  })

  test('digits and punctuation are the ones this project uses', async () => {
    expect(arabic.filter(text => /[٠-٩۰-۹]/u.test(text))).toEqual([])
    expect(arabic.filter(text => /\p{Script=Arabic}\s?[,;?]/u.test(text))).toEqual([])
  })

  test('every hole of the Arabic is one of the English', async () => {
    const lost = lists.filter(({ en, ar }) => (ar.match(HOLE) ?? []).some(hole => !en.includes(hole)))

    expect(lost).toEqual([])
  })

  test('no part of the English that changes is lost in the Arabic', async () => {
    const lost = lists.filter(({ en, ar }) => (en.match(HOLE) ?? []).some(hole => !ar.includes(hole)))

    expect(lost.map(({ en }) => en)).toEqual([])
  })

  test('every number that is counted has its place, and all six forms', async () => {
    const names = lists.filter(({ ar, plural = {} }) => Object.keys(plural).some(name => !ar.includes(`{${name}}`)))

    expect(names).toEqual([])
    expect(plurals.filter(words => Object.values(words).filter(Boolean).length !== 6)).toEqual([])
  })

  test('a command description has a Latin word only at its end', async () => {
    const middle = /\p{Script=Latin}[^\u0600-\u06ff]*\s\p{Script=Arabic}/u

    expect(Object.entries(commands).filter(([, { description }]) => middle.test(description))).toEqual([])
  })

  test('every command of the help page has a description', async () => {
    const names = help.groups.flatMap(group => group.commands)

    expect(names.filter(name => commands[name] === undefined)).toEqual([askingWords.command, briefWords.command, debugWords.command])
    expect(new Set(names).size).toBe(names.length)
  })
})
