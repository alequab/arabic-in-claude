import { describe, expect, mock, test } from 'claude-code/testing'

const ENGINE = { plugin: 'engine', tier: 'core' } as const
const PERSON = { plugin: 'mine', tier: 'user' } as const
const ARABIC = /\p{Script=Arabic}/u

describe('menus', () => {
  test('a built-in command is described in Arabic', async ($, on) => {
    on('command.describe', ($, { description, argumentHint, isHidden }) => ({ description, argumentHint, isHidden }))

    const clear = await $.command.describe({
      command: 'clear',
      description: 'Start a new conversation',
      argumentHint: '[name]',
      isHidden: false,
      immediate: false,
      provider: ENGINE,
    })

    expect(clear.description).toMatch(ARABIC)
    expect(clear.argumentHint).toMatch(ARABIC)
    expect(clear.isHidden).toBe(false)
  })

  test("a person's own command and an unknown one keep their words", async ($, on) => {
    on('command.describe', ($, { description, isHidden }) => ({ description, isHidden }))
    const row = { description: 'My words', isHidden: false, immediate: false }

    expect((await $.command.describe({ ...row, command: 'clear', provider: PERSON })).description).toBe('My words')
    expect((await $.command.describe({ ...row, command: 'constructor', provider: ENGINE })).description).toBe('My words')
  })

  test('Claude reads the list of skills in English, as it would without the mod', async ($, on) => {
    const read: string[] = []
    on('command.describe', ($, { description, isHidden }) => ({ description, isHidden }))
    on('prompt.attachment', ($, e) => {
      read.push(e.text)

      return { text: e.text }
    })
    const english = 'Review the changed code.\nTRIGGER when asked.'
    const row = { command: 'simplify', description: english, isHidden: false, immediate: false, provider: ENGINE }
    const { description } = await $.command.describe(row)
    const list = (words: string) => `Skills:\n\n- simplify: ${words} - Only when asked.\n- mine: my own skill`
    await $.prompt.attachment({ type: 'skill_listing', text: list(description), origin: { kind: 'engine' } })
    await $.prompt.attachment({ type: 'skill_listing', text: `- simplify: ${description.slice(0, 9)}…`, origin: { kind: 'engine' } })

    expect(description).toMatch(ARABIC)
    expect(read[0]).toBe(list(english))
    expect(read[1]).not.toMatch(ARABIC)

    // The menu can know a skill by either of its two names.
    for (const names of ['simplify (tidy)', 'tidy (simplify)']) {
      await $.prompt.attachment({ type: 'skill_listing', text: `- ${names}: ${description}`, origin: { kind: 'engine' } })
      expect(read.at(-1)).toBe(`- ${names}: ${english}`)
    }
  })

  test("a person's own setting keeps its words", async ($, on) => {
    on('config.describe', ($, { label, description, isHidden }) => ({ label, description, isHidden }))

    const row = await $.config.describe({ key: 'mine.theme', label: 'Theme', isHidden: false, provider: PERSON })

    expect(row.label).toBe('Theme')
  })

  test('an organization words its own tips', async ($, on) => {
    mock.store(on)
    on('ui.tip', ($, e) => ({ id: e.candidates[0]?.id ?? null }))

    const tip = await $.ui.tip({
      candidates: [{ id: 'theirs', source: 'organization', priority: 0, sessionsSinceShown: null }],
    })

    expect(tip).toEqual({ id: 'theirs' })
  })
})
