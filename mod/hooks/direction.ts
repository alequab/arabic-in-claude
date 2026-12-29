/*
 * Arabic that reads from the right, in text that an app draws itself.
 *
 * The desktop app and VS Code take the direction of a paragraph, a list or a table from its first letter. So an Arabic
 * paragraph that opens with `README.md` is laid out from the left, its words out of order. Marks that take no room can say
 * the direction instead. They go into the drawing alone: the stored message and what Claude reads never hold them.
 */

/** What stands around a text to give it a direction. None of it takes room or is seen. */
type Marks = {
  /** Opens a part that reads from the right. It counts as an Arabic letter. */
  start: string
  /** Around the words of a line from the right. */
  right: readonly [open: string, close: string]
  /** Around a name or a number in Arabic, which keeps its own order. */
  left: readonly [open: string, close: string]
}

/** Some programs look for the first of the two starting marks, and some for the second. */
const APP: Marks = { start: '\u061c\u200f', right: ['\u2067', '\u2069'], left: ['\u2066', '\u2069'] }

/**
 * The terminal shows the stronger marks as "�", so it gets the two that count as a letter of each side. It also gives each
 * row its own direction by the row's first letter, and a name can come first in a row, so a name brings the mark along.
 */
const TERMINAL: Marks = { start: '\u200f', right: ['', ''], left: ['\u200f\u200e', '\u200e\u200f'] }

/** Counts as an English letter, for a line in another language that opens with an Arabic word. */
const FROM_LEFT = '\u200e'

/**
 * A text is read through a mask: a copy of the same length where each piece that is not prose is made of the signs below.
 * No text holds them, so what looks for words finds none in code, and a place in the mask is the same place in the text.
 */
const PIECE = '\ufdd0'
/** Not the first letter of a piece. A mark before it would become a part of the piece. */
const INSIDE = '\ufdd1'
/** One letter that is written with more, like `\*` or `&nbsp;`. */
const LETTER = '\ufdd2'
/** An address takes in whatever stands right after it. Only with `https://` can a mark stand right before it. */
const HTTP = '\ufdd3'
const ADDRESS = '\ufdd4'
/** A label like `[كذا]`. Its Arabic stays in the mask. */
const LABEL = '\ufdd5'

