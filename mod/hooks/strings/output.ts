import { errors } from './errors'
import type { Phrase, Plural } from './types'

/** English texts of one kind, each with its Arabic. */
type Pairs = readonly (readonly [en: string, ar: string])[]

/** The same phrase for each English form of a count (`1 skill`, `13 skills`). */
const counts = (english: readonly string[], ar: string, plural: Record<string, Plural>): Phrase[] => english.map(en => ({ en, ar, plural }))

const plugins: Plural = { zero: 'لا إضافات', one: 'إضافة واحدة', two: 'إضافتان', few: '{n} إضافات', many: '{n} إضافة', other: '{n} إضافة' }
const skills: Plural = { zero: 'لا مهارات', one: 'مهارة واحدة', two: 'مهارتان', few: '{n} مهارات', many: '{n} مهارة', other: '{n} مهارة' }
const agents: Plural = { zero: 'لا وكلاء', one: 'وكيل واحد', two: 'وكيلان', few: '{n} وكلاء', many: '{n} وكيلًا', other: '{n} وكيل' }
const hooks: Plural = { zero: 'لا خطاطيف', one: 'خطاف واحد', two: 'خطافان', few: '{n} خطاطيف', many: '{n} خطافًا', other: '{n} خطاف' }
const mcpServers: Plural = { zero: 'لا خوادم MCP من الإضافات', one: 'خادم MCP واحد من الإضافات', two: 'خادما MCP من الإضافات', few: '{n} خوادم MCP من الإضافات', many: '{n} خادم MCP من الإضافات', other: '{n} خادم MCP من الإضافات' }
const lspServers: Plural = { zero: 'لا خوادم LSP من الإضافات', one: 'خادم LSP واحد من الإضافات', two: 'خادما LSP من الإضافات', few: '{n} خوادم LSP من الإضافات', many: '{n} خادم LSP من الإضافات', other: '{n} خادم LSP من الإضافات' }
const memoryFiles: Plural = { zero: 'لا ملفات ذاكرة', one: 'ملف ذاكرة واحد', two: 'ملفا ذاكرة', few: '{n} ملفات ذاكرة', many: '{n} ملف ذاكرة', other: '{n} ملف ذاكرة' }
const characters: Plural = { zero: 'صفر', one: 'حرف واحد', two: 'حرفان', few: '{n} حروف', many: '{n} حرفًا', other: '{n} حرف' }
const charactersAfterOn: Plural = { ...characters, two: 'حرفين' }
const speed: Plural = { zero: 'صفرًا', one: 'سطرًا واحدًا', two: 'سطرين', few: '{n} سطور', many: '{n} سطرًا', other: '{n} سطر' }
const linesAdded: Plural = { zero: 'لم يُضف أي سطر', one: 'أُضيف سطر واحد', two: 'أُضيف سطران', few: 'أُضيفت {n} سطور', many: 'أُضيف {n} سطرًا', other: 'أُضيف {n} سطر' }
const linesRemoved: Plural = { zero: 'ولم يُحذف أي سطر', one: 'وحُذف سطر واحد', two: 'وحُذف سطران', few: 'وحُذفت {n} سطور', many: 'وحُذف {n} سطرًا', other: 'وحُذف {n} سطر' }
const requests: Plural = { zero: 'لا طلبات', one: 'طلب واحد', two: 'طلبان', few: '{n} طلبات', many: '{n} طلبًا', other: '{n} طلب' }
const misses: Plural = { zero: 'استُفيد منه في كل مرة', one: 'لم يُستفد منه مرة واحدة', two: 'لم يُستفد منه مرتين', few: 'لم يُستفد منه {n} مرات', many: 'لم يُستفد منه {n} مرة', other: 'لم يُستفد منه {n} مرة' }
const rebuilds: Plural = { zero: 'لا إعادة بناء متوقعة', one: 'أُعيد بناؤه مرة واحدة كما هو متوقع', two: 'أُعيد بناؤه مرتين كما هو متوقع', few: 'أُعيد بناؤه {n} مرات كما هو متوقع', many: 'أُعيد بناؤه {n} مرة كما هو متوقع', other: 'أُعيد بناؤه {n} مرة كما هو متوقع' }
const sessionsFound: Plural = { zero: 'لا جلسات تطابق', one: 'جلسة واحدة تطابق', two: 'جلستان تطابقان', few: '{n} جلسات تطابق', many: '{n} جلسة تطابق', other: '{n} جلسة تطابق' }
const skipped: Plural = { zero: 'لم يُتخطَّ أي ملف', one: 'تُخطّي ملف واحد', two: 'تُخطّي ملفان', few: 'تُخطّيت {n} ملفات', many: 'تُخطّي {n} ملفًا', other: 'تُخطّي {n} ملف' }
const failedFiles: Plural = { zero: 'لم يفشل أي ملف', one: 'فشل ملف واحد', two: 'فشل ملفان', few: 'فشلت {n} ملفات', many: 'فشل {n} ملفًا', other: 'فشل {n} ملف' }
const unrestored: Plural = { zero: 'لم تتعذّر استعادة أي ملف', one: 'تعذّرت استعادة ملف واحد', two: 'تعذّرت استعادة ملفين', few: 'تعذّرت استعادة {n} ملفات', many: 'تعذّرت استعادة {n} ملفًا', other: 'تعذّرت استعادة {n} ملف' }
const keptFiles: Plural = { zero: 'لم يبقَ أي ملف أُنشئ', one: 'بقي ملف واحد أُنشئ', two: 'بقي ملفان أُنشئا', few: 'بقيت {n} ملفات أُنشئت', many: 'بقي {n} ملفًا أُنشئ', other: 'بقي {n} ملف أُنشئ' }
const errorsFound: Plural = { zero: 'لا أخطاء', one: 'وُجد خطأ واحد', two: 'وُجد خطآن', few: 'وُجدت {n} أخطاء', many: 'وُجد {n} خطأً', other: 'وُجد {n} خطأ' }
const warningsFound: Plural = { zero: 'لا تحذيرات', one: 'وُجد تحذير واحد', two: 'وُجد تحذيران', few: 'وُجدت {n} تحذيرات', many: 'وُجد {n} تحذيرًا', other: 'وُجد {n} تحذير' }
const loadErrors: Plural = { zero: 'لا أخطاء في التحميل', one: 'خطأ واحد في التحميل', two: 'خطآن في التحميل', few: '{n} أخطاء في التحميل', many: '{n} خطأً في التحميل', other: '{n} خطأ في التحميل' }
const turnedOff: Plural = { zero: 'لم يُوقف أي خادم MCP', one: 'أُوقف خادم MCP واحد', two: 'أُوقف خادما MCP', few: 'أُوقفت {n} خوادم MCP', many: 'أُوقف {n} خادم MCP', other: 'أُوقف {n} خادم MCP' }
const turnedOn: Plural = { zero: 'لم يُشغَّل أي خادم MCP', one: 'شُغّل خادم MCP واحد', two: 'شُغّل خادما MCP', few: 'شُغّلت {n} خوادم MCP', many: 'شُغّل {n} خادم MCP', other: 'شُغّل {n} خادم MCP' }
const updatedMarkets: Plural = { zero: 'لم يُحدَّث أي متجر إضافات', one: 'حُدّث متجر إضافات واحد', two: 'حُدّث متجرا إضافات', few: 'حُدّثت {n} متاجر إضافات', many: 'حُدّث {n} متجر إضافات', other: 'حُدّث {n} متجر إضافات' }
const removedMarkets: Plural = { zero: 'لم يُحذف أي متجر إضافات', one: 'حُذف متجر إضافات واحد', two: 'حُذف متجرا إضافات', few: 'حُذفت {n} متاجر إضافات', many: 'حُذف {n} متجر إضافات', other: 'حُذف {n} متجر إضافات' }
const sessions: Plural = { zero: 'لا جلسات', one: 'جلسة واحدة', two: 'جلستان', few: '{n} جلسات', many: '{n} جلسة', other: '{n} جلسة' }
const servers: Plural = { zero: 'لا خوادم MCP', one: 'خادم MCP واحد', two: 'خادما MCP', few: '{n} خوادم MCP', many: '{n} خادم MCP', other: '{n} خادم MCP' }
const turnsSince: Plural = { zero: 'أقل من دور', one: 'دور واحد', two: 'دورين', few: '{n} أدوار', many: '{n} دورًا', other: '{n} دور' }
const columns: Plural = { zero: 'صفر أعمدة', one: 'عمود واحد', two: 'عمودين', few: '{n} أعمدة', many: '{n} عمودًا', other: '{n} عمود' }

/** The `/config` rows by their English label. The Arabic is the label in `config.ts`. */
const settings: Pairs = [
  ['Always deliver in this session', 'تسليم الرسائل دائمًا في هذه الجلسة'],
  ['Use custom API key', 'استعمال مفتاح API مخصّص'],
  ['Question auto-continue timeout', 'مهلة المتابعة دون جواب عن السؤال'],
  ['Auto-compact', 'ضغط المحادثة التلقائي'],
  ['Auto-compact window', 'حجم السياق قبل الضغط التلقائي'],
  ['Continue automatically at usage limit', 'المتابعة التلقائية بعد بلوغ حد الاستعمال'],
  ['Auto-install IDE extension', 'تثبيت إضافة بيئة التطوير تلقائيًا'],
  ['Auto-update channel', 'قناة التحديث التلقائي'],
  ['Claude in Chrome enabled by default', 'تشغيل Claude in Chrome افتراضيًا'],
  ['Messages from your other sessions', 'الرسائل من جلساتك الأخرى'],
  ['Dialog expiry', 'مهلة انتهاء نوافذ الحوار'],
  ['Auto-connect to IDE (external terminal)', 'الاتصال التلقائي ببيئة التطوير من طرفية خارجية'],
  ['Auto-scroll', 'التمرير التلقائي'],
  ['Project instructions', 'تعليمات المشروع'],
  ['Rewind code (checkpoints)', 'إرجاع الشيفرة: حفظ نقاط الرجوع'],
  ['Skip the /copy picker', 'تخطي قائمة الاختيار في /copy'],
  ['Copy on select', 'النسخ عند التحديد'],
  ['Open agents view by default', 'فتح عرض الوكلاء افتراضيًا'],
  ['Editor mode', 'وضع التحرير'],
  ['Show last response in external editor', 'عرض آخر رد في المحرر الخارجي'],
  ['Respect .gitignore in file picker', 'مراعاة ملف .gitignore في قائمة الملفات'],
  ['Idle compaction', 'ضغط المحادثة عند التوقف عن العمل'],
  ['Language', 'اللغة'],
  ['← opens agents', 'فتح عرض الوكلاء بالسهم ←'],
  ['Model', 'النموذج'],
  ['Local notifications', 'الإشعارات المحلية'],
  ['Output style', 'أسلوب الرد'],
  ['Default permission mode', 'وضع الأذونات الافتراضي'],
  ['Show PR status footer', 'عرض حال طلب السحب أسفل الشاشة'],
  ['Terminal progress bar', 'شريط التقدم في الطرفية'],
  ['Session recap', 'ملخّص الجلسة'],
  ['Reduce motion', 'تقليل الحركة'],
  ['Switch models when a message is flagged', 'تغيير النموذج حين تعترض وسائل الحماية على رسالة'],
  ['Theme', 'نسق الألوان'],
  ['Thinking mode', 'وضع التفكير'],
  ['Time format', 'صيغة الوقت'],
  ['Show tips', 'عرض النصائح'],
  ['Show turn duration', 'عرض مدة الرد'],
  ['Use auto mode during plan', 'استعمال الوضع التلقائي في وضع الخطة'],
  ['Verbose output', 'العرض المفصّل'],
  ['Ultracode keyword trigger', 'التشغيل بكلمة ultracode'],
  ['Dynamic workflow size', 'حجم سير العمل الديناميكي'],
  ['Dynamic workflows', 'سير العمل الديناميكي'],
  ['Worktree base ref', 'نقطة بدء شجرة العمل الجديدة'],
]

/** What each effort level does. */
const efforts: readonly (readonly [level: string, en: string, ar: string])[] = [
  ['low', 'Quick, straightforward implementation with minimal overhead', 'تنفيذ سريع ومباشر بأقل كلفة إضافية'],
  ['medium', 'Balanced approach with standard implementation and testing', 'توازن بين السرعة والعمق، بتنفيذ واختبار معتادين'],
  ['high', 'Comprehensive implementation with extensive testing and documentation', 'تنفيذ شامل مع اختبار وتوثيق واسعين'],
  ['xhigh', 'Deeper reasoning than high, just below maximum (on supported models)', 'تفكير أعمق من high ودون الحد الأقصى بقليل، في النماذج التي تدعمه'],
  ['max', 'Maximum capability with deepest reasoning. May use excessive tokens resulting in long response times or overthinking. Use sparingly for the hardest tasks.', 'أقصى قدرة وأعمق تفكير. قد يستهلك رموزًا كثيرة فيطول انتظار الرد أو يزيد التفكير على الحاجة. يلزم الاقتصاد في استعماله، وقصره على أصعب المهام.'],
]

