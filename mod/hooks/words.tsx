import type { BoxProps, ElementConstructor, RenderElement, TextProps } from 'claude-code'

type Elements = { Box: ElementConstructor<BoxProps>; Text: ElementConstructor<TextProps> }

/** An Arabic word, the dot between two parts, or a run of words in Latin letters, which stays whole. */
const WORD = /\p{Script=Arabic}\S*|·|[^\s·\p{Script=Arabic}]+(?:\s+[^\s·\p{Script=Arabic}]+)*/gu

/** A word with the signs after it. */
const SIGNED = /^(.*[\p{L}\p{M}\p{N}"'%])([،؛؟:.!]+)$/su

/**
 * A sentence of the mod's own in an app, from the right on every line. The apps lay a mod's text out from the left whatever
 * `dir` says, and a name in the middle then swaps the Arabic on its two sides. So each word gets a place of its own, and a
 * sign at its end stands to the left of it.
 */
export const sentence = ({ Box, Text }: Elements, text: string, look: TextProps = {}): RenderElement => (
  <Box flexDirection="row-reverse" flexWrap="wrap" columnGap="xs">
    {(text.match(WORD) ?? []).map(word => {
      const [, letters = word, signs = ''] = SIGNED.exec(word) ?? []

      return (
        <Box flexDirection="row-reverse">
          <Text dir="rtl" {...look}>
            {letters}
          </Text>
          {signs !== '' && <Text {...look}>{signs}</Text>}
        </Box>
      )
    })}
  </Box>
)
