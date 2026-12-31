import { describe, expect, mock, test } from 'claude-code/testing'
import type { On } from 'claude-code'

import { askingWords, briefInstruction, briefWords, instruction, noBriefInstruction, noInstruction } from '../hooks/strings/asking'

const RUN = { origin: { kind: 'composer' }, presentation: { isFullscreen: false, columns: 100 } } as const
const BLOCKS = [{ name: 'currentDate', text: 'today' }] as const

const OPTIONS = [
  { key: 'arabicSteps', command: askingWords.command, asked: instruction, ended: noInstruction },
  { key: 'arabicBrief', command: briefWords.command, asked: briefInstruction, ended: noBriefInstruction },
] as const

const engine = (on: On, stored: Record<string, boolean> = {}) => {
  mock.store(on, stored)
  on('prompt.context', () => ({ blocks: BLOCKS }) as never)
}

describe('asking', () => {
  test('what Claude reads stays as it was until the person asks for something', async ($, on) => {
    engine(on)

    expect((await $.prompt.context({ blocks: BLOCKS } as never)).blocks).toEqual(BLOCKS)
  })

  for (const { key, command, asked, ended } of OPTIONS) {
    test(`/${command}: once it is on, a new conversation begins with one more block, after all others`, async ($, on) => {
      engine(on, { [key]: true })

      expect((await $.prompt.context({ blocks: BLOCKS } as never)).blocks).toEqual([...BLOCKS, { name: key, text: asked }])
    })

    test(`/${command} turns it on and off, and tells the running conversation`, async ($, on) => {
      engine(on)
      const first = await $.command.run({ ...RUN, command, args: '' })
      const second = await $.command.run({ ...RUN, command, args: '' })
      const third = await $.command.run({ ...RUN, command, args: 'on' })

      expect(first.context).toEqual([asked])
      expect(second.context).toEqual([ended])
      expect(third.context).toEqual([asked])
      // The person reads the answer, and Claude the instruction.
      expect(first.isTextDisplayOnly).toBe(true)
      expect(first.text).toMatch(/\p{Script=Arabic}/u)
      // The name of the mod, which comes before it, stands on a line of its own.
      expect(first.text).toMatch(/^\n\n/)
      expect((await $.prompt.context({ blocks: BLOCKS } as never)).blocks).toHaveLength(2)
      await $.command.run({ ...RUN, command, args: 'off' })

      expect((await $.prompt.context({ blocks: BLOCKS } as never)).blocks).toEqual(BLOCKS)
    })
  }

  test('each option stands by itself, and both together give two blocks', async ($, on) => {
    engine(on, { arabicSteps: true, arabicBrief: true })
    expect((await $.prompt.context({ blocks: BLOCKS } as never)).blocks.map(({ name }) => name)).toEqual(['currentDate', 'arabicSteps', 'arabicBrief'])
    await $.command.run({ ...RUN, command: askingWords.command, args: 'off' })

    expect((await $.prompt.context({ blocks: BLOCKS } as never)).blocks.map(({ name }) => name)).toEqual(['currentDate', 'arabicBrief'])
  })
})
