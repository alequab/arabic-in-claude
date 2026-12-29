import type { EngineInterface, Register } from 'claude-code'

/*
 * Writes what Claude Code hands to a mod to the file that COLLECT_OUT names.
 * It answers every event with `next(e)`, so the screen stays as it is.
 *
 * COLLECT_TIPS=1 is the one exception: it picks the spinner tips one after the other, so that a run can read each
 * tip's wording from the screen. A mod is told only a tip's id.
 */

/** Each distinct value once, by its JSON. */
const seen: Record<string, Map<string, unknown>> = {
  commandDescribe: new Map(),
  configDescribe: new Map(),
  tips: new Map(),
  render: new Map(),
  paneTrees: new Map(),
}
let commands: unknown[] = []
let configs: unknown[] = []
const pickedTips: string[] = []
/** The permission mode that `$` tells, beside the hint line drawn for it. */
let hintNow: unknown = null
let isWaiting = false

const write = async ($: EngineInterface) => {
  const out = await $.env.get('COLLECT_OUT')
  if (out === undefined) return
  const lists = Object.fromEntries(Object.entries(seen).map(([kind, values]) => [kind, [...values.values()]]))
  await $.fs.write(out, JSON.stringify({ commands, configs, pickedTips, hintNow, ...lists }, null, 1))
}

/** Writes a moment later, so that a burst of drawings makes one write. */
const writeSoon = ($: EngineInterface) => {
  if (isWaiting) return
  isWaiting = true
  $.clock.after(250, async () => {
    isWaiting = false
    await write($)
  })
}

const record = ($: EngineInterface, kind: string, value: unknown) => {
  const key = JSON.stringify(value)
  if (key === undefined || seen[kind]!.has(key)) return
  seen[kind]!.set(key, value)
  writeSoon($)
}

/** `onScreen` changes with every scroll and says nothing about the texts. */
const recordRender = ($: EngineInterface, e: { component: string; plugin?: string; props: object }) => {
  const { onScreen, ...props } = e.props as Record<string, unknown>
  record($, 'render', { component: e.component, plugin: e.plugin, props })
}

const recordTree = ($: EngineInterface, e: { component: string; plugin?: string; requestId: string }, tree: unknown) =>
  record($, 'paneTrees', { component: e.component, plugin: e.plugin, requestId: e.requestId, tree })

const list = async ($: EngineInterface) => {
  commands = await $.command.list()
  configs = await $.config.list()
  writeSoon($)
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const result = await next(e)
    await list($)
    // Some commands and rows come a little later (plugins, the terminal's own rows).
    $.clock.after(3000, () => list($))
    return result
  })

  on('command.describe', ($, e, next) => {
    record($, 'commandDescribe', e)
    return next(e)
  })

  on('config.describe', ($, e, next) => {
    record($, 'configDescribe', e)
    return next(e)
  })

  on('ui.tip', async ($, e, next) => {
    for (const { id, source, label, priority } of e.candidates) record($, 'tips', { id, source, label, priority })
    if ((await $.env.get('COLLECT_TIPS')) !== '1') return next(e)
    const tip = e.candidates.find(one => !pickedTips.includes(one.id))
    if (tip === undefined) return next(e)
    pickedTips.push(tip.id)
    writeSoon($)
    return { id: tip.id }
  })

  on('ui.render', ($, e, next) => {
    recordRender($, e)
    return next(e)
  })
  on('ui.render', { component: 'PromptHint' }, async ($, e, next) => {
    const { value } = await $.state.get({ plugin: 'engine', key: 'mode' } as const)
    hintNow = { mode: value ?? null, hint: e.props.hint }
    writeSoon($)
    return next(e)
  })
  // A hook that names no component does not hear these three.
  on('ui.render', { component: 'Ask' }, ($, e, next) => {
    recordRender($, e)
    return next(e)
  })
  on('ui.render', { component: 'CommandRow' }, ($, e, next) => {
    recordRender($, e)
    return next(e)
  })
  on('ui.render', { component: 'Placeholder' }, ($, e, next) => {
    recordRender($, e)
    return next(e)
  })
  // The panes and bands of every other plugin, those built into Claude Code among them, with what they draw.
  on('ui.render', { component: 'Pane', plugin: '*' }, async ($, e, next) => {
    recordRender($, e)
    const tree = await next(e)
    recordTree($, e, tree)
    return tree
  })
  on('ui.render', { component: 'AbovePrompt', plugin: '*' }, async ($, e, next) => {
    recordRender($, e)
    const tree = await next(e)
    recordTree($, e, tree)
    return tree
  })
  on('ui.render', { component: 'BesidePrompt', plugin: '*' }, async ($, e, next) => {
    recordRender($, e)
    const tree = await next(e)
    recordTree($, e, tree)
    return tree
  })
}