const NO_PROSE = new RegExp(
  [
    /\\[!-/:-@[-`{-~]|&#?\w{1,32};|~(?=[/\\])/, // Letters written with more than one, and the `~` of a path.
    /(?<!`)(?<ticks>`+)(?!`)[^]*?(?<!`)\k<ticks>(?!`)|\$\$[^$]+\$\$/, // Code and maths.
    /(?<address>(?<![a-zA-Z])(?:(?:https?|ftp):\/\/|www\.|mailto:)[^\s<]+|(?<![\w.+-])[\w.+-]+@[\w-]+\.[\w.-]+)/,
    /<[a-zA-Z/!?][^<>]*>/, // Tags.
    /(?<=\])\((?:[^()\\]|\\[^]|\((?:[^()\\]|\\[^])*\))*\)/, // Where a link goes.
    /\[[^[\]\n]*\](?!\()(?:\[[^[\]\n]*\])?/, // A link by its name, which is written elsewhere: `[text][name]`, `[name]`.
  ]
    .map(({ source }) => source)
    .join('|'),
  'g',
)
const ARABIC = /\p{Script=Arabic}/u

const maskOf = (text: string): string =>
  text.replace(NO_PROSE, (piece: string, ...found: unknown[]) => {
    const { address } = found.at(-1) as { address: string | undefined }
    // A label can hold an address: `[https://example.com]`.
    if (address !== undefined || /^\[.*(?::\/\/|www\.|@)/.test(piece)) return (/^h/.test(piece) ? HTTP : ADDRESS) + ADDRESS.repeat(piece.length - 1)
    if (piece.startsWith('[') && ARABIC.test(piece)) return LABEL + piece.slice(1).replace(/\P{Script=Arabic}/gu, one => INSIDE.repeat(one.length))
    // No mark can stand between a link's label and where it goes.
    const first = piece.startsWith('(') ? INSIDE : /^[\\&~]/.test(piece) ? LETTER : PIECE

    return first + INSIDE.repeat(piece.length - 1)
  })

const ARABIC_WORD = /\p{Script=Arabic}[\p{Script=Arabic}\p{M}]*/gu
/**
 * A word of another language. A capital or a dot makes it a name (`Claude`, `app.ts`), and names stand in Arabic too.
 * The second half is for writing without small letters, like Chinese.
 */
const OTHER_WORD =
  /(?<![\p{L}\p{N}_./\\@#-])\p{Ll}{2,}(?![\p{L}\p{N}_/\\@]|[.-]\p{L})|(?:(?![\p{Script=Arabic}\p{Script=Hebrew}])\p{Lo})+/gu

/** How much of the prose in a mask is Arabic, from 0 to 1. */
const shareOf = (mask: string): number => {
  const arabic = mask.match(ARABIC_WORD)?.length ?? 0

  return arabic === 0 ? 0 : arabic / (arabic + (mask.match(OTHER_WORD)?.length ?? 0))
}

const OPENS_ARABIC = /^[^\p{L}]*\p{Script=Arabic}/u

/**
 * Whether a part reads from the right: most of it is Arabic, or some of it is and it opens in Arabic, like `شغّل npm install`,
 * or stands in a message that is mostly Arabic.
 */
const isArabic = (mask: string, whole: number, canOpen = true): boolean => {
  const share = shareOf(mask)

  return share >= 0.5 || (share >= 0.25 && (whole >= 0.5 || (canOpen && OPENS_ARABIC.test(mask))))
}

/** A name, a path or a number with its unit: `Claude Code 2.1.358`, `/add-dir`, `src/app.ts`, `12.5 USD`, `f(x, y)`. */
const WORD = String.raw`(?<![$€£#@./\\+%^±≥≤${LETTER}-])[$€£#@./\\+%^±≥≤${LETTER}-]*[\p{Script=Latin}\d](?:(?:[\p{Script=Latin}\d\p{M}_./\\:+#@&%°'’$€£=–${LETTER}${INSIDE}-]|,(?=\d))*[\p{Script=Latin}\d%°+#/\\$€£])?(?:\([^()\n\p{Script=Arabic}]*\))?`
const NAME = String.raw`(?:${PIECE}${INSIDE}*|${WORD}(?::?[ \u00a0]${WORD})*)`
/** What keeps its own order in Arabic: a quotation, a link, an address, and names or code, also with a sign between them. */
const OWN_ORDER = new RegExp(
  [
    String.raw`(?<=[«“"])[^«»“”"\p{Script=Arabic}]+(?=[»”"])`,
    String.raw`!?\[[^[\]\p{Script=Arabic}]*\]${INSIDE}+`,
    `${HTTP}${ADDRESS}+`,
    String.raw`${NAME}(?: (?:[=&+<>→×≥≤]|[=-]>|&&|[=!<>]=) ${NAME})*`,
  ].join('|'),
  'gu',
)

/** A line with its mask. The mask has the end of the line too, which can be inside a piece. */
type Line = { kind: 'prose' | 'row' | 'as it is'; text: string; mask: string }

/** Whether signs of bold or italic can open and close it, by what stands at their two sides. The rules are Markdown's. */
const roleOf = (before: string, sign: string, after: string): { opens: boolean; closes: boolean } => {
  const [isSpaceBefore, isSpaceAfter] = [/(?:^|\s)$/.test(before), /^(?:\s|$)/.test(after)]
  const [isSignBefore, isSignAfter] = [/[\p{P}\p{S}]$/u.test(before), /^[\p{P}\p{S}]/u.test(after)]
  const opens = !isSpaceAfter && (!isSignAfter || isSpaceBefore || isSignBefore)
  const closes = !isSpaceBefore && (!isSignBefore || isSpaceAfter || isSignAfter)

  return sign === '_' ? { opens: opens && (!closes || isSignBefore), closes: closes && (!opens || isSignAfter) } : { opens, closes }
}

/** The signs around bold and italic text. In `snake_case` they are none. */
const BOLD = /(?<![\p{L}\p{N}])_+|_+(?![\p{L}\p{N}])|[*~]+/gu

/** Whether a mark at a place stays out of every piece. */
const isFree = ({ mask }: Line, at: number): boolean =>
  mask[at] !== INSIDE && mask[at] !== ADDRESS && mask[at - 1] !== ADDRESS

/** Whether a mark at a place, where it counts as a letter, also leaves bold text as it is. In bold text only its own signs matter. */
const canStand = (line: Line, at: number, isInBold: boolean): boolean => {
  const { text, mask } = line
  const [left = '', right = ''] = [mask[at - 1], mask[at]]
  if (!isFree(line, at)) return false
  if (!/[*_~]/.test(left + right)) return true
  let [from, to] = [at, at]
  if (/[*_~]/.test(left)) while (mask[from - 1] === left) from -= 1
  if (/[*_~]/.test(right)) while (mask[to] === right) to += 1
  const [before, after] = [text.slice(Math.max(0, from - 2), from), text.slice(to, to + 2)]

  const [first, firstNow] = [roleOf(before, left, text.slice(at, at + 2)), roleOf(before, left, 'x')]
  const [last, lastNow] = [roleOf(text.slice(Math.max(0, at - 2), at), right, after), roleOf('x', right, after)]

  return (
    (from === at || (first.opens === firstNow.opens && (isInBold || first.closes === firstNow.closes))) &&
    (to === at || (last.closes === lastNow.closes && (isInBold || last.opens === lastNow.opens)))
  )
}

/** The start of a line that belongs to Markdown: quotes, list marks, task boxes, a heading's signs, a footnote's name. */
const LINE_START = /^\s*(?:>\s*|(?:[-*+]|\d{1,9}[.)])(?:\s+|$)(?:\[[ xX]\]\s+)?|#{1,6}\s+|\[\^[^\]\s]*\]:\s*)*/

/**
 * Where the words of a line, or of a cell in it, start and end. Signs of bold and italic at the ends stay outside, where
 * Markdown wants them, and so does code that comes from the line before. The third number is where those signs start.
 */
const wordsOf = ({ text, mask }: Line, start = 0, stop = text.length): [from: number, to: number, first: number] => {
  const words = text.slice(start, stop).trimEnd()
  // A cell after the first `|` holds no lists or headings.
  const first = start > 0 ? start : (LINE_START.exec(words)?.[0].length ?? 0)
  let from = first
  let to = start + words.replace(/^[\s>]*#/.test(words) ? /\s#+$/ : /\\$/, '').length
  while (from < to && /[\s*_~\ufdd1]/.test(mask[from] ?? '')) from += 1
  while (to > from && /[\s*_~]/.test(mask[to - 1] ?? '')) to -= 1

  return [from, to, first]
}

/** Draws the lines of one part from the right. */
const drawer = (marks: Marks) => {
  /** Marks that had no room at the end of a line, after an address or in code. The next line starts with them. */
  let owed = ''

  /** A line, or a cell in it. In a list of another language it must not turn the whole list around. */
  return (line: Line, turns = true, start = 0, stop = line.text.length): string => {
    const { text, mask } = line
    const [from, to, before] = wordsOf(line, start, stop)
    const words = mask.slice(from, to)
    if (!/[\p{L}\p{N}]/u.test(text.slice(from, to))) return text.slice(start, stop)
    const isOther = !/[\p{Script=Arabic}\p{Script=Hebrew}]/u.test(words)
    const [open, close] = isOther ? marks.left : marks.right
    const isOpen = isFree(line, from)
    let drawn = ''
    let done = start
    const put = (at: number, mark: string) => {
      drawn += text.slice(done, at) + mark
      done = at
    }
    let [signs, counted] = [0, before]
    /** Goes from the left to the right only, so that a long line is read once. */
    const canPut = (at: number): boolean => {
      signs += mask.slice(counted, at).match(BOLD)?.length ?? 0
      counted = at

      return canStand(line, at, signs % 2 === 1)
    }
    if (isOpen) {
      put(from, owed + (turns ? marks.start : '') + open)
      owed = ''
    }
    for (const { 0: piece, index } of isOther ? [] : words.matchAll(OWN_ORDER)) {
      const [first, end] = [from + index, from + index + piece.length]
      if (piece.startsWith(HTTP)) {
        // The last `/` would move to the other side. A mark after it would be in the address, so the marks take in the spaces.
        if (text[end - 1] !== '/') continue
        if (end === to) {
          put(first, marks.left[0])
          owed = marks.left[1]
        } else if (first > from && text[first - 1] === ' ' && text[end] === ' ' && canPut(first - 1) && canPut(end + 1)) {
          put(first - 1, marks.left[0])
          put(end + 1, marks.left[1])
        }
      } else if (!/^[\d.,:\s]*$/.test(piece) && canPut(first) && canPut(end)) {
        put(first, marks.left[0])
        put(end, marks.left[1])
      }
    }
    if (isOpen && isFree(line, to)) put(to, close)
    else if (isOpen) owed += close
    // In the terminal the marks open nothing, and a row that starts with one of these would turn around.
    if (marks === TERMINAL) owed = ''

    return drawn + text.slice(done, stop)
  }
}

/** A line in another language that opens with an Arabic word, which would turn it around. */
const fromLeft = (line: Line, start = 0): string => {
  const { text, mask } = line
  const [from, to] = wordsOf(line, start)
  const opens = [text, mask].some(one => OPENS_ARABIC.test(one.slice(from, to)))

  return opens && isFree(line, from) ? text.slice(0, from) + FROM_LEFT + text.slice(from) : text
}

/** The cells of a row, each drawn like a line. */
const rowFromRight = (row: Line, draw: ReturnType<typeof drawer>): string => {
  let start = 0

  return row.mask
    .slice(0, row.text.length)
    .split('|')
    .map(({ length }) => {
      const cell = draw(row, true, start, start + length)
      start += length + 1

      return cell
    })
    .join('|')
}

const FENCE = /^[\s>]*(?:(?:[-*+]|\d{1,9}[.)])\s+)*(`{3,}(?!`)[^`]*$|~{3,})/
const ITEM = /^\s*(?:>\s?)*(?:[-*+]|\d{1,9}[.)])(?:\s|$)/
/** Only these items end a paragraph without an empty line. */
const NEW_ITEM = /^\s*(?:>\s?)*(?:[-*+]|1[.)])\s+\S/
const HEADING = /^ {0,3}(?:> ?)*#{1,6}\s/
/** Tags that open a part of HTML, which goes on to the next empty line. */
const HTML =
  /^<(?:[!?]|\/?(?:address|article|aside|blockquote|body|center|dd|details|dialog|div|dl|dt|figcaption|figure|footer|form|h[1-6]|head|header|hr|html|iframe|li|link|main|menu|nav|ol|p|pre|script|section|style|summary|table|tbody|td|textarea|tfoot|th|thead|title|tr|ul)(?:[\s/>]|$))/i
/** A line under a heading's words, or between two parts. */
const RULE = /^[\s>]*(?:=+|-+|[*_]{3,})\s*$/
const LINK_NAME = /^[\s>]*\[[^\]]+\]:\s*\S+\s*(?:["'(].*)?$/

const isBlank = (line = '') => /^[\s>]*$/.test(line)
const quotesOf = (line: string) => /^[\s>]*/.exec(line)?.[0].replace(/\s/g, '').length ?? 0
/** How far from the left a line starts, after its quotes. */
const indentOf = (line: string) => /^(?: {0,3}> ?)*(\s*)/.exec(line)?.[1]?.replace(/\t/g, '    ').length ?? 0

/** The same of an item's words. */
const wordsIndentOf = (item: string) => indentOf(item.replace(/(?:[-*+]|\d{1,9}[.)])(?=\s|$)/, mark => ' '.repeat(mark.length)))

const cellsOf = (row: string) =>
  row
    .replace(/^[\s>]*(?:(?:[-*+]|\d{1,9}[.)])\s+)?\|?/, '')
    .trimEnd()
    .replace(/(?<!\\)\|$/, '')
    .split(/(?<!\\)\|/)

/** How many lines from here are a table. */
const tableAt = (lines: string[], from: number): number => {
  const [row = '', rule = ''] = [lines[from], lines[from + 1]]
  if (!row.includes('|') || !rule.includes('-') || !/^[\s>|:-]+$/.test(rule)) return 0
  const rules = cellsOf(rule)
  if (rules.length !== cellsOf(row).length || !rules.every(cell => /^:?-+:?$/.test(cell.trim()))) return 0
  let end = from + 2
  while (lines[end]?.includes('|')) end += 1

  return end - from
}

/** How many lines from here stay as they are: code, HTML, the address of a link's name. */
const keptAt = (lines: string[], from: number, indent: number, isAfterBlank: boolean): number => {
  const line = lines[from] ?? ''
  const fence = FENCE.exec(line)?.[1]?.replace(/[^`~].*/s, '')
  let end = from + 1
  if (isAfterBlank && indentOf(line) >= indent + 4) return 1
  if (fence !== undefined) {
    const quotes = quotesOf(line)
    // Code in an item ends with the item, at a line that starts before the item's words.
    const inner = ITEM.test(line) ? wordsIndentOf(line) : indentOf(line) < indent ? 0 : indent
    for (; end < lines.length; end += 1) {
      const next = lines[end] ?? ''
      if (quotesOf(next) < quotes || (indentOf(next) < inner && !isBlank(next))) break
      const signs = next.replace(/^[\s>]*/, '').trimEnd()
      const isClose = signs.startsWith(fence) && signs === (fence[0] ?? '').repeat(signs.length)
      if (isClose && quotesOf(next) === quotes && indentOf(next) < inner + 4) return end + 1 - from
    }

    return end - from
  }
  const words = line.includes('<') ? line.replace(LINE_START, '') : ''
  if (HTML.test(words) || /^<[^<>]+>\s*$/.test(words)) {
    const quotes = quotesOf(line)
    // These hold empty lines too.
    const close = /^<(?:!(--)|(pre|script|style|textarea)\b)/i.exec(words)
    const last = close === null ? undefined : close[1] === undefined ? `</${close[2]?.toLowerCase()}>` : '-->'
    if (last === undefined) while (end < lines.length && !isBlank(lines[end]) && quotesOf(lines[end] ?? '') >= quotes) end += 1
    else while (end <= lines.length && !(lines[end - 1] ?? '').toLowerCase().includes(last)) end += 1

    return Math.min(end, lines.length) - from
  }

  return LINK_NAME.test(line) ? 1 : 0
}

/** Whether a line does not go on with the paragraph above it. */
const endsParagraph = (lines: string[], at: number): boolean => {
  const line = lines[at] ?? ''

  return (
    [HEADING, NEW_ITEM, FENCE].some(one => one.test(line)) ||
    isBlank(line) ||
    RULE.test(lines[at - 1] ?? '') ||
    (line.includes('<') && HTML.test(line.replace(/^[\s>]*/, ''))) ||
    quotesOf(line) > quotesOf(lines[at - 1] ?? '') ||
    tableAt(lines, at) > 0
  )
}

type Part = { kind: 'as it is' | 'heading' | 'list' | 'table' | 'paragraph'; lines: Line[] }

/** The parts of a Markdown text, line by line. Joined again they are the text. */
const partsOf = (text: string): Part[] => {
  const lines = text.split('\n')
  const parts: Part[] = []
  let i = 0
  /** Lines that Markdown reads as one text, so that code can go on from one to the next. */
  let run: Line[] = []
  const endRun = () => {
    if (run.length === 0) return
    const mask = maskOf(run.map(line => line.text).join('\n'))
    let at = 0
    for (const line of run) {
      line.mask = mask.slice(at, at + line.text.length + 1)
      at += line.text.length + 1
    }
    run = []
  }
  const start = (kind: Part['kind']) => {
    endRun()
    parts.push({ kind, lines: [] })
  }
  const add = (kind: Line['kind'], count = 1) => {
    if (kind !== 'prose') endRun()
    for (const end = i + count; i < end; i += 1) {
      const line: Line = { kind, text: lines[i] ?? '', mask: '' }
      if (kind === 'prose') run.push(line)
      if (kind === 'row') line.mask = line.text.split(/(?<!\\)(\|)/).map(maskOf).join('')
      parts.at(-1)?.lines.push(line)
    }
  }
  const addTable = (count: number) => {
    add('row')
    add('as it is')
    add('row', count - 2)
  }

  while (i < lines.length) {
    const line = lines[i] ?? ''
    if (isBlank(line)) {
      start('as it is')
      while (i < lines.length && isBlank(lines[i])) add('as it is')
      continue
    }
    const kept = keptAt(lines, i, 0, true)
    const table = tableAt(lines, i)
    if (kept > 0) {
      start('as it is')
      add('as it is', kept)
    } else if (HEADING.test(line)) {
      start('heading')
      add('prose')
    } else if (ITEM.test(line)) {
      start('list')
      let indent = 0
      let isAfterBlank = false
      do {
        const next = lines[i] ?? ''
        if (isBlank(next)) {
          isAfterBlank = true
          add('as it is')
          continue
        }
        const isItem = ITEM.test(next)
        const isOutside = !isItem && indentOf(next) < 2
        const keptHere: number = keptAt(lines, i, indent, isAfterBlank)
        const tableHere = tableAt(lines, i)
        if (isOutside && (isAfterBlank || keptHere > 0 || tableHere > 0 || HEADING.test(next) || RULE.test(next))) break
        // What comes four spaces after the words of an item is code. An item under an item moves its words.
        if (isItem && keptHere === 0) indent = wordsIndentOf(next)
        else if (isAfterBlank) indent = Math.min(indent, indentOf(next))
        isAfterBlank = keptHere > 0
        if (keptHere > 0) add('as it is', keptHere)
        else if (tableHere > 0) addTable(tableHere)
        else {
          if (isItem || quotesOf(next) > quotesOf(lines[i - 1] ?? '')) endRun()
          add('prose')
        }
      } while (i < lines.length)
    } else if (table > 0) {
      start('table')
      addTable(table)
    } else {
      start('paragraph')
      do add('prose')
      while (i < lines.length && !endsParagraph(lines, i))
    }
  }
  endRun()

  return parts
}

const proseOf = (parts: Part[]) => parts.flatMap(({ lines }) => lines.map(({ mask }) => mask)).join('\n')

const partFromRight = (part: Part, whole: number, marks: Marks): string[] => {
  const { kind, lines } = part
  const draw = drawer(marks)
  // A heading of a file's name over Arabic stands on their side too.
  const reads = isArabic(proseOf([part]), whole) || (kind === 'heading' && whole >= 0.5)

  return lines.map((line, i) => {
    if (line.kind === 'as it is') return line.text
    if (line.kind === 'row') return reads ? rowFromRight(line, draw) : i === 0 ? fromLeft(line, /^[\s>]*\|?/.exec(line.text)?.[0].length) : line.text
    if (reads) return draw(line)
    // An Arabic item keeps its order in a list of another language, and the list keeps its side.
    if (kind === 'list') return isArabic(line.mask, whole, false) ? draw(line, false) : fromLeft(line)

    return i === 0 ? fromLeft(line) : line.text
  })
}

/**
 * A Markdown text whose Arabic parts read from the right, and whose other parts stay as they were.
 * Code blocks, addresses and where links go are never touched. Without the marks it is the same text.
 */
export const fromRight = (text: string, isTerminal = false): string => {
  if (!ARABIC.test(text)) return text
  const parts = partsOf(text)
  const whole = shareOf(proseOf(parts))

  return parts.flatMap(part => partFromRight(part, whole, isTerminal ? TERMINAL : APP)).join('\n')
}

/** The text without the marks, as it was written. */
export const withoutMarks = (text: string): string => text.replace(/[\u061c\u200e\u200f\u2066-\u2069]/g, '')
