import { describe, expect, mock, test } from 'claude-code/testing'
import type { CommandInfo, On } from 'claude-code'

const RUN = { origin: { kind: 'composer' }, presentation: { isFullscreen: false, columns: 100 } } as const
const PANE = { plugin: 'arabic-ui', requestId: 'arabic', component: 'Pane' } as const
const PROPS = {
  title: 'x',
  isFocused: false,
  bodyColumns: 50,
  placement: 'dock',
  scroll: { offset: 0, bodyRows: 40 },
  view: {},
} as const

const listed = (name: string, description: string): CommandInfo => ({ name, description, source: 'builtin' }) as CommandInfo

/** Stands for Claude Code in an app: three commands, a panel that has room or not, and a prompt box. */
const app = (on: On, { isPlaced = true, isFilled = true } = {}) => {
  const seen = { registered: [] as string[], opened: [] as string[], filled: [] as string[], toasts: [] as string[], ran: [] as string[] }
  on('session.start', ($, e) => ({ cwd: e.cwd }))
  // Only the permission mode, which is Claude Code's own value.
  on('state.get', { plugin: 'engine' } as never, () => ({ value: { value: 'plan', version: 1 } }) as never)
  on('command.list', () => ({ value: [listed('clear', 'بدء محادثة'), listed('mine', 'أمر خاص'), listed('arabic-help', 'المساعدة')] }))
  on('command.register', ($, e) => {
    seen.registered.push(e.name)

    return { value: undefined as never }
  })
  on('command.run', ($, e) => {
    seen.ran.push(`${e.command} ${e.args}`.trim())

    return { text: 'English help' }
  })
  on('ui.open', ($, e) => {
    seen.opened.push(e.id)

    return { value: (isPlaced ? { isPlaced } : { isPlaced, reason: 'no-surface' }) as never }
  })
  on('prompt.fill', ($, e) => {
    seen.filled.push(e.text)

    return { isFilled } as never
  })
  on('ui.toast', ($, e) => {
    seen.toasts.push(e.text)

    return { value: undefined as never }
  })

  return seen
}

describe('help', () => {
  test('/help lists the commands of the session in Arabic', async ($, on) => {
    app(on)
    const { text = '', isTextDisplayOnly } = await $.command.run({ ...RUN, command: 'help', args: '' })

    expect(text).toContain('`/clear` بدء محادثة')
    expect(text).toContain('`/mine` أمر خاص')
    expect(text).not.toContain('`/compact`')
    expect(text).toContain('/help en')
    expect(isTextDisplayOnly).toBe(true)
  })

  test('/help en opens the English help', async ($, on) => {
    const seen = app(on)

    expect((await $.command.run({ ...RUN, command: 'help', args: 'en' })).text).toBe('English help')
    expect(seen.ran).toEqual(['help'])
  })

  test('only an app, which has no /help, gets a command for it', async ($, on) => {
    const seen = app(on)
    await $.session.start({ cwd: 'C:/sample', surface: 'terminal', isInteractive: true })
    expect(seen.registered).toEqual([])
    await $.session.start({ cwd: 'C:/sample', surface: null, isInteractive: false })

    expect(seen.registered).toEqual(['arabic-help'])
  })

  test('an app is told once of the command', async ($, on) => {
    const seen = app(on)
    mock.store(on)
    on('session.attach', ($, e) => ({ clientId: e.clientId }))
    await $.session.attach({ surface: 'desktop', clientId: 'one' })
    await $.session.attach({ surface: 'desktop', clientId: 'two' })

    expect(seen.toasts).toEqual([expect.stringContaining('/arabic-help')])
  })

  test('the command opens the panel, and prints the page where there is no room for one', async ($, on) => {
    const seen = app(on)
    const opened = await $.command.run({ ...RUN, command: 'arabic-help', args: '' })

    expect(seen.opened).toEqual(['arabic'])
    expect(opened.text).not.toContain('/clear')
    expect(opened.isTextDisplayOnly).toBe(true)
  })

  test('without room for a panel the page has the commands and the language, and no keys of the terminal', async ($, on) => {
    app(on, { isPlaced: false })
    const { text = '', isTextDisplayOnly } = await $.command.run({ ...RUN, command: 'arabic-help', args: '' })

    expect(text).toContain('`/clear` بدء محادثة')
    expect(text).toContain('/config language=arabic')
    expect(text).not.toMatch(/arabic-help|Ctrl|الطرفية/)
    expect(isTextDisplayOnly).toBe(true)
  })

  test('a press writes the command in the prompt box and runs nothing', async ($, on) => {
    const seen = app(on)
    const pane = await $.ui.mount({ ...PANE, surface: 'desktop', props: PROPS })
    await pane.press({ key: 'command:clear' })

    expect(seen.filled).toEqual(['/clear '])
    expect(seen.ran).toEqual([])
    expect(await pane.find({ type: 'Button', key: 'command:arabic-help' })).toBeUndefined()
    expect((await pane.findAll({ type: 'Text' })).map(one => one.text).join(' ')).toContain('وضع الأذونات الآن : وضع الخطة')
  })

  test('the panel has the meanings of the buttons and the language of the replies', async ($, on) => {
    const seen = app(on)
    const pane = await $.ui.mount({ ...PANE, surface: 'desktop', props: PROPS })
    await pane.press({ key: 'section:words' })
    expect(await pane.find({ type: 'Text', text: 'Deny' })).toBeDefined()
    await pane.press({ key: 'section:language' })
    await pane.press({ key: 'language=arabic' })

    expect(seen.filled).toEqual(['/config language=arabic'])
  })

  test('a prompt box that takes no text gets the command as a message', async ($, on) => {
    const seen = app(on, { isFilled: false })
    const pane = await $.ui.mount({ ...PANE, surface: 'desktop', props: PROPS })
    await pane.press({ key: 'command:clear' })

    expect(seen.toasts[0]).toContain('/clear')
  })
})
