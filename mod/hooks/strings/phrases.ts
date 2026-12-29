import type { Phrase, Plural } from './types'

const agents: Plural = { zero: 'وكلاء في الخلفية', one: 'وكيل واحد في الخلفية', two: 'وكيلين في الخلفية', few: '{n} وكلاء في الخلفية', many: '{n} وكيلًا في الخلفية', other: '{n} وكيل في الخلفية' }
const workflows: Plural = { zero: 'سير العمل', one: 'سير عمل واحد', two: 'عمليتي سير عمل', few: '{n} عمليات سير عمل', many: '{n} عملية سير عمل', other: '{n} عملية سير عمل' }

/** What a finished turn still waits for. Each form reads after «بانتظار». */
export const waiting: { agents: Plural; workflows: Plural } = { agents, workflows }

const serverCount: Plural = { zero: 'لا خوادم MCP تحتاج', one: 'خادم MCP واحد يحتاج', two: 'خادما MCP يحتاجان', few: '{n} خوادم MCP تحتاج', many: '{n} خادم MCP يحتاج', other: '{n} خادم MCP يحتاج' }
const moreNotices: Plural = { zero: 'لا إشعارات مخفية', one: 'إشعار آخر مخفي', two: 'إشعاران آخران مخفيان', few: '{n} إشعارات أخرى مخفية', many: '{n} إشعارًا آخر مخفيًا', other: '{n} إشعار آخر مخفي' }
const days: Plural = { zero: 'اليوم', one: 'بعد يوم واحد', two: 'بعد يومين', few: 'بعد {n} أيام', many: 'بعد {n} يومًا', other: 'بعد {n} يوم' }
const waitingAgents: Plural = { zero: 'لا وكلاء', one: 'وكيل واحد', two: 'وكيلان', few: '{n} وكلاء', many: '{n} وكيلًا', other: '{n} وكيل' }
const runningShells: Plural = { zero: 'لا أوامر تعمل', one: 'أمر واحد ما زال يعمل', two: 'أمران ما زالا يعملان', few: '{n} أوامر ما زالت تعمل', many: '{n} أمرًا ما زال يعمل', other: '{n} أمر ما زال يعمل' }
const shells: Plural = { zero: 'لا أوامر في الخلفية', one: 'أمر واحد في الخلفية', two: 'أمران في الخلفية', few: '{n} أوامر في الخلفية', many: '{n} أمرًا في الخلفية', other: '{n} أمر في الخلفية' }
const localAgents: Plural = { zero: 'لا وكلاء على هذا الجهاز', one: 'وكيل واحد على هذا الجهاز', two: 'وكيلان على هذا الجهاز', few: '{n} وكلاء على هذا الجهاز', many: '{n} وكيلًا على هذا الجهاز', other: '{n} وكيل على هذا الجهاز' }
const backgroundTasks: Plural = { zero: 'لا مهام خلفية', one: 'مهمة خلفية واحدة', two: 'مهمتان خلفيتان', few: '{n} مهام خلفية', many: '{n} مهمة خلفية', other: '{n} مهمة خلفية' }
const monitors: Plural = { zero: 'لا أوامر تحت المتابعة', one: 'أمر واحد تحت المتابعة', two: 'أمران تحت المتابعة', few: '{n} أوامر تحت المتابعة', many: '{n} أمرًا تحت المتابعة', other: '{n} أمر تحت المتابعة' }
const newMessages: Plural = { zero: 'لا رسائل جديدة', one: 'رسالة جديدة', two: 'رسالتان جديدتان', few: '{n} رسائل جديدة', many: '{n} رسالة جديدة', other: '{n} رسالة جديدة' }
const selectedLines: Plural = { zero: 'لا سطور محددة', one: 'سطر واحد محدد', two: 'سطران محددان', few: '{n} سطور محددة', many: '{n} سطرًا محددًا', other: '{n} سطر محدد' }
const removedCharacters: Plural = { zero: 'لم يُحذف أي حرف خفي', one: 'حُذف حرف خفي واحد', two: 'حُذف حرفان خفيان', few: 'حُذفت {n} حروف خفية', many: 'حُذف {n} حرفًا خفيًا', other: 'حُذف {n} حرف خفي' }