/** Why fast mode is off. The reason stands alone or after `Fast mode unavailable: `. */
const fastReasons: Pairs = [
  ['Fast mode is currently unavailable', 'الوضع السريع غير متاح الآن'],
  ['Fast mode is not available on this provider', 'الوضع السريع غير متاح عند مزوّد الخدمة هذا'],
  ['Fast mode requires usage credits', 'يحتاج الوضع السريع إلى رصيد الاستعمال الإضافي'],
  ['Fast mode unavailable during evaluation. Please purchase credits.', 'الوضع السريع غير متاح في الاشتراك التجريبي. يلزم شراء رصيد.'],
  ['Fast mode has been disabled by your organization', 'أوقفت منظمتك الوضع السريع'],
  ['Fast mode has been disabled by your organization.', 'أوقفت منظمتك الوضع السريع.'],
  ['Fast mode needs Vertex region global, us or eu', 'يحتاج الوضع السريع إلى إحدى مناطق Vertex التالية: global أو us أو eu'],
  ['Fast mode unavailable due to network connectivity issues', 'الوضع السريع غير متاح بسبب مشكلة في الاتصال بالشبكة'],
  ['Fast mode is not available in the Agent SDK', 'الوضع السريع غير متاح في Agent SDK'],
]

/** What a change of the model does to fast mode. It stands after the change. */
const fastNotes: Pairs = [
  ['Fast mode ON', 'الوضع السريع مفعّل'],
  ['Fast mode OFF', 'الوضع السريع متوقف'],
  ['Standard speed on this model (fast mode setting is on)', 'السرعة المعتادة مع هذا النموذج، وإعداد الوضع السريع مفعّل'],
]

/** How `/model` names a model. */
const modelNames: Pairs = [
  ['{model}', '{model}'],
  ['`{model} (default)`', '`{model}`، وهو الافتراضي'],
  ['`Opus in plan mode, else Sonnet`', 'Opus في وضع الخطة وSonnet في غيره'],
]

/** The advice under "What's contributing to your usage?". Before each stands the share of the usage that it is about. */
const advice: Pairs = [
  ['Start fresh when you switch tasks · run /clear', 'بدء جلسة جديدة عند الانتقال إلى مهمة أخرى: /clear'],
  ['See what fills your context · run /context', 'عرض ما يشغل السياق: /context'],
  ['Compact before you step away · run /compact', 'ضغط المحادثة قبل التوقف عن العمل: /compact'],
  ['Run fewer sessions at once · up to {n} at once', 'تشغيل جلسات أقل في وقت واحد · بلغ عددها معًا {n}'],
  ['Review sessions active over many hours · whole sessions with requests in {n} or more separate hours', 'مراجعة الجلسات التي تمتد ساعات كثيرة · تُحسب الجلسة كلها إن توزعت طلباتها على ساعات متفرقة عددها {n} أو أكثر'],
  ['Check which model "{agent}" subagents use', 'التحقق من النموذج الذي يستعمله الوكلاء الفرعيون من نوع "{agent}"'],
  ['Save {level} effort for hard tasks', 'استعمال مستوى الجهد {level} للمهام الصعبة فقط'],
  ["Turn off {server} when you don't need it", 'إيقاف الخادم {server} عند عدم الحاجة إليه'],
  ['Make {skill} use less', 'تقليل استهلاك المهارة {skill}'],
  ['Review the "{plugin}" plugin', 'مراجعة الإضافة "{plugin}"'],
]

/** What /cost and /usage print as text. In the terminal they open a panel instead. */
const usage: readonly Phrase[] = [
  { en: 'Estimated cost:{gap}${n}.{n2}', ar: 'التكلفة التقديرية:{gap}${n}.{n2}' },
  { en: 'Total duration (API):{time}', ar: 'المدة الكلية لطلبات API:{time}' },
  { en: 'Total duration (wall):{time}', ar: 'المدة الكلية الفعلية:{time}' },
  ...counts(['Total code changes:{gap}{n} lines added, {n2} lines removed', 'Total code changes:{gap}{n} lines added, {n2} line removed', 'Total code changes:{gap}{n} line added, {n2} lines removed', 'Total code changes:{gap}{n} line added, {n2} line removed'], 'تغييرات الشيفرة كلها:{gap}{n}، {n2}', { n: linesAdded, n2: linesRemoved }),
  { en: 'Usage by model:', ar: 'الاستعمال بحسب النموذج:' },
  { en: 'Usage:{gap}{input} input, {output} output, {read} cache read, {write} cache write', ar: 'الاستعمال:{gap}الإدخال {input}، الإخراج {output}، المقروء من الذاكرة المخبئية {read}، المكتوب فيه {write}' },
  { en: 'claude-{model}:{gap}{input} input, {output} output, {read} cache read, {write} cache write (${cost})', ar: 'النموذج claude-{model}:{gap}الإدخال {input}، الإخراج {output}، المقروء من الذاكرة المخبئية {read}، المكتوب فيه {write}، التكلفة ${cost}' },
  ...counts(['Prompt cache (main):{gap}{n} requests', 'Prompt cache (main):{gap}{n} request'], 'الذاكرة المخبئية للطلب في المحادثة الرئيسة:{gap}{n}', { n: requests }),
  { en: '{n}% of input tokens from cache', ar: 'من الذاكرة المخبئية {n}% من رموز الإدخال' },
  { en: 'no misses', ar: 'استُفيد منه في كل مرة' },
  ...counts(['{n} misses (last {time} ago, {size} tokens re-cached)', '{n} miss (last {time} ago, {size} tokens re-cached)'], '{n}، آخرها قبل {time}، وأُعيد تخزين {size} من الرموز', { n: misses }),
  ...counts(['{n} expected rebuild (compaction or tool-result clearing)', '{n} expected rebuilds (compaction or tool-result clearing)'], '{n}، بسبب ضغط المحادثة أو مسح نتائج الأدوات', { n: rebuilds }),
  { en: 'warm ({ttl} TTL, last activity {time} ago)', ar: 'ما زال محفوظًا، مدة الحفظ {ttl}، وآخر نشاط قبل {time}' },
  { en: 'no prompt caching reported by the API', ar: 'لم تذكر API أي تخزين مؤقت للطلب' },
  { en: 'Nothing was sent. Turn off Remote Control to use fixes.', ar: 'لم يُرسل شيء. لاستعمال الإصلاحات يلزم إيقاف التحكم عن بُعد.' },
  // With a subscription
  { en: 'You are currently using your subscription to power your Claude Code usage', ar: 'استعمالك الآن في Claude Code محسوب على اشتراكك' },
  { en: 'Current session: {percent}% used', ar: 'الجلسة الحالية: المستعمل {percent}%' },
  { en: 'Current week (all models): {percent}% used', ar: 'الأسبوع الحالي، كل النماذج: المستعمل {percent}%' },
  { en: 'Current week ({model} only): {percent}% used', ar: 'الأسبوع الحالي، {model} فقط: المستعمل {percent}%' },
  { en: 'resets {time} ({zone})', ar: 'يتجدد في {time} بتوقيت {zone}' },
  { en: "What's contributing to your usage?", ar: 'ما الذي يزيد استعمالك؟' },
  { en: 'Approximate', ar: 'أرقام تقريبية' },
  { en: 'sessions on this machine only', ar: 'جلسات هذا الجهاز فقط' },
  { en: 'shares overlap', ar: 'النسب متداخلة' },
  { en: 'Last 24h', ar: 'آخر 24 ساعة' },
  { en: 'Last 7d', ar: 'آخر 7 أيام' },
  ...counts(['{n} requests', '{n} request'], '{n}', { n: requests }),
  ...counts(['{n} sessions', '{n} session'], '{n}', { n: sessions }),
  ...advice.map(([en, ar]): Phrase => ({ en: `{percent}%{gap}${en}`, ar: `{percent}%{gap}${ar}` })),
  { en: 'Top skills: {list}', ar: 'أكثر المهارات استهلاكًا: {list}' },
  { en: 'Top subagents: {list}', ar: 'أكثر الوكلاء الفرعيين استهلاكًا: {list}' },
  { en: 'Top plugins: {list}', ar: 'أكثر الإضافات استهلاكًا: {list}' },
  { en: 'Top MCP servers: {list}', ar: 'أكثر خوادم MCP استهلاكًا: {list}' },
]

/** What fills the context, under the names that the terminal and the apps share. */
const contextParts: Pairs = [
  ['System prompt', 'تعليمات النظام'],
  ['System tools', 'أدوات النظام'],
  ['System tools (deferred)', 'أدوات النظام المؤجّل تحميلها'],
  ['MCP tools', 'أدوات MCP'],
  ['MCP tools (deferred)', 'أدوات MCP المؤجّل تحميلها'],
  ['Custom agents', 'الوكلاء المخصصون'],
  ['Memory files', 'ملفات الذاكرة'],
  ['Skills', 'المهارات'],
  ['Messages', 'الرسائل'],
  ['Free space', 'المساحة الخالية'],
  ['Autocompact buffer', 'مساحة محجوزة للضغط التلقائي'],
  ['Compact buffer', 'مساحة محجوزة لضغط المحادثة'],
]

/** Where an agent or a skill comes from. */
const sources: Pairs = [
  ['Built-in', 'مدمجة'],
  ['Project', 'من المشروع'],
  ['User', 'من المستخدم'],
  ['Plugin', 'من إضافة'],
  ['Plugin ({plugin})', 'من الإضافة {plugin}'],
  ['Flag', 'من خيارات التشغيل'],
]

/** Where a memory file comes from. */
const memoryTypes: Pairs = [
  ['User', 'من المستخدم'],
  ['Project', 'من المشروع'],
  ['Local', 'محلي'],
  ['AutoMem', 'الذاكرة التلقائية'],
]

/** How a table writes a number of tokens. */
const sizes: Pairs = [
  ['{size}', '{size}'],
  ['~{size}', 'نحو {size}'],
  ['< {size}', 'أقل من {size}'],
]

const overLimit: Pairs = [
  ['Context exceeds the {limit}-token limit by {over} tokens — run /compact or /clear to continue.', 'تجاوز السياق حد {limit} من الرموز بمقدار {over}. للمتابعة: /compact أو /clear'],
  ['Context is {over} tokens past the {limit}-token compaction window — run /compact to reduce usage.', 'تجاوز السياق حد الضغط {limit} من الرموز بمقدار {over}. لتقليل الاستعمال: /compact'],
]

/** What `/context` prints in the apps: a Markdown page with a table of each kind. The terminal draws a grid instead. */
const contextPage: readonly Phrase[] = [
  { en: '## Context Usage', ar: '## استعمال السياق' },
  { en: '**Model:** {model}', ar: '**النموذج:** {model}' },
  { en: '**Tokens:** {used} / {total} ({percent}%)', ar: '**الرموز:** المستعمل {used} من {total}، أي {percent}%' },
  ...overLimit.map(([en, ar]): Phrase => ({ en: `**Over limit:** ${en}`, ar: `**فوق الحد:** ${ar}` })),
  { en: '**Auto-compact window:** raised from {size} to {size2} tokens in this conversation, to fit what loads with every request', ar: '**حجم السياق قبل الضغط التلقائي:** رُفع من {size} إلى {size2} من الرموز في هذه المحادثة، ليتسع لما يُحمَّل مع كل طلب' },
  { en: '### Estimated usage by category', ar: '### الاستعمال التقديري بحسب النوع' },
  { en: '| Category | Tokens | Percentage |', ar: '| النوع | الرموز | النسبة |' },
  ...contextParts.map(([en, ar]): Phrase => ({ en: `| ${en} | {size} | {percent}% |`, ar: `| ${ar} | {size} | {percent}% |` })),
  { en: '### MCP Tools', ar: '### أدوات MCP' },
  { en: '| Tool | Server | Tokens |', ar: '| الأداة | الخادم | الرموز |' },
  { en: '### Custom Agents', ar: '### الوكلاء المخصصون' },
  { en: '| Agent Type | Source | Tokens |', ar: '| نوع الوكيل | المصدر | الرموز |' },
  { en: '### Memory Files', ar: '### ملفات الذاكرة' },
  { en: '| Type | Path | Tokens |', ar: '| النوع | المسار | الرموز |' },
  ...memoryTypes.map(([en, ar]): Phrase => ({ en: `| ${en} | {path} | {size} |`, ar: `| ${ar} | {path} | {size} |` })),
  { en: '### Skills', ar: '### المهارات' },
  { en: '| Skill | Source | Tokens |', ar: '| المهارة | المصدر | الرموز |' },
  ...sources.flatMap(([en, ar]) => sizes.map(([size, arabicSize]): Phrase => ({ en: `| {name} | ${en} | ${size} |`, ar: `| {name} | ${ar} | ${arabicSize} |` }))),
]

/** Why an output style can't change. `/output-style` and `/config` say it. */
const stylesNotLoaded: Phrase = { en: "Output styles are saved to local settings (.claude/settings.local.json), which this session doesn't load, so the style can't be changed here.", ar: 'تُحفظ أساليب الرد في الإعدادات المحلية: .claude/settings.local.json، وهذه الجلسة لا تحمّلها، فلا يمكن تغيير الأسلوب هنا.' }

const contextCounts: readonly Phrase[] = [
  ...counts(['{n} skills', '{n} skill'], '{n}', { n: skills }),
  ...counts(['{n} agents', '{n} agent'], '{n}', { n: agents }),
  ...counts(['{n} memory files', '{n} memory file'], '{n}', { n: memoryFiles }),
]

