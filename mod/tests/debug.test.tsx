import { describe, expect, mock, test } from 'claude-code/testing'
import type { On } from 'claude-code'

import { checkText, report, withMarksShown } from '../hooks/debug'
import { withoutMarks } from '../hooks/direction'

const RUN = { origin: { kind: 'composer' }, presentation: { isFullscreen: false, columns: 100 }, command: 'arabic-debug' } as const
const AT = { plugin: 'arabic-ui', surface: 'desktop' } as const
const PANE = { ...AT, requestId: 'arabic-debug', component: 'Pane' } as const
const PROPS = { title: 'x', isFocused: false, bodyColumns: 50, placement: 'dock', scroll: { offset: 0, bodyRows: 40 }, view: {} } as const

/** Stands for Claude Code with a surface that has room for a panel, or none. */
const app = (on: On, { isPlaced = true, isCopied = true } = {}) => {
  const seen = { opened: [] as string[], copied: [] as string[], toasts: [] as string[] }
  mock.clock(on, { now: 0 })
  on('session.version', () => ({ value: { version: '9.9.9' } }) as never)
  on('session.surfaces', () => ({ value: isPlaced ? ['desktop'] : [] }))
  on('ui.open', ($, e) => {
    seen.opened.push(e.id)

    return { value: (isPlaced ? { isPlaced } : { isPlaced, reason: 'no-surface' }) as never }
  })
  on('ui.copy', ($, e) => {
    seen.copied.push(e.text)

    return { value: (isCopied ? { isCopied } : { isCopied, reason: 'refused' }) as never }
  })
  on('ui.toast', ($, e) => {
    seen.toasts.push(e.text)

    return { value: undefined as never }
  })
  on('ui.render', ($, e) => {
    const { Text } = $.ui.resolve(e)

    return <Text>engine</Text>
  })

  return seen
}

describe('debug', () => {
  test('one text is found with its Arabic and its place', async () => {
    const check = (text: string) => withoutMarks(checkText(text))

    expect(check('Ran 2 commands, searched code')).toContain('**الترجمة:** تشغيل أمرين، البحث في الشيفرة')
    expect(check('Ran 2 commands, searched code')).toContain('سطر العمل `Spinner`')
    expect(check('/clear')).toContain('قائمة الأوامر')
    // A button of the app or the site, which no mod can change.
    expect(check('setup script')).toContain('البرنامج النصي للإعداد')
    expect(check('Something that nobody translated')).toContain('لا ترجمة لهذا النص')
  })

  test('a text with Arabic in it is shown as it appears, and with its marks in sight', async () => {
    const text = checkText('افتح README.md الآن')

    expect(withoutMarks(text)).toContain('افتح README.md الآن')
    expect(text).toMatch(/<RLI>.*<LRI>README\.md<PDI>/)
    // Marks once, and not again around marks.
    expect(text).not.toMatch(/\u2067[\u061c\u200f]*\u2067/)
    expect(withMarksShown('نص')).toBe('نص')
  })

  test('the panel lists what stays in English, and everything when asked', async ($, on) => {
    const seen = app(on)
    await $.ui.mount({ ...AT, requestId: 'one', component: 'ToolUse', props: { tool: 'Bash', input: {}, tool_use_id: 'a' } as never })
    await $.ui.mount({ ...AT, requestId: 'two', component: 'ToolUse', props: { tool: 'BrandNewTool', input: {}, tool_use_id: 'b' } as never })
    const opened = await $.command.run({ ...RUN, args: '' })
    const pane = await $.ui.mount({ ...PANE, props: PROPS })
    const words = async () => (await pane.findAll({ type: 'Text' })).map(one => one.text)

    expect(seen.opened).toEqual(['arabic-debug'])
    expect(opened.isTextDisplayOnly).toBe(true)
    expect(await words()).toContain('BrandNewTool')
    expect(await words()).not.toContain('Bash')
    await pane.press({ key: 'filter:all' })
    expect(await words()).toContain('Bash')
    // The Arabic stands word by word, as in the rows of the app.
    expect((await words()).join(' ')).toContain('Bash تشغيل أمر')
  })

  test('the colours of a printed text do not reach the panel', async ($, on) => {
    app(on)
    const text = '\u001b[1mEstimated usage by category\u001b[22m\n\u001b[38;5;246m⛁ Brand new part: 2k\u001b[39m\n⛶ ⛶ Opus 5.6\nC:/some/path 12'
    await $.ui.mount({ ...AT, requestId: 'two', component: 'CommandOutput', props: { command: 'context', args: '', text } as never })
    const pane = await $.ui.mount({ ...PANE, props: PROPS })
    const words = (await pane.findAll({ type: 'Text' })).map(one => one.text)

    expect(words).toContain('⛁ Brand new part: 2k')
    // A name, a path and a number are no words to translate.
    expect(words.join(' ')).not.toMatch(/Opus|some\/path/)
  })

  test('the report can be copied, and a failure is told', async ($, on) => {
    const seen = app(on, { isCopied: false })
    await $.ui.mount({ ...AT, requestId: 'two', component: 'ToolUse', props: { tool: 'BrandNewTool', input: {}, tool_use_id: 'b' } as never })
    const pane = await $.ui.mount({ ...PANE, props: PROPS })
    await pane.press({ key: 'copy' })

    expect(seen.copied[0]).toMatch(/^arabic-ui \d+\.\d+\.\d+, Claude Code 9\.9\.9, desktop\n/)
    expect(seen.copied[0]).toContain('- ToolUse: BrandNewTool')
    expect(seen.toasts).toEqual(['لم يُنسخ التقرير.'])
  })

  test('where no panel can open, and on claude.ai or a phone, the report is printed', async ($, on) => {
    const seen = app(on)
    await $.ui.mount({ ...AT, requestId: 'two', component: 'ToolUse', props: { tool: 'BrandNewTool', input: {}, tool_use_id: 'b' } as never })
    const { text = '', isTextDisplayOnly } = await $.command.run({ ...RUN, origin: { kind: 'bridge' }, args: '' })

    expect(seen.opened).toEqual([])
    expect(text).toContain('- ToolUse: BrandNewTool')
    expect(isTextDisplayOnly).toBe(true)
  })

  test('the report has what is missing first', async () => {
    const text = report([{ place: 'Spinner', en: 'Ran a command', ar: 'تشغيل أمر واحد' }, { place: 'Spinner', en: 'Danced' }], 'about')

    expect(text).toBe('about\n\nStill in English (1):\n- Spinner: Danced\n\nIn Arabic (1):\n- Spinner: Ran a command => تشغيل أمر واحد')
  })
})