/** The permission modes as the line under the prompt names them. */
const permissionModes: readonly (readonly [en: string, ar: string])[] = [
  ['manual mode on', 'الوضع اليدوي مفعّل'],
  ['accept edits on', 'قبول التعديلات مفعّل'],
  ['plan mode on', 'وضع الخطة مفعّل'],
  ['auto mode on', 'الوضع التلقائي مفعّل'],
  ["don't ask on", 'المنع دون سؤال مفعّل'],
  ['bypass permissions on', 'تجاوز الأذونات مفعّل'],
]

/** PromptHint: the line under the prompt and its parts. */
export const hints: readonly Phrase[] = [
  ...permissionModes.flatMap(([en, ar]): Phrase[] => [
    { en, ar },
    { en: `${en} ({key} to cycle)`, ar: `${ar} · للتبديل: {key}` },
    // The same with the mark that stands before the name on the screen.
    { en: `⏸ ${en}`, ar: `⏸ ${ar}` },
    { en: `⏵⏵ ${en}`, ar: `⏵⏵ ${ar}` },
    { en: `⏸ ${en} ({key} to cycle)`, ar: `⏸ ${ar} · للتبديل: {key}` },
    { en: `⏵⏵ ${en} ({key} to cycle)`, ar: `⏵⏵ ${ar} · للتبديل: {key}` },
  ]),
  { en: '? for shortcuts', ar: 'لعرض الاختصارات: ?' },
  { en: 'shift+tab to cycle', ar: 'للتبديل: shift+tab' },
  { en: '({key} to cycle)', ar: 'للتبديل: {key}' },
  { en: 'esc to interrupt', ar: 'للإيقاف: esc' },
  { en: 'esc to stop', ar: 'للإيقاف: esc' },
  { en: 'esc to clear', ar: 'للمسح: esc' },
  { en: 'esc to cancel', ar: 'للإلغاء: esc' },
  { en: '↑/↓ to select', ar: 'للاختيار: ↑/↓' },
  { en: 'Esc to cancel', ar: 'للإلغاء: Esc' },
  { en: 'Esc again to clear', ar: 'للمسح: Esc مرة أخرى' },
  { en: 'Esc to collapse', ar: 'للطي: Esc' },
  { en: 'Press {key} again to exit', ar: 'للخروج: {key} مرة أخرى' },
  { en: 'enter to confirm', ar: 'للتأكيد: enter' },
  { en: 'Enter to confirm', ar: 'للتأكيد: Enter' },
  { en: 'Enter to view', ar: 'للعرض: Enter' },
  { en: 'enter to send', ar: 'للإرسال: enter' },
  { en: '{key} to send now', ar: 'للإرسال الآن: {key}' },
  { en: 'x to stop', ar: 'للإيقاف: x' },
  { en: 'c to copy', ar: 'للنسخ: c' },
  { en: '↓ to expand', ar: 'للتوسيع: ↓' },
  { en: 'shift + ↓ to expand', ar: 'للتوسيع: shift + ↓' },
  { en: '↓ to resume subagent', ar: 'لاستئناف الوكيل الفرعي: ↓' },
  { en: '←/→ to adjust', ar: 'للتغيير: ←/→' },
  { en: '← for agents', ar: 'لعرض الوكلاء: ←' },
  { en: '← {n} agents', ar: 'لعرض {n}: ←', plural: { n: { zero: 'الوكلاء', one: 'وكيل واحد', two: 'وكيلين', few: '{n} وكلاء', many: '{n} وكيلًا', other: '{n} وكيل' } } },
  { en: '← 99+ agents', ar: 'لعرض أكثر من 99 وكيلًا: ←' },
  { en: '← {n} done', ar: 'لعرض {n}: ←', plural: { n: { zero: 'الوكلاء', one: 'وكيل أنهى عمله', two: 'وكيلين أنهيا عملهما', few: '{n} وكلاء أنهوا عملهم', many: '{n} وكيلًا أنهوا عملهم', other: '{n} وكيل أنهوا عملهم' } } },
  { en: '{n} awaiting input', ar: '{n}', plural: { n: { zero: 'لا أحد بانتظار ردك', one: 'واحد بانتظار ردك', two: 'اثنان بانتظار ردك', few: '{n} بانتظار ردك', many: '{n} بانتظار ردك', other: '{n} بانتظار ردك' } } },
  { en: '/tasks to see subagents', ar: 'لعرض الوكلاء الفرعيين: /tasks' },
  { en: 'install gh for PR status', ar: 'لعرض حال طلب السحب: تثبيت gh' },
  { en: 'gh auth login for PR status', ar: 'لعرض حال طلب السحب: gh auth login' },
  { en: 'PR #{n}', ar: 'طلب السحب #{n}' },
  { en: 'MR !{n}', ar: 'طلب الدمج !{n}' },
  { en: 'new task? /clear to save tokens', ar: 'مهمة جديدة؟ لتوفير الرموز: /clear' },
  { en: 'hold space to speak', ar: 'للكلام: الضغط المستمر على space' },
  { en: 'keep holding…', ar: 'يلزم إبقاء الضغط…' },
  { en: 'listening…', ar: 'يجري الاستماع…' },
  { en: '● REC', ar: '● تسجيل' },
  { en: 'tap to send', ar: 'للإرسال: ضغطة واحدة' },
  { en: 'text kept', ar: 'بقي النص' },
  { en: 'dictation stopped', ar: 'توقف الإملاء' },
  { en: 'dictation stopped after {time} with no new words', ar: 'توقف الإملاء بعد {time} بلا كلمات جديدة' },
  { en: 'dictation stopped at its {time} limit', ar: 'توقف الإملاء عند حده الأقصى: {time}' },
  { en: 'dictation stopped: lost the connection', ar: 'توقف الإملاء: انقطع الاتصال' },
  { en: 'dictation stopped: lost the microphone', ar: 'توقف الإملاء: انقطع الميكروفون' },
  { en: 'dictation stopped: the prompt lost focus', ar: 'توقف الإملاء: خرج المؤشر من مربع الكتابة' },
  { en: 'dictation stopped: the terminal detached', ar: 'توقف الإملاء: انفصلت الطرفية' },
  { en: 'dictation stopped: the prompt changed', ar: 'توقف الإملاء: تغيّر النص المكتوب' },
  { en: 'No speech detected', ar: 'لم يُسمع كلام' },
  { en: 'No audio detected from microphone', ar: 'لم يصل صوت من الميكروفون' },
  { en: 'Voice connection failed', ar: 'فشل الاتصال بخدمة الصوت' },
  { en: '! for shell mode', ar: 'وضع الطرفية: !' },
  { en: '{n} new messages', ar: '{n}', plural: { n: newMessages } },
  { en: 'new messages', ar: 'رسائل جديدة' },
  { en: '{n} lines selected', ar: '{n}', plural: { n: selectedLines } },
  { en: 'Jump to bottom', ar: 'الانتقال إلى الأسفل' },
  { en: 'hold {key} for native selection', ar: 'لتحديد النص بالطرفية: الضغط المستمر على {key}' },
  { en: 'copied {n} chars', ar: '{n}', plural: { n: { zero: 'لم يُنسخ شيء', one: 'نُسخ حرف واحد', two: 'نُسخ حرفان', few: 'نُسخت {n} حروف', many: 'نُسخ {n} حرفًا', other: 'نُسخ {n} حرف' } } },
  { en: 'copied to clipboard', ar: 'نُسخ إلى الحافظة' },
  { en: 'paste again to expand', ar: 'لعرض النص كاملًا: لصقه مرة أخرى' },
  { en: 'Pasting text…', ar: 'يجري لصق النص…' },
  { en: '{key} to edit in {editor}', ar: 'للتعديل في {editor}: {key}' },
  { en: '100% context used', ar: 'امتلأ السياق 100%' },
  { en: '{n}% context used', ar: 'المستعمل من السياق: {n}%' },
  { en: 'Context left until auto-compact: {n}%', ar: 'الباقي من السياق قبل الضغط التلقائي: {n}%' },
  { en: 'Remote Control active', ar: 'التحكم عن بُعد مفعّل' },
  { en: 'remote-control is active', ar: 'التحكم عن بُعد مفعّل' },
  { en: 'Remote Control is active', ar: 'التحكم عن بُعد مفعّل' },
  { en: 'Update installed', ar: 'ثُبّت التحديث' },
  { en: 'with {level} effort', ar: 'مستوى الجهد: {level}' },
  { en: 'Not logged in', ar: 'لم يُسجَّل الدخول' },
  { en: 'Run /login', ar: 'لتسجيل الدخول: /login' },
  { en: 'Please run /login', ar: 'يلزم تسجيل الدخول: /login' },
  { en: 'login expired', ar: 'انتهت مدة تسجيل الدخول' },
  { en: 'Login expired', ar: 'انتهت مدة تسجيل الدخول' },
  { en: 'login expires in {n} days', ar: 'تنتهي مدة تسجيل الدخول {n}', plural: { n: days } },
  { en: 'Removed {n} invisible characters', ar: '{n}', plural: { n: removedCharacters } },
  { en: 'Removed {n} invisible characters from your prompt', ar: '{n} من طلبك', plural: { n: removedCharacters } },
  { en: 'review your prompt', ar: 'تلزم مراجعة طلبك' },
  { en: 'Showing fewer prompt suggestions', ar: 'اقتراحات الطلبات أقل من قبل' },
  { en: 'use one to bring them back', ar: 'تعود باستعمال أحدها' },
  { en: 'Continuing shortly', ar: 'ستُستأنف المتابعة بعد قليل' },
  { en: 'Auto-update failed', ar: 'فشل التحديث التلقائي' },
  { en: 'Run claude doctor', ar: 'لمعرفة السبب: claude doctor' },
  { en: 'Fast mode ON', ar: 'الوضع السريع مفعّل' },
]

