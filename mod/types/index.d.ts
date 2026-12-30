/** The part of the Arabic panel that is open. */
export type Section = 'commands' | 'words' | 'language'

declare module 'claude-code' {
  interface PluginState {
    'arabic-ui': {
      section: Shaped<Section>
      opened: Shaped<string[]>
      debugFilter: Shaped<'missing' | 'all'>
      debugChanges: Shaped<number>
    }
  }
}
