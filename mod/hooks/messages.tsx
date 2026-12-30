import type { On } from 'claude-code'

import { fromRight, withoutMarks } from './direction'
import { panel } from './strings/panel'

const ARABIC = /\p{Script=Arabic}/u

/** Any of the marks that say a direction. */
const MARKS = /[\u061c\u200e\u200f\u2066-\u2069]/

/** A text that holds such marks already was given them on purpose, or by another copy of this mod. */
const MARKED = /[\u2066-\u2069]/

export const drawn = (text: string, surface: string): string => (MARKED.test(text) ? text : fromRight(text, surface === 'terminal'))

/**
 * The conversation itself: Claude's replies and the person's own messages read from the right where they are Arabic.
 * The words are never changed. A message with no Arabic does not come here, so Claude Code draws it as it always does.
 */
export const messages = (on: On) => {
  on('ui.render', { component: 'AssistantMessage', props: { text: ARABIC } }, ($, e, next) =>
    next({ ...e, props: { ...e.props, text: drawn(e.props.text, e.surface) } }),
  )

  on('ui.render', { component: 'UserMessage', props: { text: ARABIC } }, ($, e, next) =>
    next({ ...e, props: { ...e.props, text: drawn(e.props.text, e.surface) } }),
  )

  // Text that is selected in an app is copied with its marks, and a mark in a command that is pasted breaks it.
  on('ui.render', { component: 'ContextMenu', props: { selection: { text: MARKS } } }, ($, e, next) => {
    const text = withoutMarks(e.props.selection?.text ?? '')
    if (text === '') return next(e)
    const { Button } = $.ui.resolve(e)

    const copy = async (surface: typeof e.surface) => {
      if (!(await $.ui.copy({ text, surface })).isCopied) $.ui.toast(panel.notCopied)
    }

    return <Button key="copy" label={panel.copy} onPress={press => copy(press.surface)} />
  })
}
