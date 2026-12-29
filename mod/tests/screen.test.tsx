import { describe, expect, mock, test } from 'claude-code/testing'
import type { On, RenderPropsOf } from 'claude-code'

import { timeSpan } from '../hooks/time'
import { help } from '../hooks/strings/help'

const ARABIC = /\p{Script=Arabic}/u
const PLUGIN = { plugin: 'arabic-ui', requestId: 'one' } as const

type Around = { verbs?: string[]; mode?: string; agents?: { status: string }[] }

/** Stands for Claude Code: draws nothing, answers what the mod asks, and keeps the props that the mod handed down. */
const drawn = <C extends keyof RenderPropsOf>(on: On, component: C, { verbs, mode = 'auto', agents = [] }: Around = {}) => {
  const seen: RenderPropsOf[C][] = []
  mock.clock(on, { now: Date.UTC(2026, 0, 1, 12) })
  on('settings.read', () => ({ value: verbs === undefined ? {} : { spinnerVerbs: { mode: 'replace', verbs } } }))
  on('state.get', () => ({ value: { value: mode, version: 1 } }))
  on('agent.list', () => ({ value: agents as never }))
  on('ui.render', ($, e) => {
    if (e.component === component) seen.push(e.props as RenderPropsOf[C])
    const { Text } = $.ui.resolve(e)

    return <Text>engine</Text>
  })

  return seen
}

