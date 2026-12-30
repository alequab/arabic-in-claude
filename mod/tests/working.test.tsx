import { describe, expect, test } from 'claude-code/testing'
import type { On, RenderPropsOf } from 'claude-code'

import { withoutMarks } from '../hooks/direction'
import { summaryOf } from '../hooks/working'

const AT = { plugin: 'arabic-ui', surface: 'desktop', component: 'Spinner' } as const
const PROPS = { word: 'Working', message: null, suffix: '…', mode: 'tool-use' } as const

/** Stands for the desktop app: draws the whole line, icon and time and all, with the words that it is given. */
const desktop = (on: On) => {
  const seen: RenderPropsOf['Spinner'][] = []
  on('ui.render', ($, e) => {
    if (e.component === 'Spinner') seen.push(e.props)
    const { Text } = $.ui.resolve(e)

    return <Text>engine</Text>
  })

  return seen
}

describe('working', () => {
  test("the app draws its own line, with Claude's icon, and gets the words in Arabic", async ($, on) => {
    const seen = desktop(on)
    const words = {
      Working: 'العمل جارٍ',
      Thinking: 'التفكير',
      'Reading lessons.md': 'قراءة lessons.md',
      'Searching files docs/*.md': 'البحث عن ملفات docs/*.md',
      'Ran a command': 'تشغيل أمر واحد',
      'Compacting session': 'ضغط المحادثة',
      'Loaded tools, used claude-in-chrome 2 times': 'تحميل الأدوات، استعمال claude-in-chrome مرتين',
    }
    for (const word of Object.keys(words)) {
      const line = await $.ui.mount({ ...AT, requestId: word, props: { ...PROPS, word } })
      expect((await line.findAll({ type: 'Text' })).map(one => one.text)).toEqual(['engine'])
    }

    expect(seen.map(one => withoutMarks(one.word))).toEqual(Object.values(words))
    // Dots after Arabic would land at its start.
    expect(seen.every(one => one.suffix === '')).toBe(true)
  })

  test("Claude's own words about a command stay in the line", async ($, on) => {
    const seen = desktop(on)
    await $.ui.mount({ ...AT, requestId: 'one', props: { ...PROPS, word: 'Reading the first notes from the app' } })

    expect(seen).toEqual([{ ...PROPS, word: 'Reading the first notes from the app' }])
  })

  test('a sum of finished steps is Arabic when the mod knows every part of it', async () => {
    expect(summaryOf('Ran a command')).toBe('تشغيل أمر واحد')
    expect(summaryOf('Running 2 commands')).toBe('تشغيل أمرين')
    expect(summaryOf('Ran 12 commands, compacted the session, read a file')).toBe('تشغيل 12 أمرًا، ضغط المحادثة، قراءة ملف واحد')
    expect(summaryOf('Read page.tsx, edited page.tsx, edited 3 files')).toBe('قراءة page.tsx، تعديل page.tsx، تعديل 3 ملفات')
    expect(summaryOf('Ran 2 commands, finished a background subagent')).toBe('تشغيل أمرين، انتهاء وكيل فرعي واحد في الخلفية')
    // As claude.ai/code draws them.
    expect(summaryOf('Loaded tools, used claude-in-chrome 2 times, listed 19 agents')).toBe('تحميل الأدوات، استعمال claude-in-chrome مرتين، عرض 19 وكيلًا')
    expect(summaryOf('Using claude-in-chrome: browser batch')).toBe('استعمال claude-in-chrome: browser batch')
    expect(summaryOf('Ran 2 commands (2 failed)')).toBe('تشغيل أمرين، فشلت خطوتان')
    expect(summaryOf('Ran a command, tried to use computer-use, 1 failed')).toBe('تشغيل أمر واحد، محاولة استعمال computer-use، فشلت خطوة واحدة')
    expect(summaryOf('Created notes.txt, read a file, searched code, and 2 more actions')).toBe('إنشاء notes.txt، قراءة ملف واحد، البحث في الشيفرة، وخطوتان أخريان')
    // A part can begin with و without being joined by it.
    expect(summaryOf('Ran 2 commands, received a notice')).toBe('تشغيل أمرين، وصول إشعار واحد')
    expect(summaryOf('Created a.ts and b.ts, ran skill /verify, compacted the session')).toBe('إنشاء a.ts وb.ts، استعمال المهارة /verify، ضغط المحادثة')
    expect(summaryOf('Ran 3 subagents, opened a page, captured page, waited')).toBe('تشغيل 3 وكلاء فرعيين، فتح صفحة، التقاط صورة للصفحة، الانتظار')
    // Claude's own words about a command stay as they are, also when they start like a sum.
    expect(summaryOf('Ran the tests, read a file')).toBeUndefined()
    expect(summaryOf('Read the first notes')).toBeUndefined()
    expect(summaryOf('Read everything')).toBeUndefined()
  })
})