/** The live counters in the line under the prompt. Claude Code's own line stays, and the Arabic comes after it. */
export const pills: readonly Phrase[] = [
  { en: '{n} shell', ar: '{n}', plural: { n: shells } },
  { en: '{n} shells', ar: '{n}', plural: { n: shells } },
  { en: '{n} shell still running', ar: '{n}', plural: { n: runningShells } },
  { en: '{n} shells still running', ar: '{n}', plural: { n: runningShells } },
  { en: '{n} local agent', ar: '{n}', plural: { n: localAgents } },
  { en: '{n} local agents', ar: '{n}', plural: { n: localAgents } },
  { en: '{n} monitor', ar: '{n}', plural: { n: monitors } },
  { en: '{n} monitors', ar: '{n}', plural: { n: monitors } },
  { en: '{n} background task', ar: '{n}', plural: { n: backgroundTasks } },
  { en: '{n} background tasks', ar: '{n}', plural: { n: backgroundTasks } },
  { en: '↓ to manage', ar: 'للإدارة: ↓' },
]

/** The permission modes by their value. */
export const modeNames: Record<string, string> = {
  default: 'الوضع اليدوي',
  acceptEdits: 'قبول التعديلات',
  plan: 'وضع الخطة',
  auto: 'الوضع التلقائي',
  dontAsk: 'المنع دون سؤال',
  bypassPermissions: 'تحذير: تجاوز الأذونات',
}

