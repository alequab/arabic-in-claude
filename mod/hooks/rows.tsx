import { atom, read, update } from 'claude-code'
import type { On, RenderPropsOf } from 'claude-code'

import { counted, finder, own } from './phrase'
import { note } from './seen'
import { interrupted } from './strings/phrases'
import { results } from './strings/results'
import { times } from './strings/steps'
import { counts, failures, tools } from './strings/tools'
import { sentence } from './words'

type Call = RenderPropsOf['ToolGroup']['calls'][number]
type Fields = Readonly<Record<string, unknown>>

const fieldsOf = (value: unknown): Fields =>
  typeof value === 'object' && value !== null ? (value as Fields) : {}

/** What Claude Code hands over when the person refused or stopped a call. */
const REFUSED = 'User rejected tool use'

/** For these, Claude Code shows the change that was refused, and it must stay in view. */
const SHOWS_CHANGE = new Set(['Edit', 'Write', 'NotebookEdit', 'ExitPlanMode'])

const PLAIN_SHELL_FIELDS = new Set(['stdout', 'stderr', 'interrupted', 'isImage', 'noOutputExpected'])

const size = (bytes: number) =>
  bytes < 1024 ? `${bytes} bytes` : `${(bytes / 1024).toFixed(1).replace('.0', '')}KB`

/** The one plain line that Claude Code draws for a result, in its own words, or nothing when it draws more. */
const plainLine = (tool: string, output: unknown): string | undefined => {
  if (output === REFUSED) return SHOWS_CHANGE.has(tool) ? undefined : 'Interrupted · What should Claude do instead?'
  const it = fieldsOf(output)
  if (tool === 'Bash' || tool === 'PowerShell') {
    const isPlain = Object.keys(it).every(name => PLAIN_SHELL_FIELDS.has(name) || it[name] === undefined)
    const isSilent = it.stdout === '' && it.stderr === '' && it.interrupted === false && it.isImage === false
    if (!isPlain || !isSilent) return undefined

    return it.noOutputExpected === true ? 'Done' : '(No output)'
  }
  if (tool === 'WebSearch' && typeof it.searchCount === 'number' && typeof it.durationSeconds === 'number') {
    const { searchCount: n, durationSeconds: seconds } = it
    if (n === 0) return 'Did no searches'

    return `Did ${n} ${n === 1 ? 'search' : 'searches'} in ${Math.round(seconds)}s`
  }
  if (tool === 'WebFetch' && typeof it.bytes === 'number' && typeof it.code === 'number') {
    return `Received ${size(it.bytes)} (${it.code} ${String(it.codeText)})`
  }
  if (tool === 'Agent' || tool === 'Task') return it.status === 'async_launched' ? 'Backgrounded agent' : undefined

  return undefined
}

const resultText = (tool: string, line: string): string | undefined =>
  finder([...(own(results, tool) ?? []), ...(own(results, '*') ?? [])])(line)

/** Before the name of an MCP server, for calls that are counted by their server. */
const SERVER = 'mcp:'

/** What a call did, as a key of `counts`, and the thing it did it to, so that a file read twice counts once. */
const deedOf = ({ tool, input }: Call): readonly [deed: string, thing: string | undefined] => {
  const { file_path: file } = fieldsOf(input)
  const thing = typeof file === 'string' ? file : undefined
  if (tool === 'Read') return ['read', thing]
  if (tool === 'Edit' || tool === 'NotebookEdit') return ['edit', thing]
  if (tool === 'Write') return ['write', thing]
  if (tool === 'Grep' || tool === 'Glob' || tool === 'WebSearch') return ['search', undefined]
  if (tool === 'Bash' || tool === 'PowerShell') return ['bash', undefined]
  if (tool === 'WebFetch') return ['fetch', undefined]
  if (tool === 'Agent' || tool === 'Task') return ['agent', undefined]
  if (tool === 'Skill') return ['skill', undefined]
  if (tool === 'ToolSearch') return ['load', undefined]
  if (tool === 'SendMessage') return ['message', undefined]
  const [, server] = /^mcp__(.+?)__/.exec(tool) ?? []

  return [server === undefined ? 'other' : `${SERVER}${server}`, undefined]
}

/** A finished run of calls in one line, such as «قراءة 3 ملفات · تشغيل أمرين». */
export const groupLine = (calls: readonly Call[]): string => {
  const deeds = new Map<string, { things: Set<string>; others: number }>()
  for (const call of calls) {
    const [deed, thing] = deedOf(call)
    const held = deeds.get(deed) ?? { things: new Set<string>(), others: 0 }
    if (thing === undefined) held.others += 1
    else held.things.add(thing)
    deeds.set(deed, held)
  }

  return [...deeds]
    .flatMap(([deed, { things, others }]) => {
      const n = things.size + others
      if (deed.startsWith(SERVER)) return [`استعمال ${deed.slice(SERVER.length)}${n === 1 ? '' : ` ${counted(times, n)}`}`]
      const words = own(counts, deed)

      return words === undefined ? [] : [counted(words, n)]
    })
    .join(' · ')
}

