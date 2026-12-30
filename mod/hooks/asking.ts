import type { On } from 'claude-code'

import { askingWords, instruction, noInstruction } from './strings/asking'

const KEY = 'arabicSteps'

/**
 * `/arabic-steps`. The site claude.ai/code draws every row itself, in English, but a step shows there with the description
 * that Claude wrote for it. So Claude is asked to write it in Arabic. This is the one place where the mod adds to what
 * Claude reads, and it does so only after the person turned it on.
 */
export const asking = (on: On) => {
  on('command.run', { command: askingWords.command }, async ($, e) => {
    const typed = e.args.trim()
    const isOn = typed === 'on' || (typed !== 'off' && (await $.store.get(KEY)) !== true)
    await $.store.set(KEY, isOn)

    return {
      text: `${isOn ? askingWords.on : askingWords.off}\n\n${askingWords.again} /${askingWords.command}`,
      // The running conversation hears of it here, and each new one from the hook below.
      context: [isOn ? instruction : noInstruction],
      isTextDisplayOnly: true,
    }
  })

  // Asked once when a conversation begins, and again after `/clear` or a compaction. In between the answer stands, so a
  // change never makes Claude read the whole conversation again.
  on('prompt.context', async ($, e, next) => {
    const found = await next(e)
    if ((await $.store.get(KEY)) !== true) return found

    return { ...found, blocks: [...found.blocks, { name: 'arabicSteps', text: instruction }] }
  })
}
