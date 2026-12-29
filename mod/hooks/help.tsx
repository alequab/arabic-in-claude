import { atom, read, update } from 'claude-code'
import type { CommandInfo, EngineInterface, On, RenderElement } from 'claude-code'

import type { Section } from '../types'
import { own } from './phrase'
import { appWords } from './strings/app'
import { commands } from './strings/commands'
import { help } from './strings/help'
import { panel } from './strings/panel'
import { modeNames } from './strings/phrases'
import { sentence } from './words'

type Group = { title: string; commands: readonly { name: string; what: string }[] }

/**
 * The commands that this session has, by what they are for.
 * A built-in command in no group is one that Claude Code keeps for itself, so only a person's own ones follow.
 */
const groupsOf = (list: readonly CommandInfo[]): Group[] => {
  const has = new Map(list.map(command => [command.name, command.description]))
  const theirs = [...has.keys()].filter(name => own(commands, name) === undefined && name !== help.app.command)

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

/** The Arabic `/help` page. The apps get it without the keys, which are the terminal's. */
const helpPage = (list: readonly CommandInfo[], isApp = false): string => {
  const section = (title: string, rows: readonly string[]) => [`**${title}**`, rows.join('\n')]

  return [
    `**${help.title}**`,
    (isApp ? help.app : help).intro.join('\n'),
    ...groupsOf(list).flatMap(group => section(group.title, group.commands.map(({ name, what }) => row(`/${name}`, what)))),
    ...section(help.tipsTitle, help.tips.map(({ key, what }) => row(key, what))),
    ...(isApp ? [] : section(help.keysTitle, help.keys.map(({ key, what }) => row(key, what)))),
    (isApp ? help.app : help).footer.join('\n'),
  ].join('\n\n')
}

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

    return next(e)
  })

  on('session.attach', async ($, e, next) => {
    if ((await $.store.get(TOLD)) !== true) {
      await $.store.set(TOLD, true)
      $.ui.toast(panel.told)
    }

    return next(e)
  })

  on('command.run', { command: help.app.command }, async $ => {
    const { isPlaced } = await $.ui.open({ id: PANEL, title: panel.title })

    // An app with no room for a panel, such as a phone, prints the page.
    return { text: isPlaced ? panel.opened : helpPage(await $.command.list(), true), isTextDisplayOnly: true }
  })

  on('ui.render', { component: 'Pane', requestId: PANEL }, async ($, e) => {
    const { Box, Text, Button } = $.ui.resolve(e)
    if (e.props.placement === 'widget') return <Text>{panel.title}</Text>
    const section = await read($, shown)
    const { value: mode = '' } = await $.state.get({ plugin: 'engine', key: 'mode' })

    const words = (text: string, isDim = false) => sentence({ Box, Text }, text, isDim ? { dimColor: true } : {})
    const title = (text: string) => (
      <Text dir="rtl" weight="semibold">
        {text}
      </Text>
    )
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
