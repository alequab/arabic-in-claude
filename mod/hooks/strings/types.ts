/** The Arabic of one slash command's row: the text after its name. */
export type CommandText = {
  description: string
  /** The dim hint after the name, such as `[اسم الملف]`. Left out, the hint stays as Claude Code wrote it. */
  hint?: string
}

/** The Arabic of one `/config` row. */
export type ConfigText = {
  label: string
  description?: string
}

/** The six Arabic plural forms, by `Intl.PluralRules('ar')`. `one` and `two` usually leave the number out. */
export type Plural = {
  zero: string
  one: string
  two: string
  few: string
  many: string
  other: string
}

/**
 * One text that Claude Code draws, and its Arabic.
 *
 * `{name}` stands for a part that changes (a file, a key, a time) and is kept as it is.
 * A name that starts with `n` (`{n}`, `{n2}`) stands for a whole number.
 *
 * { en: 'Press {key} again to exit', ar: 'للخروج: {key} مرة أخرى' }
 */
export type Phrase = {
  en: string
  ar: string
  /**
   * For a phrase that counts: the words that go where `{n}` stands in `ar`, by the number.
   *
   * { en: '{n} files', ar: '{n}', plural: { n: { zero: 'لا ملفات', one: 'ملف واحد', two: 'ملفان',
   *   few: '{n} ملفات', many: '{n} ملفًا', other: '{n} ملف' } } }
   */
  plural?: Record<string, Plural>
}