/** The fixed words and keys of the question dialog, for one line above it. */
export const question: readonly { en: string; ar: string }[] = [
  { en: '↑/↓', ar: 'التنقل' },
  { en: 'enter', ar: 'الاختيار' },
  { en: 'esc', ar: 'الإلغاء' },
  { en: 'Type something else', ar: 'كتابة جواب آخر' },
  { en: 'Submit', ar: 'إرسال الأجوبة' },
]

/** Under a tool row that the person stopped. */
export const interrupted: string = 'أُوقف العمل · ما المطلوب من Claude بدلًا من ذلك؟'

/** InfoNotice: one line under the logo. */
export const notices: readonly Phrase[] = [
  { en: '{n} MCP servers need authentication', ar: '{n} إلى المصادقة', plural: { n: serverCount } },
  { en: '{n} more notices hidden', ar: '{n}', plural: { n: moreNotices } },
  { en: '{n} more notice hidden', ar: '{n}', plural: { n: moreNotices } },
  { en: "Session was started with bypass permissions, so plan mode won't ask before most edits or commands. Start a new session without bypass permissions for prompts in plan mode.", ar: 'بدأت الجلسة بتجاوز الأذونات، فلن يسأل وضع الخطة قبل معظم التعديلات والأوامر. ليسأل وضع الخطة يلزم بدء جلسة جديدة دون تجاوز الأذونات.' },
  { en: "Auto mode is now Claude Code's default permission mode.", ar: 'صار الوضع التلقائي وضع الأذونات الافتراضي في Claude Code.' },
  { en: 'Auto mode lets Claude handle permission prompts automatically. Claude checks each tool call for risky actions and prompt injection before executing, runs the ones it assesses as lower-risk, and blocks the rest.', ar: 'في الوضع التلقائي يتولى Claude طلبات الإذن من نفسه. يفحص كل استدعاء أداة قبل تنفيذه بحثًا عن الأفعال الخطرة والتعليمات المدسوسة، فينفذ ما يراه أقل خطرًا ويمنع الباقي.' },
  { en: "/status checks your setup if Claude can't be reached", ar: 'لفحص الإعداد عند تعذّر الوصول إلى Claude: /status' },
  { en: 'Debug mode enabled', ar: 'وضع التنقيح مفعّل' },
  { en: 'logging to {path}', ar: 'سجل التشغيل في {path}' },
  { en: 'login expires in {n} days', ar: 'تنتهي مدة تسجيل الدخول {n}', plural: { n: days } },
  { en: 'Not logged in', ar: 'لم يُسجَّل الدخول' },
  { en: 'Run /login', ar: 'لتسجيل الدخول: /login' },
  { en: 'Please run /login', ar: 'يلزم تسجيل الدخول: /login' },
  { en: 'Update installed', ar: 'ثُبّت التحديث' },
  { en: 'Auto-update failed', ar: 'فشل التحديث التلقائي' },
  { en: 'Claude in Chrome enabled', ar: 'التحكم في متصفح Chrome مفعّل' },
  { en: 'Remote Control active', ar: 'التحكم عن بُعد مفعّل' },
  { en: 'Now using usage credits', ar: 'بدأ الاستعمال من رصيد الاستعمال الإضافي' },
  { en: 'Showing fewer prompt suggestions', ar: 'اقتراحات الطلبات أقل من قبل' },
  { en: 'use one to bring them back', ar: 'تعود باستعمال أحدها' },
  { en: 'safe mode', ar: 'الوضع الآمن' },
  { en: 'customizations are off', ar: 'التخصيصات متوقفة' },
  { en: 'Agent descriptions are over the {limit} limit (~{total} tokens)', ar: 'أوصاف الوكلاء تتجاوز حد {limit}، وهي نحو {total} من الرموز' },
  { en: 'ask Claude to trim agent descriptions in {path}', ar: 'لاختصارها: الطلب من Claude أن يختصر أوصاف الوكلاء في {path}' },
  { en: 'Switched to {fallback} because {model} is not available', ar: 'انتقل العمل إلى {fallback} لأن {model} غير متاح' },
  { en: 'Fast mode has been disabled by your organization', ar: 'أوقفت منظمتك الوضع السريع' },
  { en: 'Fast mode requires usage credits', ar: 'يحتاج الوضع السريع إلى رصيد الاستعمال الإضافي' },
  { en: 'Fast mode disabled', ar: 'توقف الوضع السريع' },
  { en: 'Out of usage credits', ar: 'نفد رصيد الاستعمال الإضافي' },
  { en: 'Transcript writes are failing (disk full — ENOSPC)', ar: 'تعذّر حفظ نص المحادثة لأن القرص ممتلئ: ENOSPC' },
  { en: 'recent messages may not be saved for resume', ar: 'قد لا تُحفظ الرسائل الأخيرة للاستئناف' },
  { en: 'Transcript saving is off — CLAUDE_CODE_SKIP_PROMPT_HISTORY is set', ar: 'حفظ نص المحادثة متوقف: المتغير CLAUDE_CODE_SKIP_PROMPT_HISTORY معيّن' },
  { en: '--resume will not find this session; if unintended, unset it and restart', ar: 'لن يجد --resume هذه الجلسة. إن لم يكن هذا مقصودًا فيلزم إلغاء تعيين ذلك المتغير وإعادة التشغيل' },
  { en: "Claude Code's fullscreen renderer didn't finish starting last time on this machine", ar: 'لم يكتمل بدء عرض ملء الشاشة في المرة الماضية على هذا الجهاز' },
  { en: "Claude Code's fullscreen renderer has repeatedly failed to start on this machine", ar: 'فشل بدء عرض ملء الشاشة مرات متكررة على هذا الجهاز' },
]

