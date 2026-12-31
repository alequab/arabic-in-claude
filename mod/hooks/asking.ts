import type { On } from 'claude-code'

import { askingWords, briefInstruction, briefWords, instruction, noBriefInstruction, noInstruction } from './strings/asking'

/**
 * What the person can ask of Claude here. These are the only places where the mod adds to what Claude reads, and each does so
 * only after its command was typed.
 *
 * `/arabic-steps`: the site claude.ai/code draws every row itself, in English, but a step shows there with the description that
 * Claude wrote for it. So Claude is asked to write it in Arabic.
 *
 * `/arabic-brief`: Arabic takes about twice the tokens that English takes for the same content. So Claude is asked to say it in
 * fewer words. No mod can change how a text is cut into tokens.
 */
const OPTIONS = [
  { key: 'arabicSteps', words: askingWords, on: instruction, off: noInstruction },
  { key: 'arabicBrief', words: briefWords, on: briefInstruction, off: noBriefInstruction },
] as const

export const asking = (on: On) => {
  for (const option of OPTIONS) {
    on('command.run', { command: option.words.command }, async ($, e) => {
      const { key, words } = option
      const typed = e.args.trim()
      const isOn = typed === 'on' || (typed !== 'off' && (await $.store.get(key)) !== true)
      await $.store.set(key, isOn)

      return {
        // Claude Code puts the mod's name before the text. On a line of its own it does not turn the Arabic around.
        text: `\n\n${isOn ? words.on : words.off}\n\n${words.again} /${words.command}`,
        // The running conversation hears of it here, and each new one from the hook below.
        context: [isOn ? option.on : option.off],
        isTextDisplayOnly: true,
      }
    })
  }

  // Asked once when a conversation begins, and again after `/clear` or a compaction. In between the answer stands, so a
  // change never makes Claude read the whole conversation again.
  on('prompt.context', async ($, e, next) => {
    const found = await next(e)
    const isOn = await Promise.all(OPTIONS.map(async ({ key }) => (await $.store.get(key)) === true))
    const asked = OPTIONS.filter((_, i) => isOn[i]).map(({ key, on: text }) => ({ name: key, text }))

    return asked.length === 0 ? found : { ...found, blocks: [...found.blocks, ...asked] }
  })
}
