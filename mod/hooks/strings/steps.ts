import { counts } from './tools'
import type { Phrase, Plural } from './types'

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
  { en: 'Compacting session', ar: 'ضغط المحادثة' },
]

const created: Plural = { zero: 'لم يُنشأ أي ملف', one: 'إنشاء ملف واحد', two: 'إنشاء ملفين', few: 'إنشاء {n} ملفات', many: 'إنشاء {n} ملفًا', other: 'إنشاء {n} ملف' }
const viewed: Plural = { zero: 'لم يُعرض أي ملف', one: 'عرض ملف واحد', two: 'عرض ملفين', few: 'عرض {n} ملفات', many: 'عرض {n} ملفًا', other: 'عرض {n} ملف' }
const used: Plural = { zero: 'لم تُستعمل أي أداة', one: 'استعمال أداة واحدة', two: 'استعمال أداتين', few: 'استعمال {n} أدوات', many: 'استعمال {n} أداة', other: 'استعمال {n} أداة' }
const received: Plural = { zero: 'لم يصل أي إشعار', one: 'وصول إشعار واحد', two: 'وصول إشعارين', few: 'وصول {n} إشعارات', many: 'وصول {n} إشعارًا', other: 'وصول {n} إشعار' }
const finished: Plural = {
  zero: 'لم ينتهِ أي وكيل فرعي في الخلفية',
  one: 'انتهاء وكيل فرعي واحد في الخلفية',
  two: 'انتهاء وكيلين فرعيين في الخلفية',
  few: 'انتهاء {n} وكلاء فرعيين في الخلفية',
  many: 'انتهاء {n} وكيلًا فرعيًا في الخلفية',
  other: 'انتهاء {n} وكيل فرعي في الخلفية',
}

const subagents: Plural = {
  zero: 'لم يُشغَّل أي وكيل فرعي',
  one: 'تشغيل وكيل فرعي واحد',
  two: 'تشغيل وكيلين فرعيين',
  few: 'تشغيل {n} وكلاء فرعيين',
  many: 'تشغيل {n} وكيلًا فرعيًا',
  other: 'تشغيل {n} وكيل فرعي',
}
const listed: Plural = { zero: 'لم يُعرض أي وكيل', one: 'عرض وكيل واحد', two: 'عرض وكيلين', few: 'عرض {n} وكلاء', many: 'عرض {n} وكيلًا', other: 'عرض {n} وكيل' }
const more: Plural = {
  zero: 'ولا خطوة أخرى',
  one: 'وخطوة أخرى',
  two: 'وخطوتان أخريان',
  few: 'و{n} خطوات أخرى',
  many: 'و{n} خطوة أخرى',
  other: 'و{n} خطوة أخرى',
}

/** How often something was used, after its name. */
export const times: Plural = { zero: '0 مرة', one: 'مرة واحدة', two: 'مرتين', few: '{n} مرات', many: '{n} مرة', other: '{n} مرة' }

/** The parts that name a server, a skill or a file: `used claude-in-chrome 2 times`, `ran skill /verify`, `read a.ts`. */
export const deedsOn: Readonly<Record<string, string>> = {
  used: 'استعمال',
  'tried to use': 'محاولة استعمال',
  'ran skill': 'استعمال المهارة',
  read: 'قراءة',
  edited: 'تعديل',
  created: 'إنشاء',
}

/**
 * The parts of the line that sums up a run of steps in the desktop app, such as `Ran 2 commands, searched code`. From the app
 * and claude.ai/code as they draw it, and from public reports that quote it. The verb stands here in its past form, and
 * `running` gives the other one.
 */
export const deeds: readonly Phrase[] = [
  { en: 'ran a command', ar: counts.bash!.one },
  { en: 'ran {n} commands', ar: '{n}', plural: { n: counts.bash! } },
  { en: 'read a file', ar: counts.read!.one },
  { en: 'read {n} files', ar: '{n}', plural: { n: counts.read! } },
  { en: 'viewed a file', ar: viewed.one },
  { en: 'viewed {n} files', ar: '{n}', plural: { n: viewed } },
  { en: 'edited a file', ar: counts.edit!.one },
  { en: 'edited {n} files', ar: '{n}', plural: { n: counts.edit! } },
  { en: 'created a file', ar: created.one },
  { en: 'created {n} files', ar: '{n}', plural: { n: created } },
  { en: 'used a tool', ar: used.one },
  { en: 'used {n} tools', ar: '{n}', plural: { n: used } },
  { en: 'ran an agent', ar: counts.agent!.one },
  { en: 'ran {n} agents', ar: '{n}', plural: { n: counts.agent! } },
  { en: 'ran a subagent', ar: subagents.one },
  { en: 'ran {n} subagents', ar: '{n}', plural: { n: subagents } },
  { en: 'listed {n} agents', ar: '{n}', plural: { n: listed } },
  { en: 'messaged agent', ar: 'مراسلة وكيل' },
  { en: 'ran skill', ar: counts.skill!.one },
  { en: 'ran skill {n} times', ar: '{n}', plural: { n: counts.skill! } },
  { en: 'received a notice', ar: received.one },
  { en: 'received {n} notices', ar: '{n}', plural: { n: received } },
  { en: 'finished a background subagent', ar: finished.one },
  { en: 'finished {n} background subagents', ar: '{n}', plural: { n: finished } },
  { en: 'searched code', ar: 'البحث في الشيفرة' },
  { en: 'searched the web', ar: 'البحث في الويب' },
  { en: 'found files', ar: 'العثور على ملفات' },
  { en: 'loaded tools', ar: 'تحميل الأدوات' },
  { en: 'found no tools', ar: 'لم يُعثر على أدوات' },
  { en: 'opened a page', ar: 'فتح صفحة' },
  { en: 'captured page', ar: 'التقاط صورة للصفحة' },
  { en: 'resized browser', ar: 'تغيير حجم المتصفح' },
  { en: 'checked tabs', ar: 'عرض الصفحات المفتوحة' },
  { en: 'waited', ar: 'الانتظار' },
  { en: 'ran page script', ar: 'تشغيل برنامج نصي في الصفحة' },
  { en: 'asked to move this session to a folder', ar: 'طلب نقل الجلسة إلى مجلد' },
  { en: 'and {n} more actions', ar: '{n}', plural: { n: more } },
  { en: 'and {n} more action', ar: '{n}', plural: { n: more } },
  { en: 'proposed a plan', ar: 'اقتراح خطة' },
  { en: 'updated todos', ar: 'تحديث المهام' },
  { en: 'updated memory', ar: 'تحديث الذاكرة' },
  { en: 'compacted the session', ar: 'ضغط المحادثة' },
]

/** The verb of a step that still runs, and the one in `deeds`. */
export const running: Readonly<Record<string, string>> = {
  capturing: 'captured',
  checking: 'checked',
  compacting: 'compacted',
  creating: 'created',
  editing: 'edited',
  finding: 'found',
  finishing: 'finished',
  listing: 'listed',
  loading: 'loaded',
  messaging: 'messaged',
  opening: 'opened',
  proposing: 'proposed',
  reading: 'read',
  receiving: 'received',
  resizing: 'resized',
  running: 'ran',
  searching: 'searched',
  trying: 'tried',
  updating: 'updated',
  using: 'used',
  viewing: 'viewed',
  waiting: 'waited',
}
