import { describe, expect, test } from 'claude-code/testing'
import type { On, RenderElement } from 'claude-code'

import { inArabic } from '../hooks/builtins'
import { finder } from '../hooks/phrase'
import { offers } from '../hooks/strings/builtins'

/** Stands for a mod that ships inside Claude Code: it opens a pane and says something about it. */
const diff = {
  name: 'cc-plugin-diff',
  tier: 'builtin' as const,
  register(on: On) {
    on('session.start', async ($, e, next) => {
      const started = await next(e)
      await $.ui.open({ id: 'diff', title: 'Diff' })
      $.ui.toast('Something of its own')

      return started
    })
  },
}

/** The same calls by a mod that the person installed. */
const theirs = {
  name: 'mine',
  tier: 'user' as const,
  register(on: On) {
    on('session.start', async ($, e, next) => {
      const started = await next(e)
      await $.ui.open({ id: 'diff', title: 'Diff' })

      return started
    })
  },
}

const heard = (on: On) => {
  const words: (string | undefined)[] = []
  on('session.start', ($, e) => ({ cwd: e.cwd }))
  on('ui.open', ($, e) => {
    words.push(e.title)

    return { value: { isPlaced: true } }
  })
  on('ui.toast', ($, e) => {
    words.push(e.text)

    return { value: undefined }
  })

  return words
}

describe('builtins', () => {
  test('a built-in pane gets an Arabic title, and a text with no Arabic stays', { plugins: [diff] }, async ($, on) => {
    const words = heard(on)
    await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })

    expect(words).toEqual(['الفروق', 'Something of its own'])
  })

  test("a person's own mod keeps its words", { plugins: [theirs] }, async ($, on) => {
    const words = heard(on)
    await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })

    expect(words).toEqual(['Diff'])
  })

  test('a known hint shows in Arabic in its place, each time it comes', async ($, on) => {
    const words = heard(on)
    const asked: string[] = []
    on('clock.after', ($, e) => {
      asked.push(`after ${e.ms}`)

      return { value: undefined }
    })
    const hint = { kind: 'hint', place: 'toast', id: 'stash-hint' } as const

    expect(await $.ui.offer(hint)).toEqual({ isShown: false })
    expect(await $.ui.offer(hint)).toEqual({ isShown: false })
    expect(words).toEqual([offers['stash-hint'], offers['stash-hint']])
    // Each answer is dropped a moment later. Kept, it would hide the hint for the rest of the session.
    expect(asked).toEqual(['after 1000', 'after 1000'])
  })

  test('a hint with no Arabic, and one that sells something, stay with Claude Code', async ($, on) => {
    const words = heard(on)
    on('ui.offer', () => ({ isShown: true }))

    expect(await $.ui.offer({ kind: 'hint', place: 'toast', id: 'new-hint' })).toEqual({ isShown: true })
    expect(await $.ui.offer({ kind: 'upsell', place: 'toast', id: 'stash-hint' })).toEqual({ isShown: true })
    expect(words).toEqual([])
  })

  test('a drawing keeps its files, code and buttons', async () => {
    const find = finder([
      { en: 'Uncommitted changes', ar: 'تغييرات' },
      { en: 'ask', ar: 'سؤال' },
    ])
    const press = { plugin: 'cc-plugin-diff', handle: 7 }
    const tree = {
      type: 'Box',
      props: { flexDirection: 'column' },
      children: [
        { type: 'Text', props: { color: 'error' }, children: ['Uncommitted changes', ' ', 'ask.ts'] },
        { type: 'Code', props: { source: 'ask', path: 'ask' } },
        { type: 'Button', props: { key: 'ask', label: 'ask', hotkey: 'a' }, press },
        { type: 'engine', ref: 1 },
      ],
    } as unknown as RenderElement

    expect(inArabic(tree, find, true)).toEqual({
      ...tree,
      children: [
        { type: 'Text', props: { color: 'error' }, children: ['تغييرات', ' ', 'ask.ts'] },
        { type: 'Code', props: { source: 'ask', path: 'ask' } },
        { type: 'Button', props: { key: 'ask', label: '| سؤال |', hotkey: 'a', plain: true }, press },
        { type: 'engine', ref: 1 },
      ],
    })
    expect(inArabic(tree, find, false)).toMatchObject({
      children: [{}, {}, { props: { key: 'ask', label: 'سؤال', hotkey: 'a' } }, {}],
    })
  })
})
