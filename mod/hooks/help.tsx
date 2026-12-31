import { atom, read, update } from 'claude-code'
import type { CommandInfo, EngineInterface, On, PromptOrigin, RenderElement } from 'claude-code'

import type { Section } from '../types'
import { fromRight } from './direction'
import { own } from './phrase'
import { appWords } from './strings/app'
import { askingWords, briefWords } from './strings/asking'
import { commands } from './strings/commands'
import { debugWords } from './strings/debug'
import { help } from './strings/help'
import { panel } from './strings/panel'
import { modeNames } from './strings/phrases'
import { sentence } from './words'

type Group = { title: string; commands: readonly { name: string; what: string }[] }

/** The mod's own commands. Those that the page names stand in its groups. */
const OWN = new Set<string>([help.app.command, askingWords.command, briefWords.command, debugWords.command])

/**
 * The commands that this session has, by what they are for.
 * A built-in command in no group is one that Claude Code keeps for itself, so only a person's own ones follow.
 */
const groupsOf = (list: readonly CommandInfo[]): Group[] => {
  const has = new Map(list.map(command => [command.name, command.description]))
  const theirs = [...has.keys()].filter(name => own(commands, name) === undefined && !OWN.has(name))

  return [...help.groups, { title: help.rest, commands: theirs }]
    .map(({ title, commands: names }) => ({
      title,
      commands: names.flatMap(name => {
        const what = has.get(name)?.split('\n')[0]

        return what === undefined ? [] : [{ name, what }]
      }),
    }))
    .filter(group => group.commands.length > 0)
}

const row = (name: string, what: string) => `- \`${name}\` ${what}`

const section = (title: string, rows: readonly string[]) => [`**${title}**`, rows.join('\n')]

/** Listed in every session, and says in all but the terminal that it isn't there. */
const TERMINAL_ONLY = 'focus'

/** How to get replies in Arabic. A cloud session does not take the settings of the person's computer. */
const languageSection = (isCloud: boolean) =>
  isCloud
    ? section(panel.sections.language, [panel.page.cloud, '', '```bash', panel.page.script, '```'])
    : section(help.tipsTitle, help.tips.map(({ key, what }) => row(key, what)))

/** The Arabic `/help` page. The apps get it without the keys, which are the terminal's. */
const helpPage = (list: readonly CommandInfo[], app?: { isCloud: boolean }): string => {
  const { intro, footer } = app === undefined ? help : help.app
  const here = app === undefined ? list : list.filter(command => command.name !== TERMINAL_ONLY)

  return [
    `**${help.title}**`,
    intro.join('\n'),
    ...groupsOf(here).flatMap(group => section(group.title, group.commands.map(({ name, what }) => row(`/${name}`, what)))),
    ...languageSection(app?.isCloud === true),
    ...(app === undefined ? section(help.keysTitle, help.keys.map(({ key, what }) => row(key, what))) : []),
    footer.join('\n'),
  ].join('\n\n')
}

/**
 * What the English words of the site and the app mean, for a session that no panel can open in: claude.ai/code draws nothing
 * that a mod makes, but it shows what a command prints.
 */
const wordsPage = (isCloud: boolean): string =>
  [
    `**${panel.sections.words}**`,
    panel.page.about,
    ...appWords
      .filter(group => group.isOnWeb === true)
      .flatMap(({ title, words }) => section(title, words.map(({ en, ar, what }) => row(en, what === undefined ? ar : `${ar}: ${what}`)))),
    ...languageSection(isCloud),
    `${panel.page.more} \`/${help.app.command} ${panel.page.commands}\``,
  ].join('\n\n')

/** Typed on claude.ai or on a phone: a panel would open at the computer, out of sight. */
export const isFromAfar = (origin: PromptOrigin): boolean => origin.kind === 'bridge'

const PANEL = 'arabic'
const TOLD = 'toldOfHelp'

const shown = atom({ plugin: 'arabic-ui', key: 'section' } as const, 'commands', { shape: 'section-1' })

/** Writes a command in the prompt box. The person reads it there and sends it, so no press runs anything by itself. */
const write = async ($: EngineInterface, text: string) => {
  const { isFilled } = await $.prompt.fill({ text })
  if (!isFilled) $.ui.toast(`${panel.type} ${text}`)
}