const feedback: readonly Phrase[] = [
  { en: "{command} is disabled by your organization's policy. To report a bug, open an issue at {url}. Issues are public, so leave out anything confidential.", ar: 'أوقفت سياسة منظمتك الأمر {command}. للإبلاغ عن خطأ برمجي تُفتح مشكلة في {url}. والمشكلات هناك علنية، فلا يُكتب فيها شيء سري.' },
  { en: "Couldn't send feedback: Feedback has not been enabled for your organization. To report a bug, open an issue at {url}. Issues are public, so leave out anything confidential.", ar: 'تعذّر إرسال رأيك: إرسال الرأي غير مفعّل في منظمتك. للإبلاغ عن خطأ برمجي تُفتح مشكلة في {url}. والمشكلات هناك علنية، فلا يُكتب فيها شيء سري.' },
  { en: "Couldn't send feedback (couldn't reach the service). If it keeps failing, you can file at {url} instead.", ar: 'تعذّر إرسال رأيك لتعذّر الوصول إلى الخدمة. إن تكرر الفشل فيمكن فتح مشكلة في {url} بدلًا من ذلك.' },
]

const login: readonly Phrase[] = [
  { en: 'Login successful', ar: 'سُجّل الدخول' },
  { en: "Couldn't save your login. If your Mac's keychain is locked, unlock it and log in again.", ar: 'تعذّر حفظ تسجيل دخولك. إن كانت سلسلة المفاتيح في جهاز Mac مقفلة فيلزم فتحها ثم تسجيل الدخول من جديد.' },
  { en: "Couldn't save your login. Try logging in again.", ar: 'تعذّر حفظ تسجيل دخولك. يلزم تسجيل الدخول من جديد.' },
  { en: 'Sign in again to take your previous account or API key off the config file.', ar: 'يلزم تسجيل الدخول من جديد لحذف حسابك السابق أو مفتاح API السابق من ملف الضبط.' },
  { en: 'Your account or API key may still be in the config file. Run claude auth logout.', ar: 'قد يكون حسابك أو مفتاح API ما زال في ملف الضبط. لحذفه: claude auth logout' },
  { en: "The browser can't return the sign-in to Claude Code automatically. After you sign in, paste the code shown.", ar: 'لا يستطيع المتصفح إعادة تسجيل الدخول إلى Claude Code تلقائيًا. بعد تسجيل الدخول يلزم لصق الرمز المعروض هنا.' },
  { en: "Couldn't start the local listener that receives the browser sign-in. Try again.", ar: 'تعذّر تشغيل البرنامج المحلي الذي يستقبل تسجيل الدخول من المتصفح. تلزم إعادة المحاولة.' },
  { en: 'Sign-in timed out while waiting for you to continue. Try again.', ar: 'انتهت مهلة تسجيل الدخول في انتظار متابعتك. تلزم إعادة المحاولة.' },
  { en: 'Claude login not accepted · Run /login, then try again', ar: 'لم يُقبل تسجيل الدخول إلى Claude · يلزم تسجيل الدخول: /login، ثم إعادة المحاولة' },
]

const ultrareview: readonly Phrase[] = [
  { en: 'Could not find merge-base with {branch}. Pass the base branch explicitly (e.g. `{command}`) or make sure you\'re in a git repo with a {branch2} branch.', ar: 'لم يُعثر على نقطة التقاء مع الفرع {branch}. يلزم ذكر الفرع الأساس صراحة، مثل `{command}`، أو التأكد من أن المجلد مستودع Git فيه الفرع {branch2}.' },
  { en: "Your checkout has no branches (detached HEAD only), which cloud review can't bundle. Create one first — `{command}` — then rerun {command2}.", ar: 'لا فروع في نسختك المحلية، وفيها HEAD منفصل فقط، ولا تستطيع المراجعة السحابية إرسالها. يلزم إنشاء فرع أولًا: `{command}`، وبعده إعادة {command2}.' },
  { en: 'Ultrareview clones {repo} in the cloud with the GitHub account connected to your Claude account, and none is connected (or the connection expired). To fix: run /web-setup to reuse your GitHub CLI login, or connect an account at {url} — then re-run {command} (allow a minute after connecting).', ar: 'تستنسخ المراجعة السحابية {repo} بحساب GitHub المربوط بحسابك في Claude، ولا حساب مربوط الآن أو انتهت مدة الربط. الحل: الأمر /web-setup لاستعمال تسجيل دخولك في GitHub CLI، أو ربط حساب في {url}، ثم إعادة {command} بعد دقيقة من الربط.' },
  { en: "Your connected GitHub account can't see {repo} — usually the Claude GitHub app isn't installed on {owner} or wasn't granted this repo (web-connected accounts need it for private repos), or a different GitHub account is connected. To fix: run /web-setup to reuse your GitHub CLI login, or install the app at {url} — then re-run {command}.", ar: 'لا يصل حسابك المربوط على GitHub إلى {repo}. السبب في العادة أن تطبيق Claude على GitHub غير مثبت في {owner} أو لا إذن له في هذا المستودع، ويحتاج إليه الحساب المربوط من الويب في المستودعات الخاصة، أو أن الحساب المربوط حساب آخر. الحل: الأمر /web-setup لاستعمال تسجيل دخولك في GitHub CLI، أو تثبيت التطبيق من {url}، ثم إعادة {command}.' },
]

const watch: readonly Phrase[] = [
  { en: "Nothing to stop. This session isn't watching a pull request", ar: 'لا شيء لإيقافه. هذه الجلسة لا تراقب أي طلب سحب' },
  { en: 'No pull request is being watched in this session', ar: 'لا طلب سحب تحت المراقبة في هذه الجلسة' },
]

const restart: readonly Phrase[] = [
  { en: "Can't restart while Remote Control is connected. To use the installed version, exit and start Claude Code again, then run /resume.", ar: 'لا يمكن إعادة التشغيل ما دام التحكم عن بُعد متصلًا. لاستعمال الإصدار المثبت يلزم الخروج من Claude Code وتشغيله من جديد، ثم /resume.' },
  { en: "Claude Code couldn't restart. Your conversation is saved. Start Claude Code again and run /resume to pick it up.", ar: 'تعذّرت إعادة تشغيل Claude Code. محادثتك محفوظة. لمتابعتها يلزم تشغيل Claude Code من جديد، ثم /resume.' },
]

/** `/branch` with and without a name for the new session, and for the one it came from. */
const branched: readonly Phrase[] = [
  ['Branched session.', 'أُنشئ فرع من المحادثة'],
  ['Branched session "{name}".', 'أُنشئ الفرع "{name}" من المحادثة'],
].flatMap(([en, ar]): Phrase[] => [
  { en: `${en} You're now in the new one ({id}). Back to the original: /resume {id2}, or \`claude -r {id3}\` in a new terminal.`, ar: `${ar}، وأنت الآن فيه، ومعرّفه {id}. للعودة إلى الأصل: /resume {id2}، أو في طرفية جديدة: \`claude -r {id3}\`` },
  { en: `${en} You're now in the new one ({id}). Back to the original: /resume {id2} ("{old}"), or \`claude -r {id3}\` in a new terminal.`, ar: `${ar}، وأنت الآن فيه، ومعرّفه {id}. للعودة إلى الأصل "{old}": /resume {id2}، أو في طرفية جديدة: \`claude -r {id3}\`` },
])

/**
 * The lines that slash commands print, by the command's name without the slash. `*` holds the lines that any command may print.
 *
 * A text of several lines has one phrase for each line. The whole text is tried first, and a hole also takes line breaks,
 * so a phrase that ends with a hole takes the lines after it too, and one with a hole at both ends can take a whole text.
 * Where a command prints more lines, its phrases start and end with fixed words.
 */
