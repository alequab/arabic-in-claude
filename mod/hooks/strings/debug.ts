/** The places that a text comes from, by the name that the mod API gives them. */
export const places = {
  Spinner: 'سطر العمل',
  TurnDuration: 'سطر ختام الرد',
  ToolGroup: 'ملخّص الأدوات',
  ToolUse: 'سطر أداة',
  ToolResult: 'نتيجة أداة',
  ToolProgress: 'تقدّم أداة',
  CommandOutput: 'مخرجات أمر',
  UserMessage: 'إشعار مهمة',
  AssistantMessage: 'رسالة خطأ',
  Ask: 'طلب إذن',
  InfoNotice: 'إشعار تحت الشعار',
  PromptHint: 'السطر تحت مربع الكتابة',
  SessionMode: 'وضع العرض',
  'command.describe': 'قائمة الأوامر',
  'config.describe': 'صفحة الإعدادات',
  'ui.tip': 'نصيحة',
  'ui.offer': 'تلميح قصير',
  'ui.open': 'عنوان لوحة',
  'ui.status': 'سطر الحالة',
  'ui.toast': 'إشعار عابر',
  'ui.log': 'سطر في المحادثة',
} as const

/** `/arabic-debug`: the texts that the mod was given, and how each one appears. */
export const debugWords = {
  command: 'arabic-debug',
  description: 'فحص الكلمات: ما تُرجم وما بقي بالإنجليزية، وكيف يظهر',
  hint: 'نص للفحص، اختياري',
  title: 'فحص الكلمات',
  opened: 'فُتحت لوحة فحص الكلمات بجانب المحادثة.',
  about: 'آخر النصوص التي وصلت إلى الإضافة في هذه الجلسة، وترجمتها كما تظهر. الأحدث أولًا.',
  filters: { missing: 'بلا ترجمة', all: 'الكل' },
  none: 'بلا ترجمة',
  empty: 'لا نصوص هنا بعد. تظهر حين يعرض Claude Code شيئًا في المحادثة.',
  allArabic: 'لا نص بلا ترجمة حتى الآن.',
  copy: 'نسخ التقرير',
  copied: 'نُسخ التقرير. قد تكون فيه أسماء ملفات، فراجعه قبل إرساله.',
  failed: 'لم يُنسخ التقرير.',
  /** For one text that a person types after the command. */
  text: 'النص',
  arabic: 'الترجمة',
  place: 'المكان',
  unknown: 'لا ترجمة لهذا النص، فيبقى بالإنجليزية.',
  shown: 'كما يظهر',
  marks: 'علامات الاتجاه فيه',
  try: 'لفحص نص واحد:',
} as const

/** Raised with every release, together with `plugin.json`. `code/check.mjs` compares the two. */
export const version = '0.2.1'