/** The rows of the desktop app that the person opened, by the id of the group. */
const opened = atom({ plugin: 'arabic-ui', key: 'opened' } as const, [], { shape: 'opened-1' })
const LONGEST_LIST = 200

/** What a tool does, by the name that Claude Code gives it. */
const nameOf = (tool: string): string | undefined =>
  own(tools, tool)?.row ?? (tool.startsWith('mcp__') ? own(tools, 'mcp')?.row : undefined)

/** The rows of the tools that Claude uses. */
export const rows = (on: On) => {
  on('ui.render', { component: 'ToolGroup', surface: 'terminal' }, ($, e, next) => {
    const { calls, isActive, isCallsOnly, isExpanded } = e.props
    // A live group shows what Claude is doing now, an expanded one every call, and one that isn't of calls alone
    // holds a failure or more that the mod isn't told: those lines stay Claude Code's.
    if (isActive || isExpanded || isCallsOnly !== true || calls.some(call => call.isRunning)) return next(e)
    // Without calls it is Claude's thinking alone (`Thought for 4s`), and the mod isn't told for how long.
    if (calls.length === 0) return next(e)
    const { Box, Text } = $.ui.resolve(e)
    // In fullscreen a click unfolds the line, and Claude Code names no key there either.
    const key = e.viewport?.isFullscreen === true ? '' : ' · للتوسيع: ctrl+o'

    return (
      <Box marginTop={1} paddingLeft={2}>
        <Text dimColor>{groupLine(calls) + key}</Text>
      </Box>
    )
  })

  // In the desktop app an Arabic row takes the place of the app's. A press opens it, and then the app draws every step.
  on('ui.render', { component: 'ToolGroup', surface: 'desktop' }, async ($, e, next) => {
    const line = groupLine(e.props.calls)
    note('ToolGroup', e.props.calls.map(call => call.tool).join(', ') || 'no calls', line || undefined)
    if (line === '' || e.props.isExpanded) return next(e)
    const { Box, Button, Text } = $.ui.resolve(e)
    const id = e.requestId
    const isOpen = (await read($, opened)).includes(id)
    const failed = e.props.calls.filter(call => call.isErrored).length
    const words = failed === 0 ? line : `${line} · ${counted(failures, failed)}`
    const turn = () => update($, opened, ids => (ids.includes(id) ? ids.filter(one => one !== id) : [...ids, id].slice(-LONGEST_LIST)))
    const row = (
      <Button key="row" label={words} plain onPress={turn}>
        <Box flexDirection="row-reverse" justifyContent="flex-end" columnGap="sm">
          {sentence({ Box, Text }, words, { dimColor: true })}
          <Text dimColor>{isOpen ? '⌄' : '‹'}</Text>
        </Box>
      </Button>
    )
    if (!isOpen) return row

    return (
      <Box flexDirection="column">
        {row}
        {await next({ ...e, props: { ...e.props, isExpanded: true } })}
      </Box>
    )
  })

  on('ui.render', { component: 'ToolGroup', surface: ['vscode', 'mobile'] }, async ($, e, next) => {
    const line = e.props.isExpanded ? '' : groupLine(e.props.calls)
    if (line === '') return next(e)
    const { Box, Text } = $.ui.resolve(e)

    return (
      <Box columnGap="md" alignItems="center">
        {await next(e)}
        <Box flexShrink={0}>{sentence({ Box, Text }, line, { dimColor: true, size: 'footnote' })}</Box>
      </Box>
    )
  })

  on('ui.render', { component: 'ToolResult', surface: 'terminal' }, ($, e, next) => {
    const { tool, output, isExpanded } = e.props
    const line = isExpanded ? undefined : plainLine(tool, output)
    const arabic = line === undefined ? undefined : resultText(tool, line)
    if (line !== undefined) note('ToolResult', line, arabic)
    if (arabic === undefined) return next(e)
    const { Box, Text } = $.ui.resolve(e)

    // Two pieces, because Claude Code orders each piece by itself: the mark stays at the left.
    return (
      <Box>
        <Text dimColor>{'  ⎿ \u00a0'}</Text>
        <Text dimColor>{arabic}</Text>
      </Box>
    )
  })

  // The row itself holds names and values, so it stays. The Arabic name of the action comes after it.
  on('ui.render', { component: 'ToolUse' }, async ($, e, next) => {
    const name = nameOf(e.props.tool)
    note('ToolUse', e.props.tool, name)
    const isTerminal = e.surface === 'terminal'
    if (name === undefined || (isTerminal && (e.viewport?.columns ?? 0) < 100)) return next(e)
    const { Box, Text } = $.ui.resolve(e)
    const words = e.props.isInterrupted ? interrupted : name

    return (
      <Box columnGap={isTerminal ? 2 : 'md'} alignItems={isTerminal ? 'flex-end' : 'center'}>
        {await next(e)}
        <Box flexShrink={0}>
          {isTerminal ? <Text dimColor>{words}</Text> : sentence({ Box, Text }, words, { dimColor: true, size: 'footnote' })}
        </Box>
      </Box>
    )
  })
}