/** SessionMode: the dim labels at the end of the line under the prompt. */
export const modes: Record<string, string> = {
  focus: 'التركيز',
  'memory paused': 'الذاكرة متوقفة مؤقتًا',
}

/** ToolProgress: the line under a running tool. */
export const progress: readonly Phrase[] = [
  { en: '({key} to run in background)', ar: 'للنقل إلى الخلفية: {key}' },
  { en: '{key} to run in background', ar: 'للنقل إلى الخلفية: {key}' },
]

/** Spinner: the text drawn in place of the word. */
export const spinner: readonly Phrase[] = [
  { en: 'Compacting conversation', ar: 'ضغط المحادثة' },
  { en: 'Compacting...', ar: 'ضغط المحادثة...' },
  { en: 'Running {event} hooks…', ar: 'تشغيل خطاطيف {event}…' },
  { en: 'Running {event} hooks', ar: 'تشغيل خطاطيف {event}' },
  { en: 'Running start-up hooks', ar: 'تشغيل خطاطيف البدء' },
  { en: 'Running start-up hooks…', ar: 'تشغيل خطاطيف البدء…' },
  { en: 'thinking', ar: 'التفكير' },
  { en: 'still thinking', ar: 'التفكير مستمر' },
  { en: 'thinking more', ar: 'مزيد من التفكير' },
  { en: 'almost done thinking', ar: 'أوشك التفكير على الانتهاء' },
  { en: 'deep in thought', ar: 'تفكير عميق' },
  { en: 'picking the thought back up', ar: 'العودة إلى الفكرة' },
  { en: 'Waiting for API response', ar: 'انتظار رد API' },
  { en: 'will retry in {time}', ar: 'تُعاد المحاولة بعد {time}' },
  { en: 'Retrying in {time}', ar: 'تُعاد المحاولة بعد {time}' },
  { en: 'retrying in {time}', ar: 'تُعاد المحاولة بعد {time}' },
  { en: 'retrying…', ar: 'إعادة المحاولة…' },
  { en: 'attempt {n}/{n2}', ar: 'المحاولة {n} من {n2}' },
  { en: 'API error', ar: 'خطأ في API' },
  { en: 'Auto mode check unavailable', ar: 'فحص الوضع التلقائي غير متاح' },
  { en: 'Waiting for a runner', ar: 'انتظار مشغِّل' },
  { en: 'Usage limit reached', ar: 'بلغ الاستعمال حده' },
  { en: 'wrapping up', ar: 'إنهاء العمل الجاري' },
  { en: 'Out of usage credits', ar: 'نفد رصيد الاستعمال الإضافي' },
  { en: 'waiting for auto-reload', ar: 'انتظار الشحن التلقائي' },
  { en: 'Teleporting session…', ar: 'نقل الجلسة…' },
  { en: 'Working', ar: 'العمل جارٍ' },
]