/** `/help` in Arabic, and for the apps, which have none, a panel beside the chat. */
export const helps = (on: On) => {
  on('command.run', { command: 'help' }, async ($, e, next) => {
    const wanted = e.args.trim()
    if (wanted === 'en') return next({ ...e, args: '' })
    if (wanted !== '') return next(e)

    return { text: helpPage(await $.command.list()), isTextDisplayOnly: true }
  })

  on('session.start', async ($, e, next) => {
    if (e.surface !== 'terminal') await $.command.register({ name: help.app.command, description: help.app.description })
    for (const { command, description } of [askingWords, briefWords]) await $.command.register({ name: command, description, argumentHint: '[on|off]' })
    await $.command.register({ name: debugWords.command, description: debugWords.description, argumentHint: debugWords.hint })

    return next(e)
  })

  on('session.attach', async ($, e, next) => {
    if ((await $.store.get(TOLD)) !== true) {
      await $.store.set(TOLD, true)
      $.ui.toast(panel.told)
    }

    return next(e)
  })

  on('command.run', { command: help.app.command }, async ($, e) => {
    const isPlaced = !isFromAfar(e.origin) && (await $.ui.open({ id: PANEL, title: panel.title })).isPlaced
    if (isPlaced) return { text: panel.opened, isTextDisplayOnly: true }
    // Nothing draws a panel here, so the page is printed. The marks go in at once, because no hook sees it drawn either.
    const isCloud = (await $.env.get('CLAUDE_CODE_REMOTE')) === 'true'
    const page = e.args.trim() === panel.page.commands ? helpPage(await $.command.list(), { isCloud }) : wordsPage(isCloud)

    // Claude Code puts the mod's name before the text. On a line of its own it does not turn the title around.
    return { text: `\n\n${fromRight(page)}`, isTextDisplayOnly: true }
  })

  on('ui.render', { component: 'Pane', requestId: PANEL }, async ($, e) => {
    const { Box, Text, Button } = $.ui.resolve(e)
    if (e.props.placement === 'widget') return <Text>{panel.title}</Text>
    const section = await read($, shown)
    const { value: mode = '' } = await $.state.get({ plugin: 'engine', key: 'mode' })

    const words = (text: string, isDim = false) => sentence({ Box, Text }, text, isDim ? { dimColor: true } : {})
    const title = (text: string) => sentence({ Box, Text }, text, { weight: 'semibold' })
    const parts: Record<Section, () => RenderElement[] | Promise<RenderElement[]>> = {
      commands: async () =>
        groupsOf(await $.command.list()).map(group => (
          <Box flexDirection="column" alignItems="flex-end" rowGap="xs">
            {title(group.title)}
            {group.commands.map(({ name, what }) => (
              <Box flexDirection="row-reverse" columnGap="sm" alignItems="center">
                <Box flexShrink={0}>
                  <Button key={`command:${name}`} label={`/${name}`} onPress={() => write($, `/${name} `)} />
                </Box>
                {words(what, true)}
              </Box>
            ))}
          </Box>
        )),
      words: () =>
        appWords.map(group => (
          <Box flexDirection="column" alignItems="flex-end" rowGap="xs">
            {title(group.title)}
            {group.words.map(({ en, ar, what }) => (
              <Box flexDirection="column" alignItems="flex-end">
                <Box flexDirection="row-reverse" columnGap="sm" flexWrap="wrap">
                  <Text weight="medium">{en}</Text>
                  {words(ar)}
                </Box>
                {what !== undefined && words(what, true)}
              </Box>
            ))}
          </Box>
        )),
      language: () => [
        <Box flexDirection="row-reverse" columnGap="sm">
          {panel.languages.map(({ label, args }) => (
            <Button key={args} label={label} onPress={() => write($, `/config ${args}`)} />
          ))}
        </Box>,
        ...[askingWords, briefWords].flatMap(option => [
          title(option.title),
          words(option.about, true),
          <Button key={option.command} label={`/${option.command}`} onPress={() => write($, `/${option.command}`)} />,
        ]),
      ],
    }

    return (
      <Box flexDirection="column" alignItems="flex-end" rowGap="md" width="100%">
        {own(modeNames, mode) !== undefined && words(`${panel.mode}: ${own(modeNames, mode)}`)}
        <Box flexDirection="row-reverse" flexWrap="wrap" columnGap="sm">
          {(Object.keys(panel.sections) as Section[]).map(name => (
            <Button
              key={`section:${name}`}
              label={panel.sections[name]}
              variant={name === section ? 'primary' : 'secondary'}
              onPress={() => update($, shown, () => name)}
            />
          ))}
        </Box>
        {words(panel.about[section], true)}
        {await parts[section]()}
      </Box>
    )
  })
}