describe('screen', () => {
  test('the working line speaks Arabic, and keeps the same word', async ($, on) => {
    const seen = drawn(on, 'Spinner')
    const props = { word: 'Flibbertigibbeting', message: null, suffix: '…', mode: 'thinking' } as const
    const words: (string | undefined)[] = []
    for (const requestId of ['one', 'two']) {
      const line = await $.ui.mount({ ...PLUGIN, requestId, surface: 'terminal', component: 'Spinner', props })
      words.push((await line.find({ type: 'Text' }))?.text)
      expect(await line.find({ type: 'Text', text: 'engine' })).toBeDefined()
    }
    await $.ui.mount({ ...PLUGIN, surface: 'vscode', component: 'Spinner', props })

    expect(words[0]).toMatch(/^\p{Script=Arabic}.*…$/u)
    expect(words[1]).toBe(words[0])
    // In the terminal the moving highlight has no Arabic to cut apart. Elsewhere the word goes in its place.
    expect(seen[0]).toMatchObject({ word: '\u200f', suffix: '' })
    expect(seen[2]).toMatchObject({ word: words[0]?.slice(0, -1), suffix: '…' })
  })

  test('a message in place of the word is Arabic when it is known', async ($, on) => {
    drawn(on, 'Spinner')
    const at = { ...PLUGIN, surface: 'terminal', component: 'Spinner' } as const
    const props = { word: 'Baking', suffix: '…', mode: 'requesting' } as const
    const known = await $.ui.mount({ ...at, props: { ...props, message: 'Compacting conversation' } })
    const unknown = await $.ui.mount({ ...at, requestId: 'two', props: { ...props, message: 'Deploying x' } })

    expect((await known.find({ type: 'Text' }))?.text).toMatch(/^\p{Script=Arabic}.*…$/u)
    expect((await unknown.find({ type: 'Text' }))?.text).toBe('engine')
  })

  test('a word that the person set stays as it is', async ($, on) => {
    const seen = drawn(on, 'Spinner', { verbs: ['Baking'] })
    const props = { message: null, suffix: '…', mode: 'thinking' } as const
    await $.ui.mount({ ...PLUGIN, surface: 'terminal', component: 'Spinner', props: { ...props, word: 'Baking' } })
    await $.ui.mount({ ...PLUGIN, surface: 'vscode', component: 'Spinner', props: { ...props, word: 'أفكر' } })

    expect(seen.map(one => one.word)).toEqual(['Baking', 'أفكر'])
  })

  test('the line that closes a turn is Arabic, and the full view keeps its own', async ($, on) => {
    drawn(on, 'TurnDuration')
    const at = { ...PLUGIN, surface: 'terminal', component: 'TurnDuration' } as const
    const line = await $.ui.mount({ ...at, props: { word: 'Baked', durationMs: 64_000 } })
    const full = await $.ui.mount({ ...at, requestId: 'two', props: { word: 'Baked', durationMs: 64_000, isExpanded: true } })

    expect((await line.find({ type: 'Text' }))?.text).toMatch(/^✻ \p{Script=Arabic}.* في 1 د 4 ث$/u)
    expect((await full.find({ type: 'Text' }))?.text).toBe('engine')
  })

  test('the closing line says when the turn ended, and leaves a wait for agents to Claude Code', async ($, on) => {
    on('turn.complete', () => ({ text: '' }))
    drawn(on, 'TurnDuration')
    const end = { answer: '', isAborted: false, turnId: 't', reason: 'answer' } as const
    await $.turn.complete({ ...end, durationMs: 3_000 })
    const at = { ...PLUGIN, surface: 'terminal', component: 'TurnDuration' } as const
    const line = await $.ui.mount({ ...at, props: { word: 'Baked', durationMs: 3_000 } })

    expect((await line.find({ type: 'Text' }))?.text).toMatch(/ في 3 ث · الساعة \d+:\d\d [صم]$/u)
  })

  test('with agents still running the closing line stays as it is', async ($, on) => {
    on('turn.complete', () => ({ text: '' }))
    drawn(on, 'TurnDuration', { agents: [{ status: 'running' }] })
    await $.turn.complete({ answer: '', isAborted: false, turnId: 't', reason: 'answer', durationMs: 3_000 })
    const line = await $.ui.mount({
      ...PLUGIN,
      surface: 'terminal',
      component: 'TurnDuration',
      props: { word: 'Baked', durationMs: 3_000 },
    })

    expect((await line.find({ type: 'Text' }))?.text).toBe('engine')
  })

  test('the hint line names the mode, and a live counter keeps its line', async ($, on) => {
    const seen = drawn(on, 'PromptHint', { mode: 'plan' })
    const at = { ...PLUGIN, surface: 'terminal', component: 'PromptHint' } as const
    const props = { isDraft: false, isWorking: false }
    await $.ui.mount({ ...at, props: { ...props, hint: '(shift+tab to cycle) · ← for agents' } })
    await $.ui.mount({ ...at, requestId: 'two', props: { ...props, hint: '1 shell · ← for agents · ↓ to manage' } })
    await $.ui.mount({ ...at, requestId: 'three', props: { ...props, hint: 'something new' } })

    expect(seen[0]?.hint).toMatch(/^وضع الخطة · .*shift\+tab · .*←$/u)
    expect(seen[1]?.hint).toBe('1 shell · ← for agents · ↓ to manage')
    expect(seen[1]?.tail).toMatch(/^ · وضع الخطة · .*↓$/u)
    expect(seen[2]).toEqual({ ...props, hint: 'something new' })
  })

  test('waiting for agents counts them in Arabic', async ($, on) => {
    drawn(on, 'TurnDuration')
    const agent = { id: 'a', agentType: 'general-purpose' }
    const line = await $.ui.mount({
      ...PLUGIN,
      surface: 'terminal',
      component: 'TurnDuration',
      props: { word: 'Baked', durationMs: 0, waitingFor: { agents: [agent, agent], workflows: 0 } },
    })

    expect((await line.find({ type: 'Text' }))?.text).toMatch(/^✻ بانتظار وكيلين/)
  })

  test('a length of time', async () => {
    expect([0, 999, 3_000, 64_000, 3_600_000, 3_725_000].map(timeSpan)).toEqual([
      '0 ث', '0 ث', '3 ث', '1 د 4 ث', '1 س 0 د 0 ث', '1 س 2 د 5 ث',
    ])
  })

  test('the help page stands in two columns, under the name of the mod', async ($, on) => {
    drawn(on, 'CommandOutput')
    const text = `arabic-ui: **${help.title}**\n\n- \`/clear\` بدء محادثة\n\nخاتمة`
    const props = { command: 'help', args: '', text, isErrored: false }
    const page = await $.ui.mount({ ...PLUGIN, surface: 'terminal', component: 'CommandOutput', props })
    const texts = (await page.findAll({ type: 'Text' })).map(one => one.text)

    expect(texts).toEqual(['arabic-ui:', help.title, ' ', '/clear', 'بدء محادثة', ' ', 'خاتمة'])
  })

  test('what a command prints is Arabic line by line, and the rest stays', async ($, on) => {
    const seen = drawn(on, 'CommandOutput')
    const props = { command: 'rename', args: 'x', text: 'Session renamed to: x\nmy own line', isErrored: false }
    await $.ui.mount({ ...PLUGIN, surface: 'terminal', component: 'CommandOutput', props })

    expect(seen[0]?.text).toMatch(/^\p{Script=Arabic}.*x\nmy own line$/u)
  })

  test('what Claude writes is never touched', async ($, on) => {
    const seen = drawn(on, 'AssistantMessage')
    const text = 'I fixed it. Your credit balance is too low, by the way.'
    await $.ui.mount({ ...PLUGIN, surface: 'terminal', component: 'AssistantMessage', props: { text, isFirstOfReply: true } })

    expect(seen[0]?.text).toBe(text)
  })

  test('what the person writes is never touched', async ($, on) => {
    const seen = drawn(on, 'UserMessage')
    const text = 'Background command "x" completed (exit code 0)'
    const props = { text, origin: { kind: 'composer' }, isExpanded: true } as const
    await $.ui.mount({ ...PLUGIN, surface: 'terminal', component: 'UserMessage', props })

    expect(seen[0]?.text).toBe(text)
  })

  test('a permission prompt is explained above, and handed down unchanged', async ($, on) => {
    drawn(on, 'Ask')
    const props = { tool: 'Bash', input: { command: 'rm x' }, tool_use_id: 'toolu_1' }
    const ask = await $.ui.mount({ ...PLUGIN, surface: 'terminal', component: 'Ask', props })
    const tree = await ask.find({ type: 'Box' })

    expect((await ask.find({ type: 'Text' }))?.text).toMatch(ARABIC)
    expect(await ask.findAll({ type: 'engine' })).toHaveLength(1)
    expect(tree?.children.at(-1)).toMatchObject({ type: 'engine' })
  })
})
