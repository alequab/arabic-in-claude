import { describe, expect, test } from 'claude-code/testing'

import { counted, finder, inLines, inParts, pluralForm } from '../hooks/phrase'

const files = {
  zero: 'لا ملفات',
  one: 'ملف واحد',
  two: 'ملفان',
  few: '{n} ملفات',
  many: '{n} ملفًا',
  other: '{n} ملف',
}

const find = finder([
  { en: '? for shortcuts', ar: '? للاختصارات' },
  { en: 'esc to interrupt', ar: 'للمقاطعة: esc' },
  { en: 'Press {key} again to exit', ar: 'للخروج: {key} مرة أخرى' },
  { en: '{name} enabled', ar: 'فُعّل {name}' },
  { en: 'Auto mode enabled', ar: 'فُعّل الوضع التلقائي' },
  { en: 'Found {n} files in {dir}', ar: 'وُجد {n} في {dir}', plural: { n: files } },
  { en: '{n} files, {n2} files', ar: '{n2} ثم {n}', plural: { n: files, n2: files } },
  { en: 'Cost (total): ${amount}', ar: 'التكلفة الكلية: ${amount}' },
])

describe('phrase', () => {
  test('a number takes its Arabic plural form', async () => {
    const forms = [0, 1, 2, 3, 10, 11, 99, 100, 101, 102, 103, 110, 111, 200].map(pluralForm)

    expect(forms).toEqual([
      'zero', 'one', 'two', 'few', 'few', 'many', 'many', 'other', 'other', 'other', 'few', 'few', 'many', 'other',
    ])
    expect(counted(files, 5)).toBe('5 ملفات')
    expect(counted(files, 2)).toBe('ملفان')
  })

  test('a whole text is found, and nothing else is', async () => {
    expect(find('? for shortcuts')).toBe('? للاختصارات')
    expect(find('? for shortcut')).toBeUndefined()
    expect(find('say ? for shortcuts')).toBeUndefined()
  })

  test('a part that changes is kept as it is', async () => {
    expect(find('Press Ctrl-C again to exit')).toBe('للخروج: Ctrl-C مرة أخرى')
    expect(find('Cost (total): $0.42')).toBe('التكلفة الكلية: $0.42')
  })

  test('the phrase with the most fixed text wins', async () => {
    expect(find('Auto mode enabled')).toBe('فُعّل الوضع التلقائي')
    expect(find('Vim enabled')).toBe('فُعّل Vim')
  })

  test('numbers are counted in Arabic, in any order', async () => {
    expect(find('Found 3 files in C:\\Work')).toBe('وُجد 3 ملفات في C:\\Work')
    expect(find('Found 1,200 files in src')).toBe('وُجد 1,200 ملف في src')
    expect(find('1 files, 12 files')).toBe('12 ملفًا ثم ملف واحد')
  })

  test('a value that looks like a replacement pattern is safe', async () => {
    expect(find("Press $& again to exit")).toBe('للخروج: $& مرة أخرى')
  })

  test('a line is put into Arabic part by part', async () => {
    expect(inParts('? for shortcuts · esc to interrupt', find)).toBe('? للاختصارات · للمقاطعة: esc')
    expect(inParts('? for shortcuts · new thing', find)).toBe('? للاختصارات · new thing')
    expect(inParts('new thing', find)).toBeUndefined()
    expect(inParts(' Auto mode enabled ', find)).toBe(' فُعّل الوضع التلقائي ')
  })

  test('a part that changes does not take in the next part of the line', async () => {
    const retry = finder([
      { en: 'Retrying in {time}', ar: 'تُعاد المحاولة بعد {time}' },
      { en: 'attempt {n}/{n2}', ar: 'المحاولة {n} من {n2}' },
      { en: 'Too long · it failed: {reason}', ar: 'أطول من الحد · فشل: {reason}' },
    ])

    expect(inParts('Retrying in 5s · attempt 2/10', retry)).toBe('تُعاد المحاولة بعد 5s · المحاولة 2 من 10')
    expect(inParts('Too long · it failed: no answer · 529', retry)).toBe('أطول من الحد · فشل: no answer · 529')
  })

  test('printed lines keep their indent and the lines with no Arabic', async () => {
    expect(inLines('Title\n  Auto mode enabled\n\nend', find)).toBe('Title\n  فُعّل الوضع التلقائي\n\nend')
    expect(inLines('Title\nend', find)).toBeUndefined()
    // A part that changes stays on its own line, so it can't swallow the lines after it.
    expect(inLines('Found 3 files in src\nAuto mode enabled', find)).toBe('وُجد 3 ملفات في src\nفُعّل الوضع التلقائي')
  })

  test('colours stay around the words that they colour', async () => {
    const line = '\u001b[38;2;1;2;3m⛁ ⛶ \u001b[39m  \u001b[1mAuto mode enabled\u001b[22m  x'

    expect(inLines(`one\n${line}`, find)).toBe(
      'one\n\u001b[38;2;1;2;3m⛁ ⛶ \u001b[39m  \u001b[1mفُعّل الوضع التلقائي\u001b[22m  x',
    )
  })
})
