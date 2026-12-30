import type { On, Origin, RenderElement } from 'claude-code'

import { finder, inParts, own } from './phrase'
import type { Find } from './phrase'
import { note } from './seen'
import type { Place } from './seen'
import { offers, panes } from './strings/builtins'

/** The mods that ship inside Claude Code and draw words. Each goes by its own name and by its built-in one. */
const NAMES = Object.keys(panes).flatMap(name => [name, `cc-plugin-${name}`])

const finds = new Map(Object.keys(panes).map(name => [name, finder(own(panes, name) ?? [])]))

const findFor = (plugin: string): Find =>
  finds.get(plugin.replace(/^cc-plugin-/, '').replace(/@builtin$/, '')) ?? (() => undefined)

/** The props of an element that a person reads. Every other prop is an address, a colour or a key. */
const READ_PROPS = ['label', 'placeholder', 'submitLabel', 'valueText']

type Node = RenderElement | string

/** A drawing with its known words in Arabic. Its files, code and rows stay as they were, and its buttons work. */
export const inArabic = <T extends Node>(node: T, find: Find, isTerminal: boolean): T => {
  if (typeof node === 'string') return (inParts(node, find) ?? node) as T
  const { type, props, children } = node as {
    type: string
    props?: Record<string, unknown>
    children?: readonly Node[]
  }
  const words = Object.fromEntries(
    READ_PROPS.flatMap(name => {
      const text = props?.[name]
      const arabic = typeof text === 'string' ? inParts(text, find) : undefined

      return arabic === undefined ? [] : [[name, arabic]]
    }),
  )
  // The terminal's own `[ label ]` comes out as `] label [` around Arabic, so such a button gets even marks.
  const button = type === 'Button' && isTerminal && words.label !== undefined && props?.plain !== true
  const marks = button ? { label: `| ${words.label} |`, plain: true } : {}

  return {
    ...(node as object),
    ...(Object.keys(words).length > 0 && { props: { ...props, ...words, ...marks } }),
    ...(children !== undefined && { children: children.map(child => inArabic(child, find, isTerminal)) }),
  } as T
}

const arabicOf = (origin: Origin, place: Place, text: string): string | undefined => {
  if (origin.tier !== 'builtin') return undefined
  const arabic = inParts(text, findFor(origin.plugin))
  note(place, text, arabic)

  return arabic
}

/** The panes, rows and messages of the mods built into Claude Code, and its own short hints by the prompt. */
export const builtins = (on: On) => {
  if (NAMES.length > 0) {
    on('ui.render', { component: 'Pane', plugin: NAMES }, async ($, e, next) =>
      inArabic(await next(e), findFor(e.plugin ?? ''), e.surface === 'terminal'),
    )

    on('ui.render', { component: 'AbovePrompt', plugin: NAMES }, async ($, e, next) =>
      inArabic(await next(e), findFor(e.plugin ?? ''), e.surface === 'terminal'),
    )
  }

  on('ui.open', ($, e, next) => {
    const title = arabicOf(next.origin, 'ui.open', e.title ?? '')

    return next(title === undefined ? e : { ...e, title })
  })

  on('ui.status', ($, e, next) => {
    const text = arabicOf(next.origin, 'ui.status', e.text ?? '')

    return next(text === undefined ? e : { ...e, text })
  })

  on('ui.toast', ($, e, next) => {
    const text = arabicOf(next.origin, 'ui.toast', e.text)

    return next(text === undefined ? e : { ...e, text })
  })

  on('ui.log', ($, e, next) => {
    const text = e.to === 'transcript' ? arabicOf(next.origin, 'ui.log', e.text) : undefined

    return next(text === undefined ? e : { ...e, text })
  })

  // Claude Code gives the name of its hint and not the words, so the mod shows its own in that place.
  on('ui.offer', { kind: 'hint', place: 'toast' }, ($, e, next) => {
    const text = own(offers, e.id)
    note('ui.offer', e.id, text)
    if (text === undefined) return next(e)
    $.ui.toast(text, { place: 'bar', key: `ar-${e.id}` })
    // Claude Code keeps the answer, so the hint would never come back. Dropped, it is asked for again the next time.
    $.clock.after(1000, () => $.ui.invalidate('ui.offer'))

    return { isShown: false }
  })
}
