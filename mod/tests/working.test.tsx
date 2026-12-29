import { describe, expect, mock, test } from 'claude-code/testing'
import type { On, RenderPropsOf } from 'claude-code'

const AT = { plugin: 'arabic-ui', requestId: 'one', surface: 'desktop', component: 'Spinner' } as const
const PROPS = { word: 'Working', message: null, suffix: '…', mode: 'tool-use' } as const

/** Stands for the desktop app: draws the line with the words that it is given. */
const desktop = (on: On) => {
  const seen: RenderPropsOf['Spinner'][] = []
  const clock = mock.clock(on, { now: 0 })
  on('session.surfaces', () => ({ value: ['desktop'] }))
  on('turn.start', ($, e) => ({ turnId: e.turnId }) as never)
  on('turn.complete', () => ({ text: '' }))
  on('ui.render', ($, e) => {
    if (e.component === 'Spinner') seen.push(e.props)
    const { Text } = $.ui.resolve(e)

    return <Text>engine</Text>
  })

  return { seen, clock }
}

describe('working', () => {
  test('during a turn the step and the time are Arabic, from the right', async ($, on) => {
    const { clock } = desktop(on)
    await $.turn.start({ text: 'x', turnId: 't' })
    const line = await $.ui.mount({ ...AT, props: { ...PROPS, word: 'Reading lessons.md' } })
    // Each second draws the line again.
    for (let n = 0; n < 142; n += 1) await clock.advance(1_000)
    const words = (await line.findAll({ type: 'Text' })).map(one => one.text)

    expect(words.join(' ')).toBe('قراءة lessons.md · 2 د 22 ث')
    // Each word has a place of its own, the first one at the right.
    expect(words.slice(0, 3)).toEqual(['قراءة', 'lessons.md', '·'])
  })

  test('after a while in which nobody looked, the line goes on with the right time', async ($, on) => {
    const { clock } = desktop(on)
    await $.turn.start({ text: 'x', turnId: 't' })
    const before = await $.ui.mount({ ...AT, props: PROPS })
    await before.unmount()
    for (let n = 0; n < 60; n += 1) await clock.advance(1_000)
    const line = await $.ui.mount({ ...AT, requestId: 'two', props: PROPS })
    const words = async () => (await line.findAll({ type: 'Text' })).map(one => one.text).join(' ')

    expect(await words()).toBe('العمل جارٍ · 1 د 0 ث')
    await clock.advance(1_000)
    expect(await words()).toBe('العمل جارٍ · 1 د 1 ث')
  })

  test('when the turn is over the app has its own line again', async ($, on) => {
    const { seen } = desktop(on)
    await $.turn.start({ text: 'x', turnId: 't' })
    await $.turn.complete({ answer: '', isAborted: false, turnId: 't', reason: 'answer', durationMs: 1_000 })
    await $.ui.mount({ ...AT, props: PROPS })

    expect(seen).toHaveLength(1)
  })

  test('while no step runs, the line says that Claude is thinking', async ($, on) => {
    desktop(on)
    await $.turn.start({ text: 'x', turnId: 't' })
    const line = await $.ui.mount({ ...AT, props: { ...PROPS, mode: 'thinking' } })

    expect((await line.findAll({ type: 'Text' })).map(one => one.text).join(' ')).toBe('التفكير · 0 ث')
  })

  test("Claude's own words about a command stay in the line", async ($, on) => {
    desktop(on)
    await $.turn.start({ text: 'x', turnId: 't' })
    const line = await $.ui.mount({ ...AT, props: { ...PROPS, word: 'Counting the steps' } })

    expect((await line.findAll({ type: 'Text' })).map(one => one.text).join(' ')).toBe('Counting the steps · 0 ث')
  })

  test('when the start of the turn is not known, the app keeps its line and gets the Arabic step', async ($, on) => {
    const { seen } = desktop(on)
    const words = {
      Working: 'العمل جارٍ',
      'Reading lessons.md': 'lessons.md قراءة',
      'Searching files docs/*.md': 'docs/*.md البحث عن ملفات',
      'Reading the first notes from the app': 'Reading the first notes from the app',
    }
    for (const word of Object.keys(words)) await $.ui.mount({ ...AT, requestId: word, props: { ...PROPS, word } })

    expect(seen.map(one => one.word)).toEqual(Object.values(words))
    expect(seen.map(one => one.suffix)).toEqual(['', '', '', '…'])
  })
})
