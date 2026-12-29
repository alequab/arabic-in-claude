import type { Phrase, Plural } from './types'

const lines: Plural = { zero: 'لا سطور', one: 'سطر واحد', two: 'سطران', few: '{n} سطور', many: '{n} سطرًا', other: '{n} سطر' }
const files: Plural = { zero: 'لا ملفات', one: 'ملف واحد', two: 'ملفان', few: '{n} ملفات', many: '{n} ملفًا', other: '{n} ملف' }
const searches: Plural = { zero: 'لا عمليات بحث', one: 'عملية بحث واحدة', two: 'عمليتا بحث', few: '{n} عمليات بحث', many: '{n} عملية بحث', other: '{n} عملية بحث' }
const matches: Plural = { zero: 'لا نتائج مطابقة', one: 'نتيجة مطابقة واحدة', two: 'نتيجتان مطابقتان', few: '{n} نتائج مطابقة', many: '{n} نتيجة مطابقة', other: '{n} نتيجة مطابقة' }

/** Counted things in the nominative, for a line that the hook writes itself. */
export const resultWords: { lines: Plural; files: Plural; searches: Plural; matches: Plural } = { lines, files, searches, matches }

const readLines: Plural = { zero: 'لم يُقرأ أي سطر', one: 'قُرئ سطر واحد', two: 'قُرئ سطران', few: 'قُرئت {n} سطور', many: 'قُرئ {n} سطرًا', other: 'قُرئ {n} سطر' }
const wroteLines: Plural = { zero: 'لم يُكتب أي سطر', one: 'كُتب سطر واحد', two: 'كُتب سطران', few: 'كُتبت {n} سطور', many: 'كُتب {n} سطرًا', other: 'كُتب {n} سطر' }
const addedLines: Plural = { zero: 'لم يُضف أي سطر', one: 'أُضيف سطر واحد', two: 'أُضيف سطران', few: 'أُضيفت {n} سطور', many: 'أُضيف {n} سطرًا', other: 'أُضيف {n} سطر' }
const removedLines: Plural = { zero: 'لم يُحذف أي سطر', one: 'حُذف سطر واحد', two: 'حُذف سطران', few: 'حُذفت {n} سطور', many: 'حُذف {n} سطرًا', other: 'حُذف {n} سطر' }
const foundFiles: Plural = { zero: 'لم يُعثر على ملفات', one: 'عُثر على ملف واحد', two: 'عُثر على ملفين', few: 'عُثر على {n} ملفات', many: 'عُثر على {n} ملفًا', other: 'عُثر على {n} ملف' }
const didSearches: Plural = { zero: 'لم يُجرَ أي بحث', one: 'أُجري بحث واحد', two: 'أُجري بحثان', few: 'أُجريت {n} عمليات بحث', many: 'أُجريت {n} عملية بحث', other: 'أُجريت {n} عملية بحث' }

const foundFile: readonly Phrase[] = [
  { en: 'Found {n} files', ar: '{n}', plural: { n: foundFiles } },
  { en: 'Found {n} file', ar: '{n}', plural: { n: foundFiles } },
  { en: 'No files found', ar: 'لم يُعثر على ملفات' },
  { en: 'No matches found', ar: 'لا نتائج مطابقة' },
]

const shell: readonly Phrase[] = [
  { en: '(No output)', ar: 'بلا مخرجات' },
  { en: 'Done', ar: 'انتهى' },
  { en: 'Running in the background ({key} to manage)', ar: 'يعمل في الخلفية · للإدارة: {key}' },
  { en: '(file diff unavailable for this command)', ar: 'فروق الملفات غير متاحة لهذا الأمر' },
  { en: 'Error: Exit code {n}', ar: 'خطأ: رمز الخروج {n}' },
]

const agent: readonly Phrase[] = [
  { en: 'Backgrounded agent', ar: 'وكيل في الخلفية' },
]

/** The short lines under a tool call, by tool name. `*` holds the lines that any tool may show. */
export const results: Record<string, readonly Phrase[]> = {
  '*': [
    { en: 'Interrupted · What should Claude do instead?', ar: 'أُوقف العمل · ما المطلوب من Claude بدلًا من ذلك؟' },
    { en: 'Interrupted', ar: 'أُوقف العمل' },
    { en: '({key} to expand)', ar: 'للتوسيع: {key}' },
  ],
  Read: [
    { en: 'Read {n} lines', ar: '{n}', plural: { n: readLines } },
    { en: 'Read {n} line', ar: '{n}', plural: { n: readLines } },
  ],
  Write: [
    { en: 'Wrote {n} lines to {file}', ar: '{n} في {file}', plural: { n: wroteLines } },
    { en: 'Wrote {n} line to {file}', ar: '{n} في {file}', plural: { n: wroteLines } },
    { en: 'Rejected write to {file}', ar: 'رُفضت كتابة {file}' },
  ],
  Edit: [
    { en: 'Added {n} line, removed {n2} line', ar: '{n}، و{n2}', plural: { n: addedLines, n2: removedLines } },
    { en: 'Added {n} line, removed {n2} lines', ar: '{n}، و{n2}', plural: { n: addedLines, n2: removedLines } },
    { en: 'Added {n} lines, removed {n2} line', ar: '{n}، و{n2}', plural: { n: addedLines, n2: removedLines } },
    { en: 'Added {n} lines, removed {n2} lines', ar: '{n}، و{n2}', plural: { n: addedLines, n2: removedLines } },
    { en: 'Rejected update to {file}', ar: 'رُفض تعديل {file}' },
  ],
  Glob: foundFile,
  Grep: foundFile,
  Bash: shell,
  PowerShell: shell,
  Agent: agent,
  Task: agent,
  WebSearch: [
    { en: 'Did no searches', ar: 'لم يُجرَ أي بحث' },
    { en: 'Did {n} searches in {time}', ar: '{n} في {time}', plural: { n: didSearches } },
    { en: 'Did {n} search in {time}', ar: '{n} في {time}', plural: { n: didSearches } },
  ],
  WebFetch: [
    { en: 'Error: Unable to verify if domain {domain} is safe to fetch. This may be due to network restrictions or enterprise security policies blocking claude.ai.', ar: 'خطأ: تعذّر التحقق من أمان جلب النطاق {domain}. قد يكون السبب قيودًا في الشبكة أو سياسات أمان لجهة العمل تمنع claude.ai.' },
    { en: 'Received {size} ({n} {status})', ar: 'وصل {size}، والرمز {n} {status}' },
    { en: 'Received {size}', ar: 'وصل {size}' },
  ],
}