/** Notices about background work. */
export const tasks: readonly Phrase[] = [
  { en: 'Background command "{name}" completed (exit code {n})', ar: 'انتهى الأمر الخلفي "{name}"، رمز الخروج {n}' },
  { en: 'Background command "{name}" completed', ar: 'انتهى الأمر الخلفي "{name}"' },
  { en: 'Background command "{name}" failed (exit code {n})', ar: 'فشل الأمر الخلفي "{name}"، رمز الخروج {n}' },
  { en: 'Background command "{name}" failed with exit code {n}', ar: 'فشل الأمر الخلفي "{name}"، رمز الخروج {n}' },
  { en: 'Background command "{name}" failed', ar: 'فشل الأمر الخلفي "{name}"' },
  { en: 'Background command "{name}" was stopped', ar: 'أُوقف الأمر الخلفي "{name}"' },
  { en: 'Background command "{name}" is still running', ar: 'الأمر الخلفي "{name}" ما زال يعمل' },
  { en: 'Agent "{name}" finished', ar: 'أتمّ الوكيل "{name}" عمله' },
  { en: 'Agent "{name}" completed', ar: 'أتمّ الوكيل "{name}" عمله' },
  { en: 'Agent "{name}" failed', ar: 'فشل الوكيل "{name}"' },
  { en: 'Agent "{name}" failed: {reason}', ar: 'فشل الوكيل "{name}": {reason}' },
  { en: 'Agent "{name}" was stopped', ar: 'أُوقف الوكيل "{name}"' },
  { en: 'Agent "{name}" was stopped by user', ar: 'أوقف المستخدم الوكيل "{name}"' },
  { en: 'Agent "{name}" failed: Agent terminated early due to an API error: {reason}', ar: 'توقف الوكيل "{name}" قبل إتمام عمله بسبب خطأ في API: {reason}' },
  { en: 'Agent "{name}" failed: Agent terminated early due to an API error: {reason} (error type {type}, HTTP {n}, model sent to the API: {model})', ar: 'توقف الوكيل "{name}" قبل إتمام عمله بسبب خطأ في API: {reason} · نوع الخطأ: {type} · الرمز: HTTP {n} · النموذج المطلوب: {model}' },
  { en: 'Agent "{name}" failed: Agent terminated early due to an API error: API Error: {reason} (error type {type}, HTTP {n}, model sent to the API: {model})', ar: 'توقف الوكيل "{name}" قبل إتمام عمله بسبب خطأ في API: {reason} · نوع الخطأ: {type} · الرمز: HTTP {n} · النموذج المطلوب: {model}' },
  // The apps are given the same without the agent's name.
  { en: 'Agent terminated early due to an API error: {reason}', ar: 'توقف الوكيل قبل إتمام عمله بسبب خطأ في API: {reason}' },
  { en: 'Agent terminated early due to an API error: {reason} (error type {type}, HTTP {n}, model sent to the API: {model})', ar: 'توقف الوكيل قبل إتمام عمله بسبب خطأ في API: {reason} · نوع الخطأ: {type} · الرمز: HTTP {n} · النموذج المطلوب: {model}' },
  { en: 'Agent terminated early due to an API error: API Error: {reason} (error type {type}, HTTP {n}, model sent to the API: {model})', ar: 'توقف الوكيل قبل إتمام عمله بسبب خطأ في API: {reason} · نوع الخطأ: {type} · الرمز: HTTP {n} · النموذج المطلوب: {model}' },
  { en: 'Agent completed', ar: 'أتمّ الوكيل عمله' },
  { en: 'Agent stalled', ar: 'تعطّل عمل الوكيل' },
  { en: 'Monitor event: "{name}"', ar: 'جديد في المتابعة "{name}"' },
  { en: 'Monitor "{name}" stream ended', ar: 'انتهت المتابعة "{name}"' },
  { en: 'Monitor "{name}" script failed (exit {n})', ar: 'فشل البرنامج النصي للمتابعة "{name}"، رمز الخروج {n}' },
  { en: 'Dynamic workflow "{name}" completed', ar: 'اكتمل سير العمل الديناميكي "{name}"' },
  { en: 'Dynamic workflow "{name}" failed: {reason}', ar: 'فشل سير العمل الديناميكي "{name}": {reason}' },
  { en: 'Task "{name}" was stopped by the user', ar: 'أوقف المستخدم المهمة "{name}"' },
  { en: 'Task "{name}" was stopped by the user or by the app connected to this session', ar: 'أوقف المستخدم المهمة "{name}"، أو أوقفها التطبيق المتصل بهذه الجلسة' },
  { en: 'Task stopped', ar: 'أُوقفت المهمة' },
  { en: "Background shell command didn't finish", ar: 'لم ينتهِ الأمر الخلفي' },
  { en: "background task didn't finish", ar: 'لم تنتهِ المهمة الخلفية' },
  { en: 'Background work is running', ar: 'يوجد عمل جارٍ في الخلفية' },
  { en: 'Claude resuming /loop wakeup', ar: 'يستأنف Claude التكرار /loop في موعده' },
  { en: 'Message from @{name}: {text}', ar: 'رسالة من @{name}: {text}' },
  { en: 'Message from @{name}', ar: 'رسالة من @{name}' },
  { en: 'Waiting for {n} background agents to finish', ar: 'بانتظار {n}', plural: { n: agents } },
  { en: 'Waiting for {n} background agent to finish', ar: 'بانتظار {n}', plural: { n: agents } },
  { en: '{n} idle agents', ar: '{n} بلا عمل', plural: { n: waitingAgents } },
]

