import { describe, expect, test } from 'claude-code/testing'
import type { On } from 'claude-code'

const AT = { plugin: 'arabic-ui', requestId: 'one' } as const
const SURFACES = ['terminal', 'desktop', 'vscode', 'mobile'] as const

/** Stands for Claude Code, and keeps each text that it is given to draw. */
const drawn = (on: On) => {
  const texts: string[] = []
  on('ui.render', ($, e) => {
    if ('text' in e.props && typeof e.props.text === 'string') texts.push(e.props.text)
    const { Text } = $.ui.resolve(e)

    return <Text>engine</Text>
  })

  return texts
}

describe('messages', () => {
  test("Claude's replies and the person's messages read from the right in Arabic, on every app", async ($, on) => {
    const texts = drawn(on)
    const text = 'Claude Code برنامج'
    for (const surface of SURFACES) {
      await $.ui.mount({ ...AT, surface, component: 'AssistantMessage', props: { text, isFirstOfReply: true } })
      const props = { text, origin: { kind: 'composer' }, isExpanded: true } as const
      await $.ui.mount({ ...AT, surface, component: 'UserMessage', props })
    }

    expect(texts).toHaveLength(8)
    for (const one of texts) {
      expect(one).toMatch(/^[\u061c\u200f]/)
      expect(one.replace(/[\u061c\u200e\u200f\u2066-\u2069]/g, '')).toBe(text)
    }
  })

  test('in the desktop app a notice about background work is one Arabic row, without the English label', async ($, on) => {
    const texts = drawn(on)
    const at = { ...AT, surface: 'desktop', component: 'UserMessage' } as const
    const text = 'Background command "Wait, then go on" completed (exit code 0)'
    // The app has no ctrl+o, and so says of each row that it is expanded.
    const props = { text, origin: { kind: 'task-notification' }, isExpanded: true } as const
    const row = await $.ui.mount({ ...at, props: props as never })
    await $.ui.mount({ ...at, requestId: 'two', props: { ...props, text: 'Something else' } as never })

    expect((await row.findAll({ type: 'Text' })).map(one => one.text)).toEqual(
      ['انتهى', 'الأمر', 'الخلفي', '"Wait, then go on"', '،', 'رمز', 'الخروج', '0'],
    )
    expect(texts).toEqual(['Something else'])
  })

  test('selected Arabic can be copied without the marks', async ($, on) => {
    const copied: string[] = []
    drawn(on)
    on('ui.copy', ($, e) => {
      copied.push(e.text)

      return { value: { isCopied: true } as never }
    })
    const menu = { ...AT, surface: 'desktop', component: 'ContextMenu' } as const
    const marked = await $.ui.mount({ ...menu, props: { selection: { text: '\u200f\u2067\u2066/add-dir\u2069 يضيف\u2069' } } })
    await marked.press({ key: 'copy' })
    const plain = await $.ui.mount({ ...menu, requestId: 'two', props: { selection: { text: 'npm install' } } })

    expect(copied).toEqual(['/add-dir يضيف'])
    expect(await plain.find({ type: 'Button' })).toBeUndefined()
  })

  test('a message in English is given on as it was', async ($, on) => {
    const texts = drawn(on)
    await $.ui.mount({ ...AT, surface: 'desktop', component: 'AssistantMessage', props: { text: 'Hello', isFirstOfReply: true } })

    expect(texts).toEqual(['Hello'])
  })

  test('a request that was stopped, and a workflow that failed, are told in Arabic', async ($, on) => {
    const texts = drawn(on)
    const at = { ...AT, surface: 'desktop', component: 'UserMessage' } as const
    const stopped = { text: '[Request interrupted by user for tool use]', origin: { kind: 'unclassified' }, isExpanded: true } as const
    const text = 'Background command "x" failed with exit code 2\n  at run (a.ts:1)'
    const failed = { text, origin: { kind: 'task-notification' }, isExpanded: true } as const
    await $.ui.mount({ ...at, props: stopped as never })
    const row = await $.ui.mount({ ...at, requestId: 'two', props: failed as never })
    const words = (await row.findAll({ type: 'Text' })).map(one => one.text)

    expect(texts).toEqual([expect.stringMatching(/^[^A-Za-z]+$/)])
    expect(words.slice(0, 4)).toEqual(['فشل', 'الأمر', 'الخلفي', '"x"'])
    // What is not Claude Code's own words stays as it is.
    expect(words.at(-1)).toBe('  at run (a.ts:1)')
  })

  test('an app says in Arabic that a command is not there', async ($, on) => {
    const texts = drawn(on)
    const text = "/theme isn't available in this environment."
    await $.ui.mount({ ...AT, surface: 'desktop', component: 'AssistantMessage', props: { text, isFirstOfReply: true } })

    expect(texts[0]).toMatch(/\p{Script=Arabic}/u)
    expect(texts[0]).toContain('/theme')
  })
})