export const output: Record<string, readonly Phrase[]> = {
  '*': [
    { en: 'Unknown command: {command}', ar: 'أمر غير معروف: {command}' },
    { en: 'Unknown command: {command}. Did you mean {command2}?', ar: 'أمر غير معروف: {command}. لعل المقصود: {command2}' },
    { en: 'Args from unknown skill: {text}', ar: 'ما كُتب بعد اسم المهارة غير المعروفة: {text}' },
    { en: 'Args from {command}: {text}', ar: 'ما كُتب بعد {command}: {text}' },
    { en: 'Cancelled', ar: 'أُلغي الأمر' },
    { en: '(no content)', ar: 'بلا محتوى' },
    { en: "{command} isn't available in this environment", ar: 'الأمر {command} غير متاح في هذه البيئة' },
    { en: "{command} isn't available in this environment.", ar: 'الأمر {command} غير متاح في هذه البيئة.' },
    { en: "{command} isn't available here yet", ar: 'الأمر {command} غير متاح هنا حتى الآن' },
    // What /plugin prints in an app under each of its names. The row does not say which command it was.
    { en: "/plugin opens a panel in the terminal, so it can't run in the desktop app. Click + next to the prompt box, then Plugins: Add plugin installs from a marketplace you've added, and Manage plugins turns a plugin on or off or uninstalls it. For a marketplace you haven't added, Add marketplace in the app takes a GitHub owner/repo or a Git URL. Or, in a terminal with Claude Code installed on the machine this session runs on, run `{command}` and then `{command2}`, using the marketplace name the first command prints. Then send /reload-plugins here.", ar: 'يفتح /plugin لوحة في الطرفية، فلا يعمل في تطبيق سطح المكتب. البديل في التطبيق: الضغط على + بجانب مربع الكتابة، ثم Plugins، وفيها Add plugin لتثبيت إضافة من متجر مضاف من قبل، وManage plugins لتشغيل إضافة أو إيقافها أو إلغاء تثبيتها. وللمتجر الذي لم يُضف بعد: Add marketplace في التطبيق، ويقبل owner/repo من GitHub أو رابط Git. والبديل في الطرفية، على الجهاز الذي تعمل عليه هذه الجلسة وعليه Claude Code: `{command}`، ثم `{command2}` باسم المتجر الذي يطبعه الأمر الأول. وبعد ذلك يُرسل /reload-plugins هنا.' },
    { en: "{command} isn't available over a remote connection in this session.", ar: 'الأمر {command} غير متاح في هذه الجلسة عبر اتصال بعيد.' },
    { en: "{command} isn't available while {variable} is set.", ar: 'الأمر {command} غير متاح ما دام المتغير {variable} معيّنًا.' },
    { en: '{command} needs a Claude subscription. This session uses {variable} instead.', ar: 'يحتاج الأمر {command} إلى اشتراك في Claude، وهذه الجلسة تستعمل {variable} بدلًا منه.' },
    { en: "Cloud sessions are disabled by your organization's policy. Contact your organization admin to enable them.", ar: 'أوقفت سياسة منظمتك الجلسات السحابية. لتفعيلها يلزم التواصل مع مدير المنظمة.' },
    { en: "Couldn't verify your organization's policy for cloud sessions. Check your network connection and try again.", ar: 'تعذّر التحقق من سياسة منظمتك في الجلسات السحابية. يلزم التحقق من اتصالك بالشبكة ثم إعادة المحاولة.' },
    { en: "Cloud sessions aren't available: couldn't reach api.anthropic.com to load your organization's policy. Check your network or proxy.", ar: 'الجلسات السحابية غير متاحة: تعذّر الوصول إلى api.anthropic.com لتحميل سياسة منظمتك. يلزم التحقق من الشبكة أو الخادم الوسيط.' },
    { en: 'Make this change again later: {path} could not be updated, so it applies to this session only.', ar: 'تلزم إعادة هذا التغيير لاحقًا: تعذّر تحديث {path}، فيسري التغيير على هذه الجلسة فقط.' },
  ],

  '__remote-workflow': [{ en: 'remote-workflow: error[not-remote-session]: this command only runs inside a remote (CCR) session (CLAUDE_CODE_REMOTE is not set). Use the Workflow tool locally.', ar: 'خطأ not-remote-session: لا يعمل هذا الأمر إلا في جلسة سحابية، والمتغير CLAUDE_CODE_REMOTE غير معيّن. وعلى جهازك تُستعمل الأداة Workflow.' }],

  'add-dir': [
    { en: 'Did not add a working directory.', ar: 'لم يُضف مجلد عمل.' },
    { en: 'Did not add {path} as a working directory.', ar: 'لم يُضف {path} إلى مجلدات العمل.' },
    { en: 'Path {path} was not found.', ar: 'لم يُعثر على المسار {path}.' },
    { en: '{path} is not a directory. Did you mean to add the parent directory {path2}?', ar: 'المسار {path} ليس مجلدًا. هل المقصود إضافة المجلد الذي يحويه: {path2}؟' },
    { en: '{path} is inside the current working directory {path2}; loading its skills, commands, and agents for this session.', ar: 'المجلد {path} داخل مجلد العمل الحالي {path2}. يجري تحميل ما فيه من مهارات وأوامر ووكلاء لهذه الجلسة.' },
    { en: '{path} is inside the current working directory {path2}; its skills, commands, and agents are already included for this session.', ar: 'المجلد {path} داخل مجلد العمل الحالي {path2}، وما فيه من مهارات وأوامر ووكلاء محمّل من قبل في هذه الجلسة.' },
    { en: "{path} couldn't be resolved to a real location, so its skills, commands, and agents weren't loaded. Check that it is a directory inside the working directory and try again.", ar: 'تعذّر تحديد الموضع الحقيقي للمسار {path}، فلم يُحمَّل ما فيه من مهارات وأوامر ووكلاء. يلزم التحقق من أنه مجلد داخل مجلد العمل ثم إعادة المحاولة.' },
    { en: '{path} is a network path, which cannot be added as a working directory. On Windows, map the share to a drive letter and pass it at launch with --add-dir (a drive letter added mid-session does not yet carry remote-read trust).', ar: 'المسار {path} مسار شبكة، ولا يمكن إضافته إلى مجلدات العمل. الحل على Windows: ربط المجلد المشترك بحرف قرص، ثم ذكره عند التشغيل مع --add-dir، لأن حرف القرص الذي يُضاف في أثناء الجلسة لا يشمله الوثوق بالقراءة عن بُعد حتى الآن.' },
  ],

  advisor: [
    { en: 'Advisor set to {model}', ar: 'النموذج المستشار الآن: {model}' },
    { en: 'Note: {model} is less capable than the current main model ({model2}), so the advisor will not activate. Choose a more capable advisor, or switch to a smaller main model.', ar: 'تنبيه: قدرة {model} أقل من قدرة النموذج الرئيس الحالي {model2}، فلن يعمل المستشار. يلزم اختيار مستشار أقدر، أو الانتقال إلى نموذج رئيس أصغر.' },
  ],

  agents: [
    { en: 'The /agents wizard has been removed.', ar: 'أُزيلت نافذة إنشاء الوكلاء من /agents.' },
    { en: 'Ask Claude to create or update subagents for you (e.g. "create a code-reviewer subagent that ..."),', ar: 'يمكن الطلب من Claude أن ينشئ الوكلاء الفرعيين أو يحدّثهم، مثل "إنشاء وكيل فرعي باسم code-reviewer عمله كذا"،' },
    { en: 'or edit the files directly:', ar: 'أو تعديل الملفات مباشرة:' },
    { en: '• {path} (this project)', ar: '• لهذا المشروع: {path}' },
    { en: '• {path} (all projects)', ar: '• لكل المشاريع: {path}' },
    { en: 'Docs: {url}', ar: 'التوثيق: {url}' },
  ],

  autocompact: [
    { en: 'Auto-compact window for {model}: auto', ar: 'حجم السياق قبل الضغط التلقائي لنموذج {model}: auto' },
    { en: 'Auto-compact window for {model}: auto ({size} tokens)', ar: 'حجم السياق قبل الضغط التلقائي لنموذج {model}: القيمة auto، أي {size} من الرموز' },
    { en: 'Auto-compact window for {model}: {size} tokens (from settings)', ar: 'حجم السياق قبل الضغط التلقائي لنموذج {model}: {size} من الرموز، من الإعدادات' },
    { en: 'Auto-compact window for {model}: {size} tokens (from {variable})', ar: 'حجم السياق قبل الضغط التلقائي لنموذج {model}: {size} من الرموز، من {variable}' },
    { en: 'capped to {limit} by model', ar: 'الفعلي {limit} لأنه الحد الأقصى في النموذج' },
    { en: 'Auto-compact is off (see /config)', ar: 'الضغط التلقائي متوقف، ولتشغيله: /config' },
    { en: "Auto-compact summarizes the conversation as the context nears this size, or your model's maximum context window if that is smaller.", ar: 'يلخّص الضغط التلقائي المحادثة حين يقترب السياق من هذا الحجم، أو من أقصى نافذة سياق في نموذجك إن كانت أصغر.' },
    { en: 'The auto setting picks a window tuned for your model and is strongly recommended for the best cost and performance.', ar: 'تختار القيمة auto حجمًا مضبوطًا لنموذجك، ويُنصح بها بشدة للحصول على أفضل تكلفة وأداء.' },
    { en: 'Auto-compact window for {model} unchanged: {value}', ar: 'لم يتغير حجم السياق قبل الضغط التلقائي لنموذج {model}: {value}' },
    { en: 'Auto-compact window for {model} unchanged: auto ({size} tokens)', ar: 'لم يتغير حجم السياق قبل الضغط التلقائي لنموذج {model}: القيمة auto، أي {size} من الرموز' },
    { en: 'Auto-compact window for {model} unchanged: {size} tokens (from settings)', ar: 'لم يتغير حجم السياق قبل الضغط التلقائي لنموذج {model}: {size} من الرموز، من الإعدادات' },
    { en: 'Auto-compact window for {model} unchanged: {size} tokens (from {variable})', ar: 'لم يتغير حجم السياق قبل الضغط التلقائي لنموذج {model}: {size} من الرموز، من {variable}' },
    { en: 'Auto-compact window for {model} set to {size} tokens', ar: 'حجم السياق قبل الضغط التلقائي لنموذج {model} الآن: {size} من الرموز' },
    { en: 'Auto-compact window for {model} set to {size} tokens (capped to model limit of {limit})', ar: 'حجم السياق قبل الضغط التلقائي لنموذج {model} الآن: {size} من الرموز، والفعلي {limit} لأنه الحد الأقصى في النموذج' },
    { en: 'Auto-compact window for {model} set to auto', ar: 'حجم السياق قبل الضغط التلقائي لنموذج {model} الآن: auto' },
    { en: "Couldn't parse '{value}'. Expected 'auto' or at least 100k tokens (e.g. 500k, 200000, or 200 as shorthand)", ar: 'قيمة غير مفهومة: "{value}". المقبول auto أو 100k من الرموز على الأقل، مثل 500k أو 200000، أو 200 اختصارًا' },
    { en: '{variable} is set and takes precedence. Unset it to change this setting.', ar: 'المتغير {variable} معيّن وله الأولوية. لتغيير هذا الإعداد يلزم إلغاء تعيينه.' },
  ],

  background: [
    { en: 'Backgrounding cancelled — you have unsent text in the input. Send it or clear it, then press ← again.', ar: 'أُلغي النقل إلى الخلفية: في مربع الكتابة نص لم يُرسل. يلزم إرساله أو مسحه، ثم ضغط ← مرة أخرى.' },
    { en: "Can't move to the background. This session isn't fully saved to disk", ar: 'لا يمكن النقل إلى الخلفية. هذه الجلسة لم تُحفظ كاملة على القرص' },
  ],

  branch: [
    ...branched,
    { en: 'No conversation to branch', ar: 'لا محادثة يُنشأ منها فرع' },
  ],

  btw: [{ en: 'Usage: /btw <your question>', ar: 'الاستعمال: /btw ثم سؤالك' }],

  bug: feedback,

  cd: [
    { en: 'Usage: /cd <path>', ar: 'الاستعمال: /cd ثم المسار' },
    { en: 'Moved to {path}', ar: 'انتقلت الجلسة إلى {path}' },
    { en: "Couldn't find a directory at {path}.", ar: 'لم يُعثر على مجلد في {path}.' },
    { en: 'The session was not moved: {path} leads to another folder through a symlink', ar: 'لم تُنقل الجلسة: يؤدي {path} إلى مجلد آخر عبر رابط رمزي' },
  ],

  'code-review': ultrareview,

  color: [
    { en: 'Session color set to: {color}', ar: 'لون الجلسة الآن: {color}' },
    { en: 'Session color reset to default', ar: 'عاد لون الجلسة إلى اللون الافتراضي' },
    { en: '"{color}" isn\'t an available color. Options: {colors}', ar: 'اللون "{color}" غير متاح. الخيارات: {colors}' },
  ],

  compact: [
    { en: 'Compacted ({key} to see full summary)', ar: 'ضُغطت المحادثة، ولعرض الملخّص كاملًا: {key}' },
    { en: 'Compacted', ar: 'ضُغطت المحادثة' },
    { en: 'Compacted chat', ar: 'ضُغطت المحادثة' },
    { en: 'Compacted while idle, before the prompt cache expired', ar: 'ضُغطت المحادثة عند التوقف عن العمل، قبل انتهاء مدة الذاكرة المخبئية للطلب' },
    { en: 'Not enough messages to compact.', ar: 'رسائل المحادثة أقل من أن تُضغط.' },
    { en: 'Error: No messages to compact', ar: 'خطأ: لا رسائل لضغطها' },
    { en: 'Error during compaction: {error}', ar: 'خطأ في أثناء ضغط المحادثة: {error}' },
    ...errors.map((error): Phrase => ({ ...error, en: `Error during compaction: ${error.en}`, ar: `خطأ في أثناء ضغط المحادثة. ${error.ar}` })),
  ],

  config: [
    ...settings.flatMap(([en, ar]): Phrase[] => [
      { en: `Set ${en} to {value}`, ar: `قيمة "${ar}" الآن: {value}` },
      { en: `${en} takes true or false, not "{value}".`, ar: `الإعداد "${ar}" يقبل true أو false، ولا يقبل "{value}".` },
      { en: `${en} takes one of: {values}.`, ar: `الإعداد "${ar}" يقبل إحدى هذه القيم: {values}.` },
      { en: `${en} can't be enabled with key=value — open /config to change it from the panel.`, ar: `لا يمكن تشغيل الإعداد "${ar}" بالصيغة key=value. لتغييره من اللوحة: /config` },
    ]),
    ...fastNotes.map(([en, ar]): Phrase => ({ en: `Set Model to {value} · ${en}`, ar: `قيمة "النموذج" الآن: {value} · ${ar}` })),
    { en: 'Set theme to {theme}', ar: 'نسق الألوان الآن: {theme}' },
    { en: 'Theme takes one of: {values}. For custom themes, use /theme.', ar: 'الإعداد "نسق الألوان" يقبل إحدى هذه القيم: {values}. وللأنساق المخصصة: /theme' },
    { en: 'Output style takes one of: {values}. For custom styles, open /config.', ar: 'الإعداد "أسلوب الرد" يقبل إحدى هذه القيم: {values}. وللأساليب المخصصة: /config' },
    { en: 'Model takes one of: {values}. For a specific model ID, use /model.', ar: 'الإعداد "النموذج" يقبل إحدى هذه القيم: {values}. ولمعرّف نموذج بعينه: /model' },
    { en: "Auto-update channel can't be set with key=value — use {command}.", ar: 'لا يمكن ضبط الإعداد "قناة التحديث التلقائي" بالصيغة key=value. لضبطه: {command}' },
    { en: "Couldn't save Thinking mode: Thinking can't be turned off for {model}", ar: 'تعذّر حفظ الإعداد "وضع التفكير": لا يمكن إيقاف التفكير في {model}' },
    { en: "Default permission mode: Not changed. You can use /config in a terminal on this session's computer, permissions.defaultMode in your user settings file, or --permission-mode (SDK: permissionMode) for one run.", ar: 'لم يتغير الإعداد "وضع الأذونات الافتراضي". يمكن تغييره بالأمر /config في طرفية على جهاز هذه الجلسة، أو بالمفتاح permissions.defaultMode في ملف إعدادات المستخدم، أو بالخيار --permission-mode لتشغيل واحد فقط، واسمه في SDK: permissionMode.' },
    { en: `Output style: ${stylesNotLoaded.en}`, ar: `لم يتغير أسلوب الرد. ${stylesNotLoaded.ar}` },
    { en: '{key} is already off.', ar: 'الإعداد {key} متوقف من قبل.' },
    { en: "{key} isn't a /config setting. Run /config to see what's available.", ar: 'لا إعداد في /config باسم {key}. لعرض الإعدادات المتاحة: /config' },
    { en: 'Expected key=value, got "{value}". Run /config to open settings.', ar: 'الصيغة المطلوبة key=value، والمكتوب "{value}". لفتح الإعدادات: /config' },
    { en: 'Expected key=value, got "{value}". Run /config to see what\'s available.', ar: 'الصيغة المطلوبة key=value، والمكتوب "{value}". لعرض الإعدادات المتاحة: /config' },
    { en: 'Usage: /config key=value [key=value ...]', ar: 'الاستعمال: /config key=value، ويمكن كتابة أكثر من إعداد معًا' },
    { en: 'Run /config to open settings, or /config key=value to set one directly.', ar: 'لفتح الإعدادات: /config، ولتغيير إعداد مباشرة: /config key=value' },
  ],

  context: [
    { en: 'Context usage', ar: 'استعمال السياق' },
    { en: '{used}/{total} tokens ({percent}%)', ar: 'المستعمل {used} من {total} من الرموز، أي {percent}%' },
    { en: 'Estimated tokens by category', ar: 'الرموز التقديرية بحسب النوع' },
    ...contextParts.map(([en, ar]): Phrase => ({ en: `${en}:`, ar: `${ar}:` })),
    { en: 'Autocompact buffer: {size} ({percent}%)', ar: 'مساحة محجوزة للضغط التلقائي: {size}، أي {percent}%' },
    { en: 'Compact buffer: {size} ({percent}%)', ar: 'مساحة محجوزة لضغط المحادثة: {size}، أي {percent}%' },
    { en: '{size} ({percent}%)', ar: '{size}، أي {percent}%' },
    { en: 'Auto-compact window:', ar: 'حجم السياق قبل الضغط التلقائي:' },
    { en: 'auto ({size} tokens)', ar: 'القيمة auto، أي {size} من الرموز' },
    { en: '~{size} tokens', ar: 'نحو {size} من الرموز' },
    { en: '< {n} tokens', ar: 'أقل من {n} من الرموز' },
    { en: '{n} tokens', ar: '{n} من الرموز' },
    { en: '{n}k tokens', ar: '{n}k من الرموز' },
    { en: '{n}.{n2}k tokens', ar: '{n}.{n2}k من الرموز' },
    { en: '{n}m tokens', ar: '{n}m من الرموز' },
    { en: '/context all to expand', ar: 'لعرض التفاصيل: /context all' },
    { en: 'Custom agents', ar: 'الوكلاء المخصصون' },
    { en: 'Memory files', ar: 'ملفات الذاكرة' },
    { en: 'Skills', ar: 'المهارات' },
    { en: 'Project', ar: 'من المشروع' },
    { en: 'Built-in', ar: 'مدمجة' },
    ...contextCounts,
    ...overLimit.map(([en, ar]): Phrase => ({ en, ar })),
    ...contextPage,
  ],

  copy: [{ en: 'No assistant message to copy', ar: 'لا رد من Claude لنسخه' }],

  cost: usage,

  desktop: [
    { en: "Error: Couldn't open Claude Desktop ({reason}). Open Claude Desktop and try again.", ar: 'خطأ: تعذّر فتح تطبيق Claude لسطح المكتب، والسبب: {reason}. يلزم فتح التطبيق ثم إعادة المحاولة.' },
    { en: 'Failed to open Claude Desktop. Please try opening it manually.', ar: 'فشل فتح تطبيق Claude لسطح المكتب. يلزم فتحه يدويًا.' },
    { en: 'Cannot determine working directory', ar: 'تعذّر تحديد مجلد العمل' },
  ],

  diff: [
    { en: 'Diff panel shown', ar: 'ظهرت لوحة الفروق' },
    { en: 'Diff panel hidden', ar: 'أُخفيت لوحة الفروق' },
    { en: 'Resize your terminal to at least {n} columns to show the diff panel', ar: 'لإظهار لوحة الفروق يلزم توسيع الطرفية إلى {n} على الأقل', plural: { n: columns } },
  ],

  effort: [
    ...efforts.flatMap(([level, en, ar]): Phrase[] => [
      { en: `Set effort level to ${level} (saved as your default for new sessions): ${en}`, ar: `مستوى الجهد الآن ${level}، وحُفظ افتراضيًا للجلسات الجديدة: ${ar}` },
      { en: `Set effort level to ${level} (this session only): ${en}`, ar: `مستوى الجهد الآن ${level}، لهذه الجلسة فقط: ${ar}` },
      { en: `Current effort level: ${level} (${en})`, ar: `مستوى الجهد الحالي ${level}: ${ar}` },
    ]),
    { en: 'Effort level set to {level}', ar: 'مستوى الجهد الآن: {level}' },
    { en: 'Effort level set to {level} (this session only)', ar: 'مستوى الجهد الآن {level}، لهذه الجلسة فقط' },
    { en: 'Effort level: auto', ar: 'مستوى الجهد: auto' },
    { en: 'Effort level: auto (currently {level})', ar: 'مستوى الجهد: auto، وهو الآن {level}' },
    { en: 'Ultracode on (this session only): dynamic workflows on every task. Effort stays {level}.', ar: 'شُغّل Ultracode لهذه الجلسة فقط: سير عمل ديناميكي في كل مهمة. ويبقى مستوى الجهد {level}.' },
    { en: 'Ultracode off. Effort stays {level}.', ar: 'أُوقف Ultracode. ويبقى مستوى الجهد {level}.' },
    { en: 'Ultracode on', ar: 'وضع Ultracode يعمل' },
    { en: 'Unknown option: {option}. Options: low, medium, high, xhigh, max, auto, ultracode [on|off]', ar: 'خيار غير معروف: {option}. الخيارات: low وmedium وhigh وxhigh وmax وauto وultracode، وبعد ultracode تُكتب on أو off' },
    { en: 'Invalid argument', ar: 'قيمة غير صحيحة' },
    { en: '{variable}={level} overrides this session — clear it and {level2} takes over', ar: 'المتغير {variable}={level} له الأولوية في هذه الجلسة. يبدأ أثر {level2} بعد إلغاء تعيينه' },
    { en: 'Cleared effort from settings, but {variable}={level} still controls this session', ar: 'حُذف مستوى الجهد من الإعدادات، لكن المتغير {variable}={level} ما زال يحدده في هذه الجلسة' },
    { en: 'Effort set to {level} for this session, but {variable}={level2} still controls this session', ar: 'حُدد مستوى الجهد {level} لهذه الجلسة، لكن المتغير {variable}={level2} ما زال يحدده فيها' },
    { en: 'Not applied: {variable}={level} overrides effort this session, and {level2} is session-only (nothing saved)', ar: 'لم يُطبَّق: المتغير {variable}={level} له الأولوية في هذه الجلسة، والمستوى {level2} لا يُحفظ لغيرها، فلم يُحفظ شيء' },
    { en: 'Usage: /effort <{options}>', ar: 'الاستعمال: /effort ثم أحد الخيارات: {options}' },
    // The page that /effort help prints
    { en: 'Usage: /effort [{options}]', ar: 'الاستعمال: /effort، وبعده اختياريًا أحد الخيارات: {options}' },
    { en: 'Effort levels:', ar: 'مستويات الجهد:' },
    { en: '- low: Quick, straightforward implementation', ar: '- المستوى low: تنفيذ سريع ومباشر' },
    { en: '- medium: Balanced approach with standard testing', ar: '- المستوى medium: توازن بين السرعة والعمق، مع اختبار معتاد' },
    { en: '- high: Comprehensive implementation with extensive testing', ar: '- المستوى high: تنفيذ شامل مع اختبار واسع' },
    { en: '- xhigh: Extended reasoning with thorough analysis (on supported models)', ar: '- المستوى xhigh: تفكير موسّع وتحليل متعمّق، في النماذج التي تدعمه' },
    { en: '- max: Maximum capability with deepest reasoning (on supported models)', ar: '- المستوى max: أقصى قدرة وأعمق تفكير، في النماذج التي تدعمه' },
    { en: '- auto: Use the default effort level for your model', ar: '- الخيار auto: مستوى الجهد الافتراضي لنموذجك' },
    { en: 'Ultracode (any effort level, this session only):', ar: 'وضع Ultracode، مع أي مستوى جهد ولهذه الجلسة فقط:' },
    { en: '- ultracode [on|off]: dynamic workflows on every task', ar: '- الخيار ultracode، وبعده on أو off: سير عمل ديناميكي في كل مهمة' },
    { en: "Your organization limits effort for {model}, so Claude Code is using '{level}' instead of '{level2}'", ar: 'تحدّ منظمتك مستوى الجهد لنموذج {model}، فيستعمل Claude Code المستوى {level} بدلًا من {level2}' },
  ],

  export: [
    { en: 'Export cancelled', ar: 'أُلغي التصدير' },
    { en: 'Conversation exported to {path}', ar: 'صُدّرت المحادثة إلى {path}' },
    { en: 'Conversation copied to clipboard', ar: 'نُسخت المحادثة إلى الحافظة' },
    { en: "Couldn't export conversation: the file already exists · run /export to overwrite it", ar: 'تعذّر تصدير المحادثة: الملف موجود من قبل · لاستبداله: /export' },
  ],

  fast: [
    { en: 'Fast mode ON', ar: 'الوضع السريع مفعّل' },
    { en: 'Fast mode OFF', ar: 'الوضع السريع متوقف' },
    { en: 'Fast mode OFF (this session only)', ar: 'الوضع السريع متوقف، لهذه الجلسة فقط' },
    ...[
      ['', ''],
      [' · draws from usage credits', ' · يُحسب من رصيد الاستعمال الإضافي'],
    ].flatMap(([en, ar]): Phrase[] => [
      { en: `↯ Fast mode ON · {price} per Mtok (this session only)${en}`, ar: `↯ الوضع السريع مفعّل لهذه الجلسة فقط · السعر {price} لكل مليون رمز${ar}` },
      { en: `↯ Fast mode ON · model set to {model} · {price} per Mtok (this session only)${en}`, ar: `↯ الوضع السريع مفعّل لهذه الجلسة فقط · النموذج الآن {model} · السعر {price} لكل مليون رمز${ar}` },
    ]),
    { en: 'Unknown argument "{value}". Use: /fast [on|off]', ar: 'قيمة غير معروفة: "{value}". الاستعمال: /fast، وبعده اختياريًا on أو off' },
    { en: 'Fast mode unavailable', ar: 'الوضع السريع غير متاح' },
    { en: 'Fast mode unavailable: {reason}', ar: 'الوضع السريع غير متاح: {reason}' },
    ...fastReasons.flatMap(([en, ar]): Phrase[] => [{ en, ar }, { en: `Fast mode unavailable: ${en}`, ar }]),
    { en: 'Fast mode disabled · Out of usage credits', ar: 'توقف الوضع السريع · نفد رصيد الاستعمال الإضافي' },
    { en: 'Fast mode paused: your cloud provider refused a fast request · trying again in {time}', ar: 'توقف الوضع السريع مؤقتًا: رفض مزوّد السحابة طلبًا سريعًا · تُعاد المحاولة بعد {time}' },
    { en: "Using standard speed on {model} · fast mode wasn't available", ar: 'السرعة المعتادة مع {model} · لم يكن الوضع السريع متاحًا' },
    { en: '{model} runs at standard speed · /fast switches to {model2}', ar: 'يعمل {model} بالسرعة المعتادة · للانتقال إلى {model2}: /fast' },
    { en: 'Staying on {model} for fast mode', ar: 'يبقى النموذج {model} من أجل الوضع السريع' },
  ],

  feedback,

  focus: [
    { en: 'Focus view enabled', ar: 'عرض التركيز مفعّل' },
    { en: 'Focus view disabled', ar: 'عرض التركيز متوقف' },
  ],

  fork: [{ en: 'This forked session could not be started. Fork the conversation again to retry.', ar: 'تعذّر بدء هذه النسخة من المحادثة. لإعادة المحاولة تُنشأ نسخة أخرى.' }],

  goal: [
    { en: 'No goal set', ar: 'لا غاية محددة' },
    { en: 'No goal set. Usage: `/goal <condition>`', ar: 'لا غاية محددة. لتحديد غاية: `/goal` ثم الشرط' },
    { en: 'Goal set: {condition}', ar: 'حُددت الغاية: {condition}' },
    { en: 'Goal active: {condition}', ar: 'الغاية القائمة: {condition}' },
    { en: 'Goal active: {condition} (not yet evaluated)', ar: 'الغاية قائمة، ولم تُفحص بعد: {condition}' },
    ...counts(['Goal active: {condition} ({n} turns)', 'Goal active: {condition} ({n} turn)'], 'الغاية قائمة منذ {n}: {condition}', { n: turnsSince }),
    // The last line of a condition that has several
    { en: '{condition} (not yet evaluated)', ar: '{condition}، ولم تُفحص بعد' },
    ...counts(['{condition} ({n} turns)', '{condition} ({n} turn)'], '{condition}، منذ {n}', { n: turnsSince }),
    { en: 'Last check: {reason}', ar: 'آخر فحص: {reason}' },
    { en: 'Goal cleared: {condition}', ar: 'أُلغيت الغاية: {condition}' },
    { en: 'Goal ended by its own stop rule', ar: 'انتهت الغاية بشرط التوقف الذي فيها' },
    { en: 'Goal cleared after an unrecoverable error', ar: 'أُلغيت الغاية بعد خطأ لا يمكن تجاوزه' },
    { en: 'Run /goal again to continue', ar: 'للمتابعة: /goal من جديد' },
    { en: 'Goal still active', ar: 'الغاية ما زالت قائمة' },
    { en: 'Goal paused', ar: 'توقف العمل على الغاية مؤقتًا' },
    { en: '/goal <condition> to set one', ar: 'لتحديد غاية: /goal ثم الشرط' },
    { en: 'Goal condition is limited to {n} characters (got {n2})', ar: 'لا يزيد شرط الغاية على {n}، والمكتوب {n2}', plural: { n: charactersAfterOn, n2: characters } },
  ],

  ide: [
    { en: 'No available IDEs detected', ar: 'لم يُعثر على بيئة تطوير متاحة' },
    { en: 'Make sure your IDE has the Claude Code extension or plugin installed and is running.', ar: 'يلزم التأكد من أن بيئة التطوير تعمل وأن إضافة Claude Code مثبتة فيها.' },
  ],

  keybindings: [
    { en: 'Created {path} with template. Opened in your editor.', ar: 'أُنشئ {path} من القالب، وفُتح في محررك.' },
    { en: 'Opened {path} in your editor.', ar: 'فُتح {path} في محررك.' },
    { en: 'Created {path}. {editor} quit unexpectedly (exit code {n})', ar: 'أُنشئ {path}. وتوقف المحرر {editor} على غير المتوقع، رمز الخروج {n}' },
    { en: 'Your keybindings are in {path}. {editor} quit unexpectedly (exit code {n})', ar: 'اختصارات لوحة المفاتيح في {path}. وتوقف المحرر {editor} على غير المتوقع، رمز الخروج {n}' },
  ],

  'list-agents': [
    { en: 'This session: {name} [{id}] (the name other sessions use to message it)', ar: 'هذه الجلسة: {name}، ومعرّفها {id}، وبهذا الاسم تراسلها الجلسات الأخرى' },
    { en: 'This session: {name} (the name other sessions use to message it)', ar: 'هذه الجلسة: {name}، وبهذا الاسم تراسلها الجلسات الأخرى' },
    { en: 'No subagents, teammates or other Claude sessions — no other session is running on this machine right now; peer messaging itself is available.', ar: 'لا وكلاء فرعيين ولا أعضاء في فريق وكلاء ولا جلسات Claude أخرى. لا جلسة أخرى تعمل على هذا الجهاز الآن، والمراسلة بين الجلسات نفسها متاحة.' },
    { en: 'Subagents ({n}):', ar: 'الوكلاء الفرعيون، العدد {n}:' },
    { en: '[running]', ar: 'يعمل' },
    { en: '[completed]', ar: 'أتمّ عمله' },
    { en: '[failed]', ar: 'فشل' },
    { en: '[killed]', ar: 'أُوقف' },
    { en: 'Other Claude sessions ({n}):', ar: 'جلسات Claude الأخرى، العدد {n}:' },
    { en: '[idle]', ar: 'بلا عمل' },
    { en: '[busy]', ar: 'مشغولة' },
    { en: '[waiting]', ar: 'في الانتظار' },
    { en: 'started {time} ago', ar: 'بدأ العمل قبل {time}' },
  ],

  login,

  mcp: [
    { en: "No MCP servers loaded. If you just added one, restart Claude Code. If you declined a project's server, run `{command}`, then restart. For config problems, run `{command2}`. To add one, run `{command3}` or see {url}", ar: 'لم يُحمَّل أي خادم MCP. إن أُضيف خادم للتو فيلزم إعادة تشغيل Claude Code. وإن رُفض خادم للمشروع من قبل فيلزم `{command}` ثم إعادة التشغيل. ولمشكلات الضبط: `{command2}`. ولإضافة خادم: `{command3}` أو {url}' },
    { en: 'No MCP servers need reconnecting', ar: 'لا خوادم MCP تحتاج إلى إعادة الاتصال' },
    { en: 'MCP server "{name}" not found', ar: 'لم يُعثر على خادم MCP باسم "{name}"' },
    { en: 'No MCP servers are configured. Add one with `claude mcp add`.', ar: 'لا خوادم MCP مضافة. لإضافة خادم: `claude mcp add`' },
    { en: 'There\'s no MCP server named "{name}". Run `/mcp` in the terminal to see configured servers.', ar: 'لا خادم MCP باسم "{name}". لعرض الخوادم المضافة: `/mcp` في الطرفية.' },
    ...counts(['{n} MCP servers: {n2} connected, {n3} not connected, {n4} disabled. Use `/mcp` in the terminal for details.', '{n} MCP server: {n2} connected, {n3} not connected, {n4} disabled. Use `/mcp` in the terminal for details.'], '{n}: المتصل {n2}، وغير المتصل {n3}، والمتوقف {n4}. للتفاصيل: `/mcp` في الطرفية.', { n: servers }),
    { en: "Reconnect, enable, and disable aren't available in this session.", ar: 'إعادة الاتصال بالخوادم وتشغيلها وإيقافها غير متاحة في هذه الجلسة.' },
    { en: '"{action}" isn\'t a recognized /mcp action. Try reconnect, enable, or disable.', ar: 'لا أمر فرعي في /mcp باسم "{action}". المتاح: reconnect أو enable أو disable.' },
    { en: 'Usage: /mcp [reconnect|enable|disable [<server>|all]]. With no server name, applies to all.', ar: 'الاستعمال: /mcp، وبعده اختياريًا reconnect أو enable أو disable، ثم اسم الخادم أو all. ودون اسم خادم يشمل الأمر الخوادم كلها.' },
    { en: 'All MCP servers are already off', ar: 'خوادم MCP كلها متوقفة من قبل' },
    { en: 'Turned off MCP server "{name}"', ar: 'أُوقف خادم MCP المسمّى "{name}"' },
    { en: 'Turned on MCP server "{name}"', ar: 'شُغّل خادم MCP المسمّى "{name}"' },
    { en: 'MCP server "{name}" is already off', ar: 'خادم MCP المسمّى "{name}" متوقف من قبل' },
    { en: 'MCP server "{name}" is already on', ar: 'خادم MCP المسمّى "{name}" يعمل من قبل' },
    ...counts(['Turned off {n} MCP servers', 'Turned off {n} MCP server'], '{n}', { n: turnedOff }),
    ...counts(['Turned on {n} MCP servers', 'Turned on {n} MCP server'], '{n}', { n: turnedOn }),
    { en: "Couldn't reconnect to {name}", ar: 'تعذّرت إعادة الاتصال بالخادم {name}' },
    { en: 'Reconnected {n} of {n2} MCP server ({n3} still not connected · run /mcp to check)', ar: 'أُعيد الاتصال بعدد {n} من أصل {n2} من خوادم MCP، وعدد ما بقي بلا اتصال {n3} · للتحقق: /mcp' },
    { en: 'Reconnected {n} of {n2} MCP servers ({n3} still not connected · run /mcp to check)', ar: 'أُعيد الاتصال بعدد {n} من أصل {n2} من خوادم MCP، وعدد ما بقي بلا اتصال {n3} · للتحقق: /mcp' },
    { en: "Can't open MCP settings while no terminal is attached to this background session. This session now shows \"needs input\" in agent view — open it and run /mcp to manage servers, or use `/mcp enable|disable|reconnect <server>` to steer without the panel.", ar: 'لا يمكن فتح إعدادات MCP ولا طرفية متصلة بهذه الجلسة الخلفية. تظهر الجلسة الآن في عرض الوكلاء بانتظار ردك. لإدارة الخوادم يلزم فتحها ثم /mcp، ويمكن استعمال /mcp دون اللوحة، وبعده enable أو disable أو reconnect ثم اسم الخادم.' },
  ],

  memory: [
    { en: 'Closed memory', ar: 'أُغلقت نافذة الذاكرة' },
    { en: 'Opened {path}', ar: 'فُتح {path}' },
    { en: 'Opened {path}\n\n{quote}Using {variable}="{editor}". To change editor, set $EDITOR or $VISUAL environment variable.', ar: 'فُتح {path}\n\n{quote}المحرر "{editor}" من المتغير {variable}. لتغيير المحرر يلزم تعيين متغير البيئة $EDITOR أو $VISUAL.' },
  ],

  model: [
    { en: 'Kept model as {model}', ar: 'بقي النموذج كما هو: {model}' },
    { en: 'Kept model as `{model} (default)`', ar: 'بقي النموذج كما هو: `{model}`، وهو الافتراضي' },
    { en: 'Set model to {model}', ar: 'النموذج الآن {model}' },
    { en: 'Set model to {model} and saved as your default for new sessions', ar: 'النموذج الآن {model}، وحُفظ افتراضيًا للجلسات الجديدة' },
    { en: 'Set model to `{model} (default)` and saved as your default for new sessions', ar: 'النموذج الآن `{model}`، وهو الافتراضي، وحُفظ للجلسات الجديدة' },
    { en: 'Set model to `Opus in plan mode, else Sonnet` and saved as your default for new sessions', ar: 'النموذج الآن Opus في وضع الخطة وSonnet في غيره، وحُفظ افتراضيًا للجلسات الجديدة' },
    ...modelNames.flatMap(([en, ar]): Phrase[] => [
      { en: `Set model to ${en} for this session only`, ar: `النموذج الآن ${ar}، لهذه الجلسة فقط` },
      { en: `Current model: ${en}`, ar: `النموذج الحالي: ${ar}` },
      { en: `Current model: ${en} (effort: {level})`, ar: `النموذج الحالي: ${ar}، ومستوى الجهد {level}` },
    ]),
    ...fastNotes.map(([en, ar]): Phrase => ({ en, ar })),
    { en: 'Usage: /model <name>. Available: {models}, default, or a full model ID.', ar: 'الاستعمال: /model ثم الاسم. المتاح: {models}، أو default، أو المعرّف الكامل لأي نموذج.' },
    { en: "Model '{model}' is not available. Your organization restricts model selection.", ar: 'النموذج "{model}" غير متاح. تقيّد منظمتك اختيار النماذج.' },
    { en: "couldn't save it as your default: {path} can't be written ({code})", ar: 'تعذّر حفظه افتراضيًا: لا يمكن الكتابة في {path}، والرمز {code}' },
    { en: 'ANTHROPIC_MODEL is set to', ar: 'المتغير ANTHROPIC_MODEL معيّن إلى' },
    { en: '— new sessions use that while it is set', ar: 'وتستعمله الجلسات الجديدة ما دام معيّنًا' },
    { en: 'Claude Code doesn\'t recognize the model "{model}", so it assumes a context window of {size} tokens. Update Claude Code, or see {url} to set the window.', ar: 'لا يعرف Claude Code النموذج "{model}"، فيفترض أن نافذة السياق {size} من الرموز. يلزم تحديث Claude Code، أو ضبط النافذة كما في {url}' },
    { en: 'Claude Code doesn\'t recognize the model "{model}". Did you mean "{model2}"?', ar: 'لا يعرف Claude Code النموذج "{model}". هل المقصود "{model2}"؟' },
    { en: 'Model "{model}" is not a recognized model id. Did you mean \'{model2}\'?', ar: 'لا نموذج معروف بالمعرّف "{model}". هل المقصود "{model2}"؟' },
    { en: "Model '{model}' not found", ar: 'لم يُعثر على النموذج "{model}"' },
    { en: 'Couldn\'t confirm model "{model}" with the API. Try again, or run /model to see available models.', ar: 'تعذّر التحقق من النموذج "{model}" لدى API. تلزم إعادة المحاولة، ولعرض النماذج المتاحة: /model' },
    { en: 'API error: {error} · model not changed', ar: 'خطأ في API: {error} · لم يتغير النموذج' },
    { en: 'Model "{model}" is restricted by your organization\'s settings. Using {model2} instead.', ar: 'تمنع إعدادات منظمتك النموذج "{model}". ويُستعمل {model2} بدلًا منه.' },
    { en: "Model '{model}' is restricted by your organization's settings. Run /model to choose a different model.", ar: 'تمنع إعدادات منظمتك النموذج "{model}". لاختيار نموذج آخر: /model' },
    { en: "Your organization's default ({model}) applies on restart", ar: 'يبدأ أثر النموذج الافتراضي لمنظمتك عند إعادة التشغيل: {model}' },
    { en: 'Can\'t switch to the default model: your organization\'s managed settings block it ({model}) in "deniedModels", and none of the models they allow can be used as the default instead. Ask your administrator to update "deniedModels" or "availableModels".', ar: 'لا يمكن الانتقال إلى النموذج الافتراضي {model}: تمنعه إعدادات منظمتك في "deniedModels"، ولا يصلح أي نموذج تسمح به ليكون الافتراضي بدلًا منه. يلزم الطلب من مدير المنظمة أن يحدّث "deniedModels" أو "availableModels".' },
    { en: 'Model switch to {model} was blocked by a PreModelSwitch hook: {reason}', ar: 'منع خطاف PreModelSwitch الانتقال إلى النموذج {model}: {reason}' },
    { en: 'Switched back to {model} because {model2} is not available to you on {provider}', ar: 'عاد العمل إلى {model} لأن {model2} غير متاح لك في {provider}' },
  ],

  'output-style': [
    { en: 'Output style: {style}', ar: 'أسلوب الرد: {style}' },
    { en: 'Available styles:', ar: 'الأساليب المتاحة:' },
    { en: '- default', ar: '- الأسلوب الافتراضي: default' },
    { en: '- default (current)', ar: '- الأسلوب الافتراضي، وهو الحالي: default' },
    ...[
      ['Proactive', 'Claude executes immediately, minimizes interruptions, and prefers action over planning', 'ينفذ Claude فورًا، ويقلل المقاطعات، ويقدّم العمل على التخطيط'],
      ['Concise', 'Claude responds tersely, leading with results and skipping preamble and narration', 'يرد Claude باختصار، ويبدأ بالنتائج، ويترك المقدمات والسرد'],
      ['Explanatory', 'Claude explains its implementation choices and codebase patterns', 'يشرح Claude اختياراته في التنفيذ والأنماط المتبعة في الشيفرة'],
      ['Learning', 'Claude pauses and asks you to write small pieces of code for hands-on practice', 'يتوقف Claude ويطلب منك كتابة أجزاء صغيرة من الشيفرة للتدرب بنفسك'],
    ].flatMap(([name, en, ar]): Phrase[] => [
      { en: `- ${name}: ${en}`, ar: `- أسلوب ${name}: ${ar}` },
      { en: `- ${name} (current): ${en}`, ar: `- أسلوب ${name}، وهو الحالي: ${ar}` },
    ]),
    { en: '- {name} (current): {description}', ar: '- أسلوب {name}، وهو الحالي: {description}' },
    { en: 'Usage: /output-style <style>', ar: 'الاستعمال: /output-style ثم اسم الأسلوب' },
    { en: 'Output style set to {style}', ar: 'أسلوب الرد الآن: {style}' },
    { en: 'Unknown output style "{style}". Available styles: {styles}', ar: 'أسلوب رد غير معروف: "{style}". الأساليب المتاحة: {styles}' },
    { en: "Custom output styles can't be selected over Remote Control or from a relayed message. Select one in the session itself, or pick a built-in style here.", ar: 'لا يمكن اختيار أساليب الرد المخصصة عبر التحكم عن بُعد أو من رسالة محوّلة. يلزم اختيارها في الجلسة نفسها، أو اختيار أسلوب مدمج هنا.' },
    stylesNotLoaded,
  ],

  permissions: [{ en: 'Deleted allow rule {rule}', ar: 'حُذفت قاعدة السماح {rule}' }],

  plan: [
    { en: 'Turned on plan mode', ar: 'شُغّل وضع الخطة' },
    { en: 'Already in plan mode. No plan written yet.', ar: 'وضع الخطة مفعّل من قبل. لم تُكتب خطة بعد.' },
  ],

  plugin: [
    { en: 'No plugins installed yet. Add one with /plugin install.', ar: 'لا إضافات مثبتة بعد. لتثبيت إضافة: /plugin install' },
    { en: 'Plugin "{name}" not found in any marketplace', ar: 'لم يُعثر على الإضافة "{name}" في أي متجر إضافات' },
    { en: 'Plugin "{name}" not found in marketplace "{market}"', ar: 'لم يُعثر على الإضافة "{name}" في متجر الإضافات "{market}"' },
    { en: 'Plugin "{name}" isn\'t installed in this project', ar: 'الإضافة "{name}" غير مثبتة في هذا المشروع' },
    { en: 'Marketplace "{market}" not found', ar: 'لم يُعثر على متجر الإضافات "{market}"' },
    { en: 'Plugin is now active.', ar: 'الإضافة تعمل الآن.' },
    { en: 'Run /reload-plugins to apply.', ar: 'لتطبيق التغيير: /reload-plugins' },
    { en: 'Plugins changed. Run /reload-plugins to activate.', ar: 'تغيّرت الإضافات. لتفعيل التغيير: /reload-plugins' },
    { en: 'Plugin "{name}" is required by your organization and can\'t be disabled here. Contact your admin to change it.', ar: 'تشترط منظمتك الإضافة "{name}"، ولا يمكن إيقافها هنا. لتغيير ذلك يلزم التواصل مع مدير المنظمة.' },
    { en: 'Added marketplace: {market}', ar: 'أُضيف متجر الإضافات: {market}' },
    { en: 'Added marketplace: {market} (declared in user settings)', ar: 'أُضيف متجر الإضافات {market}، وهو مسجّل في إعدادات المستخدم' },
    { en: 'Marketplace "{market}" is already added from a different source ({source}). To use this source instead, remove that marketplace first with {command}.', ar: 'متجر الإضافات "{market}" مضاف من قبل من مصدر آخر: {source}. لاستعمال هذا المصدر بدلًا منه يلزم حذف ذلك المتجر أولًا: {command}' },
    { en: 'Configured marketplaces:', ar: 'متاجر الإضافات المضافة:' },
    { en: 'No marketplaces configured', ar: 'لا متاجر إضافات مضافة' },
    ...counts(['{mark} Updated {n} marketplaces', '{mark} Updated {n} marketplace'], '{mark} {n}', { n: updatedMarkets }),
    ...counts(['{mark} Removed {n} marketplaces', '{mark} Removed {n} marketplace'], '{mark} {n}', { n: removedMarkets }),
    { en: 'Validating plugin manifest: {path}', ar: 'فحص ملف تعريف الإضافة: {path}' },
    { en: 'Validating marketplace manifest: {path}', ar: 'فحص ملف تعريف متجر الإضافات: {path}' },
    ...counts(['{mark} Found {n} errors:', '{mark} Found {n} error:'], '{mark} {n}:', { n: errorsFound }),
    ...counts(['{mark} Found {n} warnings:', '{mark} Found {n} warning:'], '{mark} {n}:', { n: warningsFound }),
    { en: '• directory: No manifest found in directory. Expected .claude-plugin/marketplace.json or .claude-plugin/plugin.json', ar: '• المجلد: لا ملف تعريف فيه. المتوقع .claude-plugin/marketplace.json أو .claude-plugin/plugin.json' },
    { en: '• description: No marketplace description provided. Adding a description helps users understand what this marketplace offers', ar: '• الحقل description: لا وصف لمتجر الإضافات. يساعد الوصف المستخدمين على معرفة ما يقدمه المتجر' },
    { en: '• {place} → author: No author information provided. Consider adding author details for plugin attribution', ar: '• الحقل author في {place}: لا معلومات عن صاحب الإضافة. يحسن ذكرها لتُنسب الإضافة إليه' },
    { en: '{mark} Validation passed', ar: '{mark} نجح الفحص' },
    { en: '{mark} Validation passed with warnings', ar: '{mark} نجح الفحص مع تحذيرات' },
    { en: '{mark} Validation failed', ar: '{mark} فشل الفحص' },
    // The page that /plugin help prints
    { en: 'Plugin commands', ar: 'أوامر الإضافات' },
    { en: 'Installation:', ar: 'التثبيت:' },
    { en: '/plugin install - Browse and install plugins', ar: 'لتصفح الإضافات وتثبيتها: /plugin install' },
    { en: '/plugin install <marketplace> - Install from a marketplace', ar: 'للتثبيت من متجر إضافات: /plugin install ثم اسم المتجر' },
    { en: '/plugin install <plugin> - Install a plugin', ar: 'لتثبيت إضافة: /plugin install ثم اسم الإضافة' },
    { en: '/plugin install <plugin>@<market> - Install plugin from marketplace', ar: 'لتثبيت إضافة من متجر معيّن: /plugin install ثم اسم الإضافة، ثم @ واسم المتجر دون مسافة' },
    { en: '/plugin install <plugin> --marketplace <source> - Install plugin from a marketplace source, adding it first', ar: 'لإضافة متجر من مصدره ثم تثبيت إضافة منه: /plugin install ثم اسم الإضافة، ثم --marketplace والمصدر' },
    { en: 'Management:', ar: 'الإدارة:' },
    { en: '/plugin list [--enabled|--disabled] - List installed plugins', ar: 'لعرض الإضافات المثبتة: /plugin list، وللمفعّلة وحدها --enabled وللمتوقفة وحدها --disabled' },
    { en: '/plugin manage [plugin] - Manage installed plugins', ar: 'لإدارة الإضافات المثبتة: /plugin manage، واسم الإضافة بعده اختياري' },
    { en: '/plugin directory [query] - Search the Anthropic Directory in Discover', ar: 'للبحث في Anthropic Directory من Discover: /plugin directory، وكلمة البحث بعده اختيارية' },
    { en: '/plugin enable <plugin> - Turn on a plugin', ar: 'لتشغيل إضافة: /plugin enable ثم اسمها' },
    { en: '/plugin disable <plugin> - Turn off a plugin', ar: 'لإيقاف إضافة: /plugin disable ثم اسمها' },
    { en: '/plugin configure <plugin> - Set plugin options', ar: 'لضبط خيارات إضافة: /plugin configure ثم اسمها' },
    { en: '/plugin uninstall <plugin> - Uninstall a plugin', ar: 'لإلغاء تثبيت إضافة: /plugin uninstall ثم اسمها' },
    { en: 'Marketplaces:', ar: 'متاجر الإضافات:' },
    { en: '/plugin marketplace - Manage marketplaces', ar: 'لإدارة متاجر الإضافات: /plugin marketplace' },
    { en: '/plugin marketplace add - Add a marketplace', ar: 'لإضافة متجر: /plugin marketplace add' },
    { en: '/plugin marketplace add <path/url> - Add marketplace directly', ar: 'لإضافة متجر مباشرة: /plugin marketplace add ثم المسار أو الرابط' },
    { en: '/plugin marketplace update - Update marketplaces', ar: 'لتحديث المتاجر: /plugin marketplace update' },
    { en: '/plugin marketplace update <name> - Update one marketplace', ar: 'لتحديث متجر واحد: /plugin marketplace update ثم اسمه' },
    { en: '/plugin marketplace remove - Remove a marketplace', ar: 'لحذف متجر: /plugin marketplace remove' },
    { en: '/plugin marketplace remove <name> - Remove one marketplace', ar: 'لحذف متجر بعينه: /plugin marketplace remove ثم اسمه' },
    { en: '/plugin marketplace list - List all marketplaces', ar: 'لعرض كل المتاجر: /plugin marketplace list' },
    { en: 'Validation:', ar: 'الفحص:' },
    { en: '/plugin validate <path> - Validate a manifest file or directory', ar: 'لفحص ملف تعريف أو مجلد: /plugin validate ثم المسار' },
    { en: '/plugin tag [path] [--push] [--dry-run] [-f] - Create a release tag for the plugin', ar: 'لإنشاء وسم إصدار للإضافة: /plugin tag، وبعده اختياريًا المسار و--push و--dry-run و-f' },
    { en: 'Other:', ar: 'أوامر أخرى:' },
    { en: '/plugin - Open the plugin menu', ar: 'لفتح قائمة الإضافات: /plugin' },
    { en: '/plugin help - Show this help', ar: 'لعرض هذه المساعدة: /plugin help' },
    { en: '/plugins - Same as /plugin', ar: 'مثل /plugin تمامًا: /plugins' },
  ],

  powerup: [{ en: 'Power-ups closed', ar: 'أُغلقت الدروس' }],

  'privacy-settings': [{ en: 'Unable to fetch your privacy settings at this time', ar: 'تعذّر جلب إعدادات الخصوصية الآن' }],

  recap: [
    ...errors,
    { en: 'Nothing to recap yet — send a message first.', ar: 'لا شيء لتلخيصه بعد. يلزم إرسال رسالة أولًا.' },
    { en: "/recap only runs when you ask for it yourself in this session: from the terminal, the Claude app or claude.ai/code, or over Remote Control. A message relayed from Slack, Teams or a project thread, or sent by a scheduled task or another program, can't request it.", ar: 'لا يعمل /recap إلا بطلبك أنت في هذه الجلسة: من الطرفية أو تطبيق Claude أو claude.ai/code أو عبر التحكم عن بُعد. ولا تستطيع طلبه رسالة محوّلة من Slack أو Teams أو من محادثة مشروع، ولا رسالة ترسلها مهمة مجدولة أو برنامج آخر.' },
  ],

  'reload-plugins': [
    ...counts(['Reloaded: {n} plugins', 'Reloaded: {n} plugin'], 'أُعيد التحميل: {n}', { n: plugins }),
    ...counts(['{n} skills', '{n} skill'], '{n}', { n: skills }),
    ...counts(['{n} agents', '{n} agent'], '{n}', { n: agents }),
    ...counts(['{n} hooks', '{n} hook'], '{n}', { n: hooks }),
    ...counts(['{n} plugin MCP servers', '{n} plugin MCP server'], '{n}', { n: mcpServers }),
    ...counts(['{n} plugin LSP servers', '{n} plugin LSP server'], '{n}', { n: lspServers }),
    ...counts(['{n} errors during load. Run /plugin for details.', '{n} error during load. Run /plugin for details.'], '{n}. للتفاصيل: /plugin', { n: loadErrors }),
    { en: 'Plugin MCP server changes take effect in your next session.', ar: 'التغييرات في خوادم MCP الآتية من الإضافات يظهر أثرها في جلستك التالية.' },
    { en: 'This reload changes MCP tools ({server}) — your next message will re-read the whole conversation instead of using the cache. Run /reload-plugins --force to apply.', ar: 'ستغيّر إعادة التحميل هذه أدوات MCP من {server}، وستُقرأ المحادثة كلها من جديد مع رسالتك التالية بدلًا من الذاكرة المخبئية. للتطبيق: /reload-plugins --force' },
    { en: 'This reload adds the LSP tool — your next message will re-read the whole conversation instead of using the cache. Run /reload-plugins --force to apply.', ar: 'ستضيف إعادة التحميل هذه أداة LSP، وستُقرأ المحادثة كلها من جديد مع رسالتك التالية بدلًا من الذاكرة المخبئية. للتطبيق: /reload-plugins --force' },
    { en: 'This reload removes the LSP tool — your next message will re-read the whole conversation instead of using the cache. Run /reload-plugins --force to apply.', ar: 'ستحذف إعادة التحميل هذه أداة LSP، وستُقرأ المحادثة كلها من جديد مع رسالتك التالية بدلًا من الذاكرة المخبئية. للتطبيق: /reload-plugins --force' },
  ],

  'reload-skills': [
    ...counts(['Reloaded skills: {n} skills available (none added or removed).', 'Reloaded skills: {n} skill available (none added or removed).'], 'أُعيدت قراءة المهارات، والمتاح: {n}. لم يُضف شيء ولم يُحذف.', { n: skills }),
    ...counts(['Reloaded skills: {n} skills available ({n2} added).', 'Reloaded skills: {n} skill available ({n2} added).'], 'أُعيدت قراءة المهارات، والمتاح: {n}. والمضاف: {n2}.', { n: skills, n2: skills }),
    ...counts(['Reloaded skills: {n} skills available ({n2} removed).', 'Reloaded skills: {n} skill available ({n2} removed).'], 'أُعيدت قراءة المهارات، والمتاح: {n}. والمحذوف: {n2}.', { n: skills, n2: skills }),
    ...counts(['Reloaded skills: {n} skills available ({n2} added, {n3} removed).', 'Reloaded skills: {n} skill available ({n2} added, {n3} removed).'], 'أُعيدت قراءة المهارات، والمتاح: {n}. والمضاف: {n2}، والمحذوف: {n3}.', { n: skills, n2: skills, n3: skills }),
  ],

  'remote-control': [
    { en: "Remote Control is disabled by your organization's policy", ar: 'أوقفت سياسة منظمتك التحكم عن بُعد' },
    { en: 'Remote Control requires a claude.ai subscription.', ar: 'يحتاج التحكم عن بُعد إلى اشتراك في claude.ai.' },
    { en: '/remote-control requires a claude.ai subscription.', ar: 'يحتاج الأمر /remote-control إلى اشتراك في claude.ai.' },
    { en: "Remote Control isn't connected.", ar: 'التحكم عن بُعد غير متصل.' },
    { en: 'Remote Control is already on. This session connected automatically when it started.', ar: 'التحكم عن بُعد مفعّل من قبل. اتصلت هذه الجلسة تلقائيًا عند بدئها.' },
    { en: 'Previous session is unavailable — run /remote-control to start a new one', ar: 'الجلسة السابقة غير متاحة. لبدء جلسة جديدة: /remote-control' },
    { en: 'Trusted devices now required — run /remote-control to start a new session', ar: 'صارت الأجهزة الموثوقة شرطًا. لبدء جلسة جديدة: /remote-control' },
    { en: 'Remote Control could not verify the signed-in account — run /remote-control to reconnect', ar: 'تعذّر على التحكم عن بُعد التحقق من الحساب المسجّل دخوله. لإعادة الاتصال: /remote-control' },
    { en: "Couldn't verify your organization's policy for remote control.", ar: 'تعذّر التحقق من سياسة منظمتك في التحكم عن بُعد.' },
    { en: 'Remote Control is only available when using Claude via api.anthropic.com. {variable} is set, so this session is using {provider} — unset it (or run in a shell without it) to use Remote Control.', ar: 'التحكم عن بُعد متاح فقط عند استعمال Claude عن طريق api.anthropic.com. المتغير {variable} معيّن، فتستعمل هذه الجلسة {provider}. لاستعمال التحكم عن بُعد يلزم إلغاء تعيينه أو التشغيل من طرفية ليس فيها.' },
  ],

  rename: [
    { en: 'Session renamed to: {name}', ar: 'اسم الجلسة الآن: {name}' },
    { en: 'Session renamed to: {name} ("{taken}" is held by another live session on this machine)', ar: 'اسم الجلسة الآن: {name}، لأن الاسم "{taken}" لجلسة أخرى تعمل على هذا الجهاز' },
    { en: "Couldn't generate a name: no conversation yet. Usage: /rename <name>", ar: 'تعذّر توليد اسم: لا محادثة بعد. الاستعمال: /rename ثم الاسم' },
    { en: 'That name is empty once invisible characters are removed. Usage: /rename <name>', ar: 'لا يبقى من هذا الاسم شيء بعد حذف الحروف الخفية. الاستعمال: /rename ثم الاسم' },
  ],

  restart,

  resume: [
    { en: 'Resume cancelled', ar: 'أُلغي الاستئناف' },
    { en: 'Session {id} was not found.', ar: 'لم يُعثر على الجلسة {id}.' },
    { en: 'No conversation found with session ID: {id}', ar: 'لا محادثة بمعرّف الجلسة: {id}' },
    ...counts(['Found {n} sessions matching {text}. Run /resume to pick one.', 'Found {n} session matching {text}. Run /resume to pick one.'], 'وُجد: {n} {text}. لاختيار جلسة: /resume', { n: sessionsFound }),
    { en: 'No sessions match', ar: 'لا جلسات مطابقة' },
    { en: 'Opening "{title}", running in the background ({id})', ar: 'فتح الجلسة "{title}"، وهي تعمل في الخلفية، ومعرّفها {id}' },
    { en: 'This conversation is already open in another running Claude session — use that one, or close it and try again', ar: 'هذه المحادثة مفتوحة من قبل في جلسة Claude أخرى تعمل. يلزم استعمال تلك الجلسة، أو إغلاقها ثم إعادة المحاولة' },
    { en: 'Failed to resume the conversation.', ar: 'فشل استئناف المحادثة.' },
    { en: 'Run claude --resume {id} to retry, or claude to start a new session.', ar: 'لإعادة المحاولة: claude --resume {id}، ولبدء جلسة جديدة: claude' },
  ],

  rewind: [
    ...counts(
      ['Restored the code, but skipped {n} files: the tracked path is (or became) a link or other non-regular file, its directory changed since the checkpoint, or its backup could not be safely read. Skipped files were left untouched — run with --debug for the paths.', 'Restored the code, but skipped {n} file: the tracked path is (or became) a link or other non-regular file, its directory changed since the checkpoint, or its backup could not be safely read. Skipped files were left untouched — run with --debug for the paths.'],
      'أُرجعت الشيفرة، لكن {n}: المسار رابط أو صار رابطًا أو ملفًا غير عادي، أو تغيّر مجلده بعد نقطة الرجوع، أو تعذّرت قراءة نسخته الاحتياطية بأمان. ما تُخطّي بقي كما هو، ولمعرفة المسارات يلزم التشغيل مع --debug',
      { n: skipped },
    ),
    { en: 'Failed to restore the code:', ar: 'فشل إرجاع الشيفرة:' },
    ...counts(['No files were restored: {n} files failed (backup missing, or the file could not be updated)', 'No files were restored: {n} file failed (backup missing, or the file could not be updated)'], 'لم يُستعد أي ملف: {n}، لأن النسخة الاحتياطية مفقودة أو تعذّر تحديث الملف', { n: failedFiles }),
    ...counts(["Couldn't restore {n} files: the backup is missing or the file can't be written", "Couldn't restore {n} file: the backup is missing or the file can't be written"], '{n}: النسخة الاحتياطية مفقودة أو لا يمكن الكتابة في الملف', { n: unrestored }),
    ...counts(['Kept {n} files created since then, because a restore failed', 'Kept {n} file created since then, because a restore failed'], '{n} بعد تلك النقطة، لأن الاستعادة فشلت', { n: keptFiles }),
    { en: 'The file backups are still being copied. Nothing was changed. Try again in a moment.', ar: 'ما زال إعداد النسخ الاحتياطية للملفات جاريًا. لم يتغير شيء. تلزم إعادة المحاولة بعد قليل.' },
  ],

  sandbox: [
    { en: 'Sandboxing only works on macOS, Linux, and WSL2.', ar: 'يعمل المعزل على macOS وLinux وWSL2 فقط.' },
    { en: '✓ Sandbox enabled with regular bash permissions', ar: '✓ شُغّل المعزل مع أذونات Bash المعتادة' },
    { en: 'Nothing excluded.', ar: 'لم يُستثنَ شيء.' },
    { en: "Sandbox settings not changed: {path} couldn't be updated", ar: 'لم تتغير إعدادات المعزل: تعذّر تحديث {path}' },
    { en: "Sandbox settings can't be changed here", ar: 'لا يمكن تغيير إعدادات المعزل هنا' },
    { en: 'Sandbox settings are overridden by a higher-priority configuration', ar: 'لإعدادات المعزل ضبط آخر أعلى أولوية يحل محلها' },
  ],

  'scroll-speed': [
    { en: 'Scroll speed unchanged', ar: 'لم تتغير سرعة التمرير' },
    ...counts(['Scroll speed set to {n} lines per notch', 'Scroll speed set to {n} line per notch'], 'سرعة التمرير الآن: تحرّك كل درجة من عجلة الفأرة {n}', { n: speed }),
    ...counts(['Scroll speed reset to auto ({n} lines per notch)', 'Scroll speed reset to auto ({n} line per notch)'], 'عادت سرعة التمرير إلى auto: تحرّك كل درجة من عجلة الفأرة {n}', { n: speed }),
    { en: 'saved to {path}', ar: 'حُفظت في {path}' },
    { en: 'removed from {path}', ar: 'حُذفت من {path}' },
  ],

  ship: watch,

  'skill-doctor': [{ en: 'Skill usage reports are not available on this connection.', ar: 'تقارير استعمال المهارات غير متاحة عبر هذا الاتصال.' }],

  steward: watch,

  subtask: [
    { en: 'Usage: /subtask \\<task\\>', ar: 'الاستعمال: /subtask ثم المهمة' },
    { en: 'Usage: /subtask <task>', ar: 'الاستعمال: /subtask ثم المهمة' },
  ],

  'terminal-setup': [
    { en: 'Installed {terminal} terminal Shift+Enter key binding', ar: 'أُضيف اختصار Shift+Enter إلى طرفية {terminal}' },
    { en: '{terminal} terminal Shift+Enter key binding already configured', ar: 'اختصار Shift+Enter مضبوط من قبل في طرفية {terminal}' },
    { en: "Couldn't update your Zed keymap, so it was left unchanged.", ar: 'تعذّر تحديث اختصارات Zed، فبقيت كما هي.' },
    { en: 'To add the binding yourself, add this block to the keymap array in {path}:', ar: 'لإضافة الاختصار يدويًا تُضاف هذه الكتلة إلى مصفوفة الاختصارات في {path}:' },
  ],

  theme: [
    { en: 'Theme set to {theme}', ar: 'نسق الألوان الآن: {theme}' },
    { en: 'Set theme to {theme}', ar: 'نسق الألوان الآن: {theme}' },
  ],

  tui: [
    { en: 'Current renderer: {renderer}. Usage: /tui <classic|fullscreen>', ar: 'طريقة العرض الحالية: {renderer}. الاستعمال: /tui ثم classic أو fullscreen' },
    { en: 'Unknown renderer "{renderer}". Usage: /tui <classic|fullscreen>', ar: 'طريقة عرض غير معروفة: "{renderer}". الاستعمال: /tui ثم classic أو fullscreen' },
    { en: 'Already using the {renderer} renderer.', ar: 'طريقة العرض {renderer} مستعملة من قبل.' },
    { en: "Cannot switch renderers in this session — it has restrictions a restart can't carry over (permission rules set for this session only). Nothing was changed. Running /tui fullscreen in a session started without them switches every later session too.", ar: 'لا يمكن تغيير طريقة العرض في هذه الجلسة: فيها قيود لا تنتقل مع إعادة التشغيل، وهي قواعد أذونات حُددت لهذه الجلسة فقط. لم يتغير شيء. وتشغيل /tui fullscreen في جلسة بدأت دونها يغيّر كل جلسة لاحقة أيضًا.' },
  ],

  ultrareview,

  update: restart,

  usage,

  'usage-credits': [
    { en: 'Request sent to your admin', ar: 'أُرسل الطلب إلى مدير المنظمة' },
    { en: 'Could not update your spend limit: {reason}', ar: 'تعذّر تحديث حد الإنفاق: {reason}' },
  ],

  voice: [
    { en: 'Turned on voice mode ({mode}). Hold space to record. Dictation language: {language} (/config to change).', ar: 'شُغّل الإملاء الصوتي بطريقة {mode}. للتسجيل: الضغط المستمر على space. لغة الإملاء {language}، ولتغييرها: /config' },
    { en: 'Voice mode needs a Claude.ai account', ar: 'يحتاج الإملاء الصوتي إلى حساب على Claude.ai' },
    { en: "Voice mode is disabled by your organization's policy", ar: 'أوقفت سياسة منظمتك الإملاء الصوتي' },
    { en: "Voice mode needs a microphone, and SoX couldn't open one", ar: 'يحتاج الإملاء الصوتي إلى ميكروفون، ولم يستطع SoX فتح واحد' },
    { en: 'Voice mode could not find a working audio recorder in WSL', ar: 'لم يعثر الإملاء الصوتي على مسجّل صوت يعمل في WSL' },
    { en: "/voice isn't available with {provider}", ar: 'الأمر /voice غير متاح مع {provider}' },
  ],

  'web-setup': [
    { en: "GitHub isn't connected to your Claude account, so this repository can't be cloned in the cloud. Run /web-setup to connect with your GitHub CLI login, or connect on the web at {url}", ar: 'حساب GitHub غير مربوط بحسابك في Claude، فلا يمكن استنساخ هذا المستودع في السحابة. للربط بتسجيل دخولك في GitHub CLI: /web-setup، وللربط من الويب: {url}' },
    { en: "Your GitHub organization has an IP allowlist that is blocking Claude. Add Claude's IP ranges to your GitHub allowlist.", ar: 'لمنظمتك على GitHub قائمة عناوين IP مسموح بها، وهي تمنع Claude. يلزم إضافة نطاقات عناوين Claude إلى القائمة.' },
    { en: 'Your GitHub organization requires single sign-on. Disconnect and reconnect GitHub on the Connectors page in Claude on the web, click Authorize next to your organization when GitHub asks, then try again.', ar: 'تشترط منظمتك على GitHub تسجيل الدخول الموحّد. يلزم فصل GitHub ثم ربطه من جديد في صفحة Connectors في Claude على الويب، واختيار Authorize بجانب منظمتك حين يسأل GitHub، ثم إعادة المحاولة.' },
    { en: 'Single sign-on authorization needed', ar: 'يلزم التفويض بتسجيل الدخول الموحّد' },
    { en: "{repo} belongs to an organization that enforces SAML single sign-on, and your GitHub CLI token isn't authorized for it yet.", ar: 'المستودع {repo} لمنظمة تشترط تسجيل الدخول الموحّد SAML، ورمز GitHub CLI الذي لديك غير مفوّض لها بعد.' },
  ],

  'workflow-launch-exec': [{ en: 'workflow-launch-exec: no pending launch handoff for this invocation (expected when a restored session replays the dispatch turn); nothing executed.', ar: 'لا سير عمل بانتظار التنفيذ في هذا الاستدعاء، فلم يُنفَّذ شيء. وهذا متوقع حين تعيد جلسة مستعادة تشغيل الدور الذي أُطلق فيه سير العمل.' }],
}
