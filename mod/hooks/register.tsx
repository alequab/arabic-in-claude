import type { Register } from 'claude-code'

import { asking } from './asking'
import { builtins } from './builtins'
import { debug } from './debug'
import { helps } from './help'
import { menus } from './menus'
import { messages } from './messages'
import { rows } from './rows'
import { screen } from './screen'
import { working } from './working'

export const register: Register = on => {
  menus(on)
  helps(on)
  debug(on)
  asking(on)
  screen(on)
  working(on)
  rows(on)
  builtins(on)
  messages(on)
}
