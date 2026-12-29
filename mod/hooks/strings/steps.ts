/**
 * What the desktop app says a step is doing, as seen in the app (2.1.358, app 20.3155.2).
 *
 * `{name}` stands for one word without a space, such as a file. `{text}` can hold spaces. For a shell command the app
 * shows Claude's own description of it ("Reading the first notes"), so a text that could be one stays as it is.
 */
export const steps: readonly { en: string; ar: string }[] = [
  { en: 'Working', ar: 'العمل جارٍ' },
  { en: 'Thinking', ar: 'التفكير' },
  { en: 'Reading', ar: 'القراءة' },
  { en: 'Reading {name}', ar: 'قراءة' },
  { en: 'Writing', ar: 'الكتابة' },
  { en: 'Writing {name}', ar: 'كتابة' },
  { en: 'Creating {name}', ar: 'إنشاء' },
  { en: 'Editing', ar: 'التعديل' },
  { en: 'Editing {name}', ar: 'تعديل' },
  { en: 'Searching', ar: 'البحث' },
  { en: 'Searching {name}', ar: 'البحث عن' },
  { en: 'Searching files {name}', ar: 'البحث عن ملفات' },
  { en: 'Searching web {text}', ar: 'البحث في الويب' },
  { en: 'Running a command', ar: 'تشغيل أمر' },
  { en: 'Loading tools', ar: 'تحميل الأدوات' },
]
