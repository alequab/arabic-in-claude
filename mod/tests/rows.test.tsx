import { describe, expect, test } from 'claude-code/testing'
import type { On, RenderPropsOf } from 'claude-code'

import { groupLine } from '../hooks/rows'

type Call = RenderPropsOf['ToolGroup']['calls'][number]

const AT = { plugin: 'arabic-ui', requestId: 'one', surface: 'terminal' } as const
const REFUSED = 'User rejected tool use'
const SILENT = { stdout: '', stderr: '', interrupted: false, isImage: false, noOutputExpected: false }

const call = (tool: string, input: unknown = {}): Call => ({
  tool,
  input,
  isRunning: false,
  isErrored: false,
  isInterrupted: false,
})

const engine = (on: On) =>
  on('ui.render', ($, e) => {
    const { Text } = $.ui.resolve(e)

    return <Text>engine</Text>
  })

describe('rows', () => {
  test('a run of calls is counted in Arabic, a file read twice once', async () => {
    const read = (file_path: string) => call('Read', { file_path })

    expect(groupLine([read('a'), read('b'), read('a'), call('Bash'), call('Bash')])).toBe('قراءة ملفين · تشغيل أمرين')
    expect(groupLine([call('mcp__x__y'), call('New')])).toBe('استعمال x · استعمال أداة أخرى واحدة')
    expect(groupLine([call('ToolSearch'), call('mcp__claude-in-chrome__computer'), call('mcp__claude-in-chrome__find'), call('Skill')])).toBe(
      'تحميل الأدوات · استعمال claude-in-chrome مرتين · استعمال مهارة واحدة',
    )
  })

  test('only a finished run of plain calls is drawn in Arabic', async ($, on) => {
    engine(on)
    const calls = [call('Read', { file_path: 'a' })]
    const props = { calls, isActive: false, isExpanded: false, isCallsOnly: true }
    const kept = [
      { ...props, isActive: true },
      { ...props, isExpanded: true },
      { ...props, isCallsOnly: false },
      { ...props, calls: [] },
      { ...props, calls: [{ ...call('Read'), isRunning: true }] },
    ]
    const text = async (requestId: string, given: RenderPropsOf['ToolGroup']) =>
      (await (await $.ui.mount({ ...AT, requestId, component: 'ToolGroup', props: given })).find({ type: 'Text' }))?.text

    expect(await text('done', props)).toBe('قراءة ملف واحد · للتوسيع: ctrl+o')
    for (const [i, given] of kept.entries()) expect(await text(`kept${i}`, given)).toBe('engine')
  })

  test('a one-line result is Arabic, and one that shows more is left alone', async ($, on) => {
    engine(on)
    const cases: [tool: string, output: unknown, isArabic: boolean][] = [
      ['Bash', SILENT, true],
      ['Bash', { ...SILENT, noOutputExpected: true }, true],
      ['Bash', REFUSED, true],
      ['WebSearch', { query: 'x', results: [], durationSeconds: 3.2, searchCount: 1 }, true],
      ['WebFetch', { bytes: 12_600, code: 200, codeText: 'OK', result: 'x' }, true],
      ['Bash', { ...SILENT, stdout: 'made a folder' }, false],
      ['Bash', { ...SILENT, backgroundTaskId: 'b1' }, false],
      ['Edit', REFUSED, false],
      ['Write', REFUSED, false],
      ['Read', { type: 'text' }, false],
      ['Bash', 'Error: Exit code 2', false],
    ]
    for (const [i, [tool, output, isArabic]] of cases.entries()) {
      const props = { tool, output, tool_use_id: 't', isErrored: output === REFUSED, isExpanded: false }
      const row = await $.ui.mount({ ...AT, requestId: `r${i}`, component: 'ToolResult', props })
      const texts = (await row.findAll({ type: 'Text' })).map(one => one.text)

      expect(texts.at(-1) === 'engine').toBe(!isArabic)
      if (isArabic) expect(texts.at(-1)).toMatch(/^\p{Script=Arabic}/u)
    }
  })

  test('in the desktop app an Arabic row stands in place of the English one, and a press opens and closes it', async ($, on) => {
    const seen: boolean[] = []
    on('ui.render', ($, e) => {
      if (e.component === 'ToolGroup') seen.push(e.props.isExpanded)
      const { Text } = $.ui.resolve(e)

      return <Text>engine</Text>
    })
    const calls = [call('Read', { file_path: 'a' }), { ...call('Bash'), isErrored: true }]
    const row = await $.ui.mount({ ...AT, surface: 'desktop', component: 'ToolGroup', props: { calls, isActive: true, isExpanded: false } })
    const words = async () => (await row.findAll({ type: 'Text' })).map(one => one.text).join(' ')

    expect(await words()).toBe('قراءة ملف واحد · تشغيل أمر واحد · فشلت خطوة واحدة ‹')
    await row.press({ key: 'row' })
    // Open, the app draws every step below it.
    expect(await words()).toBe('قراءة ملف واحد · تشغيل أمر واحد · فشلت خطوة واحدة ⌄ engine')
    expect(seen).toEqual([true])
    await row.press({ key: 'row' })
    expect(await words()).not.toContain('engine')
  })

  test('in another app the Arabic stands beside the row', async ($, on) => {
    engine(on)
    const at = { ...AT, surface: 'vscode' } as const
    const group = await $.ui.mount({ ...at, component: 'ToolGroup', props: { calls: [call('Bash')], isActive: false, isExpanded: false } })
    const row = await $.ui.mount({ ...at, requestId: 'three', component: 'ToolUse', props: { ...call('Bash'), tool_use_id: 'three' } })

    expect((await group.findAll({ type: 'Text' })).map(one => one.text).join(' ')).toBe('engine تشغيل أمر واحد')
    expect((await row.findAll({ type: 'Text' }))[1]?.text).toMatch(/\p{Script=Arabic}/u)
  })

  test('a name in the middle of the Arabic does not swap the words around it in an app', async ($, on) => {
    engine(on)
    const calls = [call('Bash'), call('mcp__x__y'), call('mcp__x__z')]
    const props = { calls, isActive: false, isExpanded: false }
    const line = await $.ui.mount({ ...AT, surface: 'desktop', component: 'ToolGroup', props })
    const words = (await line.findAll({ type: 'Text' })).map(one => one.text)

    // The app lays a text out from the left, so each word stands alone, the first one at the right.
    expect(words).toEqual(['تشغيل', 'أمر', 'واحد', '·', 'استعمال', 'x', 'مرتين', '‹'])
    expect((await line.findAll({ type: 'Box' })).some(box => box.props.flexDirection === 'row-reverse')).toBe(true)
  })
})
