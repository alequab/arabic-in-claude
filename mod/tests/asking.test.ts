import { describe, expect, mock, test } from 'claude-code/testing'
import type { On } from 'claude-code'

import { instruction, noInstruction } from '../hooks/strings/asking'

const RUN = { origin: { kind: 'composer' }, presentation: { isFullscreen: false, columns: 100 }, command: 'arabic-steps' } as const
const BLOCKS = [{ name: 'currentDate', text: 'today' }] as const

const engine = (on: On, arabicSteps?: boolean) => {
  mock.store(on, arabicSteps === undefined ? {} : { arabicSteps })
  on('prompt.context', () => ({ blocks: BLOCKS }) as never)
}

describe('asking', () => {
  test('what Claude reads stays as it was until the person asks for Arabic steps', async ($, on) => {
    engine(on)

    expect((await $.prompt.context({ blocks: BLOCKS } as never)).blocks).toEqual(BLOCKS)
  })

  test('once it is on, a new conversation begins with one more block, after all others', async ($, on) => {
    engine(on, true)

    expect((await $.prompt.context({ blocks: BLOCKS } as never)).blocks).toEqual([...BLOCKS, { name: 'arabicSteps', text: instruction }])
  })

  test('the command turns it on and off, and tells the running conversation', async ($, on) => {
    engine(on)
    const first = await $.command.run({ ...RUN, args: '' })
    const second = await $.command.run({ ...RUN, args: '' })
    const third = await $.command.run({ ...RUN, args: 'on' })

    expect(first.context).toEqual([instruction])
    expect(second.context).toEqual([noInstruction])
    expect(third.context).toEqual([instruction])
    // The person reads the answer, and Claude the instruction.
    expect(first.isTextDisplayOnly).toBe(true)
    expect(first.text).toMatch(/\p{Script=Arabic}/u)
    expect((await $.prompt.context({ blocks: BLOCKS } as never)).blocks).toHaveLength(2)
  })
})