/** Examples for the empty prompt box. `{file}` is a file of the project, and a line that has it is skipped when there is none. */
export const placeholders: readonly string[] = [
  'مثال: ما الذي يفعله هذا المشروع؟',
  'مثال: شرح الملف {file} خطوة خطوة',
  'مثال: كتابة اختبارات للملف {file}',
  'مثال: البحث عن سبب فشل الاختبارات وإصلاحه',
  'مثال: مراجعة آخر التغييرات قبل إيداعها',
  'مثال: إيداع التغييرات برسالة واضحة',
  'مثال: تبسيط الشيفرة في {file} دون تغيير عملها',
  'مثال: أين تُحفظ إعدادات المستخدم في هذا المشروع؟',
  'مثال: كتابة ملف تمهيدي للمشروع',
  'مثال: تحديث الاعتماديات وإصلاح ما يتعطل بعدها',
  'مثال: ما الأخطاء المحتملة في {file}؟',
  'مثال: وضع خطة لإضافة ميزة جديدة قبل كتابتها',
  'مثال: شرح رسالة الخطأ التالية واقتراح حلها',
  'مثال: إضافة تعليقات توضّح الدوال الصعبة في {file}',
  'مثال: كيف يعمل تسجيل الدخول في هذا المشروع؟',
]
