import { describe, expect, test } from 'claude-code/testing'

import { fromRight, withoutMarks } from '../hooks/direction'

/** The marks as something that can be read: `>` opens a part from the right, `[ ]` stand around a line, `( )` around a name. */
const shown = (text: string, isTerminal = false) =>
  fromRight(text, isTerminal)
    .replaceAll('\u061c\u200f', '>')
    .replaceAll('\u2067', '[')
    .replace(/\u2066([^\u2066-\u2069]*)\u2069/g, '($1)')
    .replaceAll('\u2069', ']')
    .replaceAll('\u200e', '<')

describe('direction', () => {
  test('an Arabic paragraph that opens with a name reads from the right', async () => {
    expect(shown('Claude Code برنامج من Anthropic.')).toBe('>[(Claude Code) برنامج من (Anthropic).]')
    expect(shown('README.md: ملف الشرح')).toBe('>[(README.md): ملف الشرح]')
  })

  test('numbers with units, dates, paths and names in a row keep their order', async () => {
    expect(shown('السعر 12.5 USD في 2026-12-29')).toBe('>[السعر (12.5 USD) في (2026-12-29)]')
    expect(shown('مثل Bosch، Moulinex و C++ و src/')).toBe('>[مثل (Bosch)، (Moulinex) و (C++) و (src/)]')
    expect(shown('في 3 ملفات')).toBe('>[في 3 ملفات]')
  })

  test('a message in another language stays as it is, also around an Arabic word', async () => {
    for (const text of ['Hello world', 'The word «مودع» means repository here', '```\nنص\n```']) expect(fromRight(text)).toBe(text)
    // Its first letter would turn the whole paragraph around.
    expect(shown('«مودع» is the word for a repository')).toBe('<«مودع» is the word for a repository')
  })

  test('code, addresses and the goals of links are never touched', async () => {
    const text = [
      'شغّل `npm install --save` ثم اقرأ [الدليل](docs/a.md) و[README.md](README.md) على https://example.com/a?b=1.',
      '',
      '```sh',
      'cd مجلد && npm install',
      '```',
      '',
      '    نص بمسافات من أول السطر',
      '',
      'البريد me@example.com والوسم <kbd>Enter</kbd> هنا',
    ].join('\n')
    const drawn = fromRight(text)

    for (const kept of ['`npm install --save`', '](docs/a.md)', '[README.md](README.md)', ' https://example.com/a?b=1.', 'cd مجلد && npm install\n', '\n    نص بمسافات من أول السطر\n', ' me@example.com ', '<kbd>', '</kbd>']) {
      expect(drawn).toContain(kept)
    }
  })

  test('a list takes the side of its items, not of its first letter', async () => {
    expect(shown('1. **Google:** مشروع جديد\n2. **للسياسة:** صفحة\n3. README.md')).toBe(
      '1. **>[(Google):** مشروع جديد]\n2. **>[للسياسة:** صفحة]\n3. >(README.md)',
    )
    expect(shown('- one item here\n- عنصر بالعربية\n- another item here')).toBe(
      '- one item here\n- [عنصر بالعربية]\n- another item here',
    )
    expect(shown('- [x] GitHub جاهز\n\n  > VS Code كذلك')).toBe('- [x] >[(GitHub) جاهز]\n\n  > >[(VS Code) كذلك]')
  })

  test('a table reads from the right cell by cell', async () => {
    expect(shown('| File | الوصف |\n|---|:-:|\n| a \\| b | قيمة |')).toBe('| >(File) | >[الوصف] |\n|---|:-:|\n| >(a \\| b) | >[قيمة] |')
  })

  test('a heading of a name stands on the side of the Arabic under it', async () => {
    expect(shown('## README.md\n\nهذا الملف يشرح كل شيء')).toBe('## >(README.md)\n\n>[هذا الملف يشرح كل شيء]')
  })

  test('bold and italic text stays bold and italic', async () => {
    // Markdown sees no bold where a mark stands between the stars and a sign, so the mark goes inside.
    expect(shown('**«مهم»** اقرأ هذا')).toBe('**>[«مهم»** اقرأ هذا]')
    expect(shown('اقرأ **هذا**')).toBe('>[اقرأ **هذا]**')
    expect(shown('استعمل GitHub**«هنا»**')).toBe('>[استعمل (GitHub)**«هنا»]**')
  })

  test('without the marks the text is the same, in the terminal too', async () => {
    const text = 'سطر أول  \nReact سطر ثانٍ\\\nثالث\n\n> * `a` **b** _c_ ~~د~~ (GitHub)\n\n| ا |\n|-|\n| B | C |\n\n***\n#\n<div>\nنص\n</div>'
    for (const isTerminal of [false, true]) expect(withoutMarks(fromRight(text, isTerminal))).toBe(text)
  })

  test('the terminal gets only the marks that it can hide', async () => {
    const drawn = fromRight('Claude Code برنامج من Anthropic', true)

    expect(drawn).toMatch(/^\u200f/)
    expect(drawn).not.toMatch(/[\u061c\u2066-\u2069]/)
  })

  test('a command or an error in English does not turn an Arabic sentence around', async () => {
    expect(shown('شغّل npm install')).toBe('>[شغّل (npm install)]')
    expect(shown('الخطأ x is not a function هنا')).toBe('>[الخطأ (x is not a function) هنا]')
    // In a list of another language the item keeps the order of its own language.
    expect(shown('- one item is here\n- حفظ means save')).toBe('- one item is here\n- <حفظ means save')
  })

  test('signs, amounts and ranges stay on their side of the number', async () => {
    expect(shown('بنسبة 50% أو $5 أو -5 درجات')).toBe('>[بنسبة (50%) أو ($5) أو (-5) درجات]')
    expect(shown('من 5–10 دقائق بالإصدار ^22.0.0')).toBe('>[من (5–10) دقائق بالإصدار (^22.0.0)]')
    expect(shown('الساعة 10:30 لعدد 1,250')).toBe('>[الساعة 10:30 لعدد 1,250]')
  })

  test('names with a sign between them, calls and quotations keep their order', async () => {
    expect(shown('غيّرت `a` → `b` ثم Ctrl + C')).toBe('>[غيّرت (`a` → `b`) ثم (Ctrl + C)]')
    expect(shown('الدالة foo(a, b) والخطأ TypeError: x is not a function هنا')).toBe(
      '>[الدالة (foo(a, b)) والخطأ (TypeError: x is not a function) هنا]',
    )
    expect(shown('الرسالة "Hello, how are you?" هنا')).toBe('>[الرسالة "(Hello, how are you?)" هنا]')
    expect(shown('الاسم Claude&nbsp;Code والشركة AT&amp;T')).toBe('>[الاسم (Claude&nbsp;Code) والشركة (AT&amp;T)]')
  })

  test('an address never touches a mark, and its last slash stays with it', async () => {
    expect(shown('الموقع: https://a.com/b')).toBe('>[الموقع: https://a.com/b')
    expect(shown('اقرأ https://a.com/b/ الآن')).toBe('>[اقرأ( https://a.com/b/ )الآن]')
    // The marks that had no room come at the start of the next line.
    expect(fromRight('الموقع https://a.com/\nثم README')).toBe(
      '\u061c\u200f\u2067الموقع \u2066https://a.com/\n\u2069\u2069\u061c\u200f\u2067ثم \u2066README\u2069\u2069',
    )
    expect(shown('القناة [https://a.com] هنا')).toBe('>[القناة [https://a.com] هنا]')
  })

  test('letters written with signs, and links in links, stay whole', async () => {
    expect(shown('نص &lrm;`a`&lrm; \\*')).toBe('>[نص &lrm;(`a`)&lrm; \\*]')
    expect(shown('[![شارة](a.svg)](../LICENSE)')).toBe('>[[![شارة](a.svg)](../LICENSE)]')
    expect(shown('[الدليل](a_(b).md) و[README][name]\n\n[name]: docs/a.md')).toBe('>[[الدليل](a_(b).md) و([README][name])]\n\n[name]: docs/a.md')
    expect(shown('[نص على\nسطرين](docs/a.md)')).toBe('>[[نص على]\n>[سطرين](docs/a.md)]')
  })

  test('code that goes on over a line gets no marks', async () => {
    expect(shown('شغّل `npm\ninstall` الآن')).toBe('>[شغّل `npm\ninstall` ]>[الآن]')
  })

  test('HTML stays as it is, also right under Arabic and with empty lines in a comment', async () => {
    for (const html of ['<p align="center">\n  نص\n</p>', '<!--\n\n## نص\n-->', '  <div>\n  نص\n  </div>']) {
      expect(fromRight(`نص\n\n${html}`).endsWith(html)).toBe(true)
    }
    expect(shown('هذا نص\n</details>')).toBe('>[هذا نص]\n</details>')
  })

  test('code that only looks like something else gets no marks', async () => {
    expect(fromRight('    - عنصر')).toBe('    - عنصر')
    expect(shown('- عنصر\n\n      - كود\n\n  نص')).toBe('- >[عنصر]\n\n      - كود\n\n  >[نص]')
    // The second line does not end the block, and three signs with code after them open none.
    expect(fromRight('```\n> ```\nنص\n```')).toBe('```\n> ```\nنص\n```')
    expect(shown('```a``` نص')).toBe('>[(```a```) نص]')
  })

  test('a list goes on after code in it, and ends at a heading', async () => {
    expect(shown('1. ثبّت الأداة:\n   ```sh\n   npm i\n   ```\n2. README.md')).toBe('1. >[ثبّت الأداة:]\n   ```sh\n   npm i\n   ```\n2. >(README.md)')
    expect(shown('- one item is here\n## عنوان')).toBe('- one item is here\n## >[عنوان]')
    expect(shown('1. عنصر\n2.')).toBe('1. >[عنصر]\n2.')
  })

  test('a table right under a paragraph is a table', async () => {
    expect(shown('النتائج:\n| File | الحالة |\n|---|---|\n| a.ts | نجح |')).toBe('>[النتائج:]\n| >(File) | >[الحالة] |\n|---|---|\n| >(a.ts) | >[نجح] |')
    expect(shown('| الكلمة | Meaning here |\n|---|---|\n| مودع | the place where all the code is kept |')).toBe(
      '| <الكلمة | Meaning here |\n|---|---|\n| مودع | the place where all the code is kept |',
    )
    // No table: the rule has one cell.
    expect(shown('استعمل `a|b` هنا\n---')).toBe('>[استعمل (`a|b`) هنا]\n---')
  })

  test('Chinese around an Arabic word and Hebrew in an Arabic list keep their side', async () => {
    expect(fromRight('请用«مودع»这个词')).toBe('请用«مودع»这个词')
    expect(shown('- عنصر أول\n- שלום')).toBe('- >[عنصر أول]\n- >[שלום]')
    expect(shown('`نص` is the word for it')).toBe('<`نص` is the word for it')
  })

  test('long and strange lines take no time', async () => {
    const lines = ['نص README.md و`npm i` ', '_', '`a', '](', '[a](', '--', '~/', 'a@', '0', '|', '<a', '«a**', '- \n'].map(one => `نص ${one.repeat(20_000).slice(0, 20_000)}`)
    lines.push(`- نص\n${'\n'.repeat(20_000)}`, `| نص |\n${'-'.repeat(20_000)}x`)
    for (const line of lines) {
      const start = Date.now()
      fromRight(line)
      // A pattern that goes back over its text again and again needs minutes for these, and a busy computer a second.
      expect(Date.now() - start).toBeLessThan(5_000)
    }
  })
})
