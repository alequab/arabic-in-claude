import type { Phrase } from './types'

/** The end of every message about a reply that was cut off. */
const INCOMPLETE = 'وقد يكون الرد أعلاه ناقصًا.'

/**
 * Messages that Claude Code writes in the place of a reply. The whole reply must match,
 * so each text here is complete, and none is one that a real reply could be.
 */
export const errors: readonly Phrase[] = [
  // The apps answer so to a command that only the terminal has
  { en: "/help isn't available in this environment.", ar: 'الأمر /help غير متاح في هذا التطبيق. المساعدة بالعربية: /arabic-help' },
  { en: "/{name} isn't available in this environment.", ar: 'الأمر /{name} غير متاح في هذه البيئة.' },
  // The service
  { en: 'API Error: 500 Internal server error. This is a server-side issue, usually temporary — try again in a moment. If it persists, check {url}.', ar: 'خطأ في API: 500 خطأ داخلي في الخادم. المشكلة من جهة الخادم، وهي مؤقتة في العادة. تلزم إعادة المحاولة بعد قليل، فإن استمر الخطأ فيُنظر في حال الخدمة: {url}' },
  { en: 'API Error: 500 Internal server error. This is a server-side issue, usually temporary — try again in a moment. If it persists, check your inference gateway ({address}).', ar: 'خطأ في API: 500 خطأ داخلي في الخادم. المشكلة من جهة الخادم، وهي مؤقتة في العادة. تلزم إعادة المحاولة بعد قليل، فإن استمر الخطأ فيلزم فحص بوابة النماذج عندك: {address}.' },
  { en: 'API Error: {n} {reason}. This is a server-side issue, usually temporary — try again in a moment. If it persists, check {url}.', ar: 'خطأ في API: {n} {reason}. المشكلة من جهة الخادم، وهي مؤقتة في العادة. تلزم إعادة المحاولة بعد قليل، فإن استمر الخطأ فيُنظر في حال الخدمة: {url}' },
  { en: 'API Error: {n} {reason}. This is a server-side issue, usually temporary — try again in a moment. If it persists, check your inference gateway ({address}).', ar: 'خطأ في API: {n} {reason}. المشكلة من جهة الخادم، وهي مؤقتة في العادة. تلزم إعادة المحاولة بعد قليل، فإن استمر الخطأ فيلزم فحص بوابة النماذج عندك: {address}.' },
  { en: 'Opus is experiencing high load. Switch to Sonnet.', ar: 'الضغط على Opus شديد الآن. يلزم الانتقال إلى Sonnet.' },
  { en: 'API Error: Repeated 529 Overloaded errors. The API is at capacity — this is usually temporary. Try again in a moment. If it persists, check {url}.', ar: 'خطأ في API: تكرر الخطأ 529، أي ضغط زائد على الخدمة. بلغت الخدمة أقصى طاقتها، وهذا مؤقت في العادة. تلزم إعادة المحاولة بعد قليل، فإن استمر الخطأ فيُنظر في حال الخدمة: {url}' },
  { en: 'API Error: Repeated 529 Overloaded errors. The API is at capacity — this is usually temporary. Try again in a moment. If it persists, check your inference gateway ({address}).', ar: 'خطأ في API: تكرر الخطأ 529، أي ضغط زائد على الخدمة. بلغت الخدمة أقصى طاقتها، وهذا مؤقت في العادة. تلزم إعادة المحاولة بعد قليل، فإن استمر الخطأ فيلزم فحص بوابة النماذج عندك: {address}.' },
  { en: 'API Error: Server is temporarily limiting requests (not your usage limit)', ar: 'خطأ في API: يحدّ الخادم من الطلبات مؤقتًا، وليس هذا حد استعمالك' },
  { en: 'API Error: Request rejected (429) · this may be a temporary capacity issue. If it persists, check {url}.', ar: 'خطأ في API: رُفض الطلب، والرمز 429 · قد يكون السبب ضغطًا مؤقتًا على الخدمة. فإن استمر الخطأ فحال الخدمة في {url}.' },
  { en: 'API Error: Request rejected (429) · {reason}', ar: 'خطأ في API: رُفض الطلب، والرمز 429 · {reason}' },
  { en: 'API Error: Rate limit reached', ar: 'خطأ في API: بلغت الطلبات حدّ المعدل المسموح' },
  { en: 'API Error: No response from API (waited {time}, then {time2} on the retry). If a proxy or gateway on your network holds responses until they complete, raise API_TIMEOUT_MS or CLAUDE_STREAM_FIRST_BYTE_TIMEOUT_MS to wait longer.', ar: 'خطأ في API: لم يصل رد بعد انتظار {time}، ثم {time2} في المحاولة الثانية. إن كان في شبكتك خادم وسيط أو بوابة تحجز الردود حتى تكتمل، فيلزم رفع قيمة API_TIMEOUT_MS أو CLAUDE_STREAM_FIRST_BYTE_TIMEOUT_MS لإطالة الانتظار.' },
  { en: 'API Error: Stream idle timeout - no chunks received', ar: 'خطأ في API: انتهت مهلة الانتظار دون وصول شيء من الرد' },
  { en: 'API Error: Server error mid-response. The response above may be incomplete.', ar: `خطأ في API: وقع خطأ في الخادم في أثناء الرد، ${INCOMPLETE}` },
  { en: 'API Error: Connection lost mid-response. The response above may be incomplete.', ar: `خطأ في API: انقطع الاتصال في أثناء الرد، ${INCOMPLETE}` },
  { en: 'API Error: Your computer went to sleep mid-response. The response above may be incomplete.', ar: `خطأ في API: دخل جهازك في وضع السكون في أثناء الرد، ${INCOMPLETE}` },
  { en: 'API Error: The response stopped arriving. The response above may be incomplete.', ar: `خطأ في API: توقف وصول الرد، ${INCOMPLETE}` },
  { en: 'API Error: Part of the response never arrived. The response above may be incomplete.', ar: `خطأ في API: لم يصل جزء من الرد، ${INCOMPLETE}` },
  { en: 'API Error: The response stream was malformed. The response above may be incomplete.', ar: `خطأ في API: وصل الرد بصيغة غير صحيحة، ${INCOMPLETE}` },
  { en: 'API Error: 400 Output blocked by content filtering policy', ar: 'خطأ في API: 400 · منعت سياسة تصفية المحتوى هذا الرد' },
  { en: 'API Error: Output blocked by content filtering policy', ar: 'خطأ في API: منعت سياسة تصفية المحتوى هذا الرد' },
  { en: 'API returned an empty or malformed response (HTTP {n}) — check for a proxy or gateway intercepting the request.', ar: 'أرجعت API ردًا فارغًا أو غير صحيح، والرمز HTTP {n}. يلزم التحقق من وجود خادم وسيط أو بوابة تعترض الطلب.' },

  // The connection
  { en: 'Unable to connect to API. Check your internet connection', ar: 'تعذّر الاتصال بخادم API. يلزم التحقق من اتصالك بالإنترنت' },
  { en: 'Request timed out. Check your internet connection and proxy settings', ar: 'انتهت مهلة الطلب. يلزم التحقق من اتصالك بالإنترنت وإعدادات الخادم الوسيط' },
  { en: 'Connection refused — a firewall or proxy may be blocking it ({code})', ar: 'رُفض الاتصال: قد يمنعه جدار حماية أو خادم وسيط، والرمز {code}' },
  { en: "Can't reach the API server — check your internet or DNS ({code})", ar: 'تعذّر الوصول إلى خادم API: يلزم التحقق من الإنترنت أو DNS، والرمز {code}' },
  { en: 'No internet route — check your connection or VPN ({code})', ar: 'لا طريق إلى الإنترنت: يلزم التحقق من الاتصال أو VPN، والرمز {code}' },
  { en: "Couldn't connect through your proxy ({code}) — the proxy refused the tunnel: check its credentials and that it allows this host", ar: 'تعذّر الاتصال عبر الخادم الوسيط، والرمز {code}: رفض الخادم الوسيط الاتصال، ويلزم التحقق من بيانات الدخول إليه ومن أنه يسمح بهذا العنوان' },
  { en: 'Connection dropped ({code})', ar: 'انقطع الاتصال، والرمز {code}' },
  { en: 'SSL certificate error ({code}). If you are behind a corporate proxy or TLS-intercepting firewall, set NODE_EXTRA_CA_CERTS to your CA bundle path, or ask IT to allowlist {host}. Run `claude doctor` for details.', ar: 'خطأ في شهادة SSL، والرمز {code}. إن كان اتصالك يمر بخادم وسيط لجهة عملك أو بجدار حماية يفحص TLS، فيلزم تعيين NODE_EXTRA_CA_CERTS إلى مسار شهاداتها، أو الطلب من قسم التقنية أن يسمح بالعنوان {host}. للتفاصيل: `claude doctor`.' },

  // Usage limits and credit
  { en: "You've hit your session limit · resets {time}", ar: 'بلغت حد الاستعمال في هذه الجلسة · يتجدد في {time}' },
  { en: "You've hit your weekly limit · resets {time}", ar: 'بلغت حد الاستعمال الأسبوعي · يتجدد في {time}' },
  { en: "You've hit your Opus limit · resets {time}", ar: 'بلغت حد استعمال Opus · يتجدد في {time}' },
  { en: "You've hit your Sonnet limit · resets {time}", ar: 'بلغت حد استعمال Sonnet · يتجدد في {time}' },
  { en: "You've hit your Fable limit · resets {time}", ar: 'بلغت حد استعمال Fable · يتجدد في {time}' },
  { en: "You've hit your monthly spend limit · raise it at {url}", ar: 'بلغت حد الإنفاق الشهري · لرفعه: {url}' },
  { en: "You've hit your individual spend limit · ask your admin for a higher limit", ar: 'بلغت حد الإنفاق الخاص بك · يلزم طلب حد أعلى من مدير المنظمة' },
  { en: "You've hit your org's monthly spend limit · visit {url} to raise it", ar: 'بلغت منظمتك حد الإنفاق الشهري · لرفعه: {url}' },
  { en: "You've hit your team's shared budget · ask your admin to raise it at {url}", ar: 'نفدت ميزانية فريقك المشتركة · يلزم الطلب من مدير المنظمة أن يرفعها في {url}' },
  { en: "You've hit your channel's monthly spend limit · an org owner or channel manager can raise it in the channel's Claude settings", ar: 'بلغت القناة حد الإنفاق الشهري · يستطيع مالك المنظمة أو مدير القناة رفعه من إعدادات Claude في القناة' },
  { en: 'spend limit reached · resets {time}', ar: 'بلغ الإنفاق حده · يتجدد في {time}' },
  { en: "This request exceeds your group's budget. Ask your organization's admins to raise it, or try again after it resets on {time}.", ar: 'يتجاوز هذا الطلب ميزانية مجموعتك. يلزم الطلب من مديري المنظمة أن يرفعوها، أو إعادة المحاولة بعد تجددها في {time}.' },
  { en: 'Credit balance is too low', ar: 'الرصيد لا يكفي' },
  { en: 'Credit balance too low · Add funds: {url}', ar: 'الرصيد لا يكفي · لإضافة رصيد: {url}' },
  { en: 'API Error: Usage credits required for 1M context · run /usage-credits to turn them on (they take effect after you restart Claude Code), or /model to switch to standard context', ar: 'خطأ في API: يحتاج سياق المليون رمز إلى رصيد الاستعمال الإضافي · لتفعيله: /usage-credits، ويبدأ أثره بعد إعادة تشغيل Claude Code، وللعودة إلى السياق المعتاد: /model' },
  { en: '{model} limit reached · continuing on {model2} uses usage credits, and the prompt to confirm went unanswered · nothing was sent · answer it where this session is running, or /model to change', ar: 'بلغ استعمال {model} حده · المتابعة بنموذج {model2} تُحسب من رصيد الاستعمال الإضافي، وبقي طلب التأكيد بلا جواب · لم يُرسل شيء · يلزم الجواب عنه حيث تعمل هذه الجلسة، أو تغيير النموذج: /model' },
  { en: '{model} now uses usage credits · the prompt to confirm went unanswered · nothing was sent · answer it where this session is running, or /model to change', ar: 'صار {model} يُحسب من رصيد الاستعمال الإضافي · بقي طلب التأكيد بلا جواب · لم يُرسل شيء · يلزم الجواب عنه حيث تعمل هذه الجلسة، أو تغيير النموذج: /model' },
  { en: 'Claude stopped here because {model} now requires usage credits.', ar: 'توقف Claude هنا لأن {model} صار يحتاج إلى رصيد الاستعمال الإضافي.' },

  // The size of the conversation and of what is attached
  { en: 'Prompt is too long', ar: 'الطلب أطول مما يقبله النموذج' },
  { en: 'Context limit reached · /compact or /clear to continue', ar: 'امتلأ السياق · للمتابعة: /compact أو /clear' },
  { en: 'Context limit reached · /clear to continue', ar: 'امتلأ السياق · للمتابعة: /clear' },
  { en: 'Context limit reached · /compact or /clear to continue · auto-compact is off · /config to turn it on', ar: 'امتلأ السياق · للمتابعة: /compact أو /clear · ضغط المحادثة التلقائي متوقف · لتشغيله: /config' },
  { en: 'Prompt is too long · automatic compaction failed: {reason}', ar: 'الطلب أطول مما يقبله النموذج · فشل ضغط المحادثة التلقائي: {reason}' },
  { en: 'Prompt is too long · this conversation is a single exchange and cannot be compacted — the request size comes mostly from system prompt, tool definitions, or attachments.', ar: 'الطلب أطول مما يقبله النموذج · هذه المحادثة سؤال واحد فلا يمكن ضغطها، وأكثر حجم الطلب من تعليمات النظام أو تعريفات الأدوات أو المرفقات.' },
  { en: "Prompt is too long · the request is ~{size} tokens (limit {limit}) and this conversation's own content is most of it. A single-exchange conversation cannot be compacted; start with less content (smaller files or pasted text).", ar: 'الطلب أطول مما يقبله النموذج · حجمه نحو {size} من الرموز، والحد {limit}، وأكثره من محتوى المحادثة نفسها. ولا يمكن ضغط محادثة من سؤال واحد، فيلزم البدء بمحتوى أقل، أي ملفات أصغر أو نص ملصق أقصر.' },
  { en: 'Prompt is too long · the request is ~{size} tokens (limit {limit}) but this conversation is only ~{own} tokens — the rest is system prompt, tool definitions, and attachment content. A single-exchange conversation cannot be compacted; reduce attached files/tools or start with less context.', ar: 'الطلب أطول مما يقبله النموذج · حجمه نحو {size} من الرموز، والحد {limit}، والمحادثة نفسها نحو {own} فقط، والباقي تعليمات النظام وتعريفات الأدوات والمرفقات. ولا يمكن ضغط محادثة من سؤال واحد، فيلزم تقليل الملفات المرفقة والأدوات أو البدء بسياق أصغر.' },
  { en: 'Request too large (max {size}). Accumulated images and attachments in the conversation pushed the request over the limit. Run /compact, or double press esc to go back and remove attachments.', ar: 'الطلب أكبر من الحد الأقصى، وهو {size}. تجاوز الطلب الحد بسبب تراكم الصور والمرفقات في المحادثة. الحل: /compact، أو ضغط esc مرتين للرجوع وحذف المرفقات.' },
  { en: 'Request too large (max {size}). Accumulated images and attachments in the conversation pushed the request over the limit. Remove older images or compact the conversation.', ar: 'الطلب أكبر من الحد الأقصى، وهو {size}. تجاوز الطلب الحد بسبب تراكم الصور والمرفقات في المحادثة. يلزم حذف الصور القديمة أو ضغط المحادثة.' },
  { en: 'Image was too large. Try resizing the image or using a different approach.', ar: 'الصورة أكبر من الحد. يلزم تصغيرها أو اتباع طريقة أخرى.' },
  { en: 'Image was too large. Double press esc to go back and try again with a smaller image.', ar: 'الصورة أكبر من الحد. يلزم ضغط esc مرتين للرجوع وإعادة المحاولة بصورة أصغر.' },
  { en: 'API Error: an image in the conversation could not be processed and was removed.', ar: 'خطأ في API: تعذّرت معالجة صورة في المحادثة فحُذفت منها.' },
  { en: 'API Error: an image in the conversation could not be processed and was removed. Re-read the file with a different approach if you still need it.', ar: 'خطأ في API: تعذّرت معالجة صورة في المحادثة فحُذفت منها. إن بقيت الحاجة إليها فتلزم قراءة الملف من جديد بطريقة أخرى.' },
  { en: 'An image in the conversation exceeds the dimension limit for many-image requests ({size}). Run /compact to remove old images from context, or start a new session.', ar: 'في المحادثة صورة تتجاوز أبعادها حد الطلبات الكثيرة الصور، وهو {size}. لحذف الصور القديمة من السياق: /compact، أو بدء جلسة جديدة.' },
  { en: 'API Error: 400 Request rejected as unprocessable by the model (too many or oversized images, or unsupported parameters)', ar: 'خطأ في API: 400 رفض النموذج الطلب لأنه لا يستطيع معالجته: صور كثيرة أو كبيرة، أو خيارات غير مدعومة' },
  { en: 'PDF too large (max {n} pages, {size}). Try reading the file a different way (e.g., extract text with pdftotext).', ar: 'ملف PDF أكبر من الحد الأقصى، وهو {n} صفحة و{size}. يمكن قراءته بطريقة أخرى، مثل استخراج نصه بأداة pdftotext.' },
  { en: 'PDF is password protected. Try using a CLI tool to extract or convert the PDF.', ar: 'ملف PDF محمي بكلمة مرور. يمكن استخراج نصه أو تحويله بأداة من سطر الأوامر.' },
  { en: 'The PDF file was not valid. Try converting it to text first (e.g., pdftotext).', ar: 'ملف PDF غير صالح. يمكن تحويله إلى نص أولًا، بأداة مثل pdftotext.' },
  { en: "API Error: Claude's response exceeded the {n} output token maximum. To configure this behavior, set the CLAUDE_CODE_MAX_OUTPUT_TOKENS environment variable.", ar: 'خطأ في API: تجاوز رد Claude الحد الأقصى لرموز الإخراج، وهو {n}. لتغيير الحد يلزم تعيين متغير البيئة CLAUDE_CODE_MAX_OUTPUT_TOKENS.' },
  { en: "API Error: Claude's response exceeded the {n} output token maximum for a request sent without streaming. The CLAUDE_CODE_MAX_OUTPUT_TOKENS environment variable cannot raise this limit.", ar: 'خطأ في API: تجاوز رد Claude الحد الأقصى لرموز الإخراج، وهو {n}، في طلب يُرسل رده دفعة واحدة. ولا يستطيع متغير البيئة CLAUDE_CODE_MAX_OUTPUT_TOKENS رفع هذا الحد.' },

  // Signing in
  { en: 'Not logged in · Please run /login', ar: 'لم يُسجَّل الدخول · يلزم تسجيل الدخول: /login' },
  { en: 'Not logged in · Run /login', ar: 'لم يُسجَّل الدخول · لتسجيل الدخول: /login' },
  { en: 'Login expired · Please run /login', ar: 'انتهت مدة تسجيل الدخول · يلزم تسجيل الدخول من جديد: /login' },
  { en: 'Login reached its time limit · Please run /login', ar: 'بلغ تسجيل الدخول مدته القصوى · يلزم تسجيل الدخول من جديد: /login' },
  { en: 'Login expired · Run /login to sign in again, or re-authenticate your Anthropic profile', ar: 'انتهت مدة تسجيل الدخول · لتسجيل الدخول من جديد: /login، أو تجديد المصادقة لملفك التعريفي في Anthropic' },
  { en: 'Anthropic profile login expired · Re-authenticate your Anthropic profile', ar: 'انتهت مدة الدخول بملفك التعريفي في Anthropic · يلزم تجديد المصادقة له' },
  // The apps have no /login, so their messages say to sign in from the app
  { en: 'Authentication required · Sign in again to continue', ar: 'تلزم المصادقة · للمتابعة يلزم تسجيل الدخول من جديد' },
  { en: 'Login expired · Sign in again to continue', ar: 'انتهت مدة تسجيل الدخول · للمتابعة يلزم تسجيل الدخول من جديد' },
  { en: 'Failed to authenticate: OAuth token revoked. Log in again.', ar: 'فشلت المصادقة: أُلغي رمز OAuth. يلزم تسجيل الدخول من جديد.' },
  { en: 'Failed to authenticate. API Error: {n} {reason}', ar: 'فشلت المصادقة. خطأ في API: {n} {reason}' },
  { en: 'Failed to refresh OAuth token: another Claude Code process is refreshing it or exited mid-refresh. This is usually transient; retry in a minute, and if it persists close other Claude Code processes or sign in again', ar: 'تعذّر تجديد رمز OAuth: عملية أخرى من Claude Code تجدده الآن، أو توقفت قبل أن تنتهي. هذا مؤقت في العادة. تلزم إعادة المحاولة بعد دقيقة، فإن استمر الخطأ فيلزم إغلاق عمليات Claude Code الأخرى أو تسجيل الدخول من جديد' },
  { en: "Failed to refresh OAuth token: the disk that holds the Claude Code config directory (~/.claude by default), or your disk quota on it, is full. Delete files you no longer need on that disk and retry; signing in again won't help", ar: 'تعذّر تجديد رمز OAuth: امتلأ القرص الذي فيه مجلد ضبط Claude Code، وهو ~/.claude افتراضيًا، أو امتلأت حصتك عليه. يلزم حذف ملفات لا حاجة إليها من ذلك القرص ثم إعادة المحاولة. ولا يفيد تسجيل الدخول من جديد' },
  { en: 'OAuth token revoked · Please run /login', ar: 'أُلغي رمز OAuth · يلزم تسجيل الدخول: /login' },
  { en: 'Please run /login · API Error: 401 Invalid authentication credentials', ar: 'يلزم تسجيل الدخول: /login · خطأ في API: 401 بيانات المصادقة غير صحيحة' },
  { en: 'Please run /login · API Error: 401 OAuth access token has expired{rest}', ar: 'يلزم تسجيل الدخول: /login · خطأ في API: 401 انتهت مدة رمز OAuth{rest}' },
  { en: 'Failed to authenticate: OAuth session expired and could not be refreshed', ar: 'فشلت المصادقة: انتهت مدة جلسة OAuth وتعذّر تجديدها' },
  { en: 'Failed to authenticate: OAuth token revoked. Please log in again or contact your administrator.', ar: 'فشلت المصادقة: أُلغي رمز OAuth. يلزم تسجيل الدخول من جديد أو التواصل مع مدير المنظمة.' },
  { en: 'Failed to authenticate: OAuth token revoked. Set CLAUDE_CODE_OAUTH_TOKEN to a new token from `claude setup-token`, or unset it and run `claude auth login`.', ar: 'فشلت المصادقة: أُلغي رمز OAuth. يلزم تعيين CLAUDE_CODE_OAUTH_TOKEN إلى رمز جديد من `claude setup-token`، أو إلغاء تعيينه ثم تشغيل `claude auth login`.' },
  { en: 'Could not refresh your login because another Claude Code process is refreshing it (or exited mid-refresh) · Try again in a minute; if it keeps happening, close other Claude Code windows or sign in again with /login', ar: 'تعذّر تجديد تسجيل الدخول لأن عملية أخرى من Claude Code تجدده الآن، أو توقفت قبل أن تنتهي · تلزم إعادة المحاولة بعد دقيقة، فإن تكرر هذا فيلزم إغلاق نوافذ Claude Code الأخرى أو تسجيل الدخول من جديد: /login' },
  { en: "Could not refresh your login: the disk that holds the Claude Code config directory (~/.claude by default), or your disk quota on it, is full · Delete files you no longer need on that disk, then try again · Signing in again won't help", ar: 'تعذّر تجديد تسجيل الدخول: امتلأ القرص الذي فيه مجلد ضبط Claude Code، وهو ~/.claude افتراضيًا، أو امتلأت حصتك عليه · يلزم حذف ملفات لا حاجة إليها من ذلك القرص ثم إعادة المحاولة · ولا يفيد تسجيل الدخول من جديد' },
  { en: 'Your account does not have access to Claude. Please login again or contact your administrator.', ar: 'ليس لحسابك إذن باستعمال Claude. يلزم تسجيل الدخول من جديد أو التواصل مع مدير المنظمة.' },
  { en: "Your account is on hold and can't use Claude Code. View details or appeal: {url}", ar: 'حسابك موقوف ولا يستطيع استعمال Claude Code. للتفاصيل أو الاعتراض: {url}' },
  { en: "Your account is on hold and can't sign in to Claude Code. View details or appeal: {url}", ar: 'حسابك موقوف ولا يستطيع تسجيل الدخول إلى Claude Code. للتفاصيل أو الاعتراض: {url}' },
  { en: 'Invalid API key · Fix external API key', ar: 'مفتاح API غير صحيح · يلزم تصحيح المفتاح الخارجي' },
  { en: "Your apiKeyHelper script is failing · This usually means you need to re-authenticate with your provider · Run /status to see the script's error output", ar: 'يفشل البرنامج النصي apiKeyHelper · يعني هذا في العادة أن المصادقة مع مزوّد الخدمة تحتاج إلى تجديد · لعرض خطأ البرنامج: /status' },
  { en: 'Invalid auth token · Fix external auth token', ar: 'رمز المصادقة غير صحيح · يلزم تصحيح رمز المصادقة الخارجي' },
  { en: 'Invalid ANTHROPIC_CUSTOM_HEADERS · Fix the environment variable', ar: 'قيمة ANTHROPIC_CUSTOM_HEADERS غير صحيحة · يلزم تصحيح متغير البيئة' },
  { en: 'Invalid request header from the environment · Fix the environment variable', ar: 'في متغيرات البيئة ترويسة طلب غير صحيحة · يلزم تصحيح متغير البيئة' },
  { en: 'Your ANTHROPIC_API_KEY belongs to a disabled organization · Unset the environment variable to use your subscription instead', ar: 'المفتاح ANTHROPIC_API_KEY يخص منظمة معطّلة · يلزم إلغاء تعيين متغير البيئة لاستعمال اشتراكك بدلًا منه' },
  { en: 'Your ANTHROPIC_API_KEY belongs to a disabled organization · Update or unset the environment variable', ar: 'المفتاح ANTHROPIC_API_KEY يخص منظمة معطّلة · يلزم تحديث متغير البيئة أو إلغاء تعيينه' },
  { en: 'Your organization has disabled API key authentication · Run /login to sign in with your claude.ai account', ar: 'أوقفت منظمتك المصادقة بمفاتيح API · لتسجيل الدخول بحسابك في claude.ai: /login' },
  { en: 'Your organization has disabled API key authentication · Unset ANTHROPIC_API_KEY to use your claude.ai account instead', ar: 'أوقفت منظمتك المصادقة بمفاتيح API · لاستعمال حسابك في claude.ai بدلًا منها يلزم إلغاء تعيين ANTHROPIC_API_KEY' },
  { en: 'Your organization has disabled API key authentication · Unset ANTHROPIC_API_KEY and run /login to sign in with your claude.ai account', ar: 'أوقفت منظمتك المصادقة بمفاتيح API · يلزم إلغاء تعيين ANTHROPIC_API_KEY، ثم تسجيل الدخول بحسابك في claude.ai: /login' },
  { en: 'Your organization has disabled API key authentication · Unset the apiKeyHelper setting and run /login to sign in with your claude.ai account', ar: 'أوقفت منظمتك المصادقة بمفاتيح API · يلزم إلغاء الإعداد apiKeyHelper، ثم تسجيل الدخول بحسابك في claude.ai: /login' },
  { en: 'Your organization has disabled API key authentication · Sign in again with your claude.ai account', ar: 'أوقفت منظمتك المصادقة بمفاتيح API · يلزم تسجيل الدخول من جديد بحسابك في claude.ai' },
  { en: 'Your organization has disabled Claude subscription access for Claude Code · Use an Anthropic API key instead, or ask your admin to enable access', ar: 'أوقفت منظمتك استعمال اشتراك Claude في Claude Code · يلزم استعمال مفتاح API من Anthropic، أو الطلب من مدير المنظمة أن يسمح به' },
  { en: "Your organization's settings need an update. Ask your administrator to fix the API key helper configuration.", ar: 'تحتاج إعدادات منظمتك إلى تحديث. يلزم الطلب من مدير المنظمة أن يصلح ضبط برنامج مفتاح API.' },
  { en: "Couldn't load your organization's settings. Check your connection, then restart Claude Code.", ar: 'تعذّر تحميل إعدادات منظمتك. يلزم التحقق من الاتصال ثم إعادة تشغيل Claude Code.' },
  { en: 'Restart Claude Code to finish signing in.', ar: 'يلزم إعادة تشغيل Claude Code لإتمام تسجيل الدخول.' },
  { en: 'Cloud gateway session expired — run /login to reconnect.', ar: 'انتهت مدة جلسة البوابة السحابية. لإعادة الاتصال: /login.' },
  { en: 'Not signed in to the Cloud gateway — run /login.', ar: 'لم يُسجَّل الدخول إلى البوابة السحابية. يلزم تسجيل الدخول: /login.' },
  { en: 'Claude login not accepted · Run /login, then try again', ar: 'لم يُقبل تسجيل الدخول إلى Claude · يلزم تسجيل الدخول: /login، ثم إعادة المحاولة' },

  // Models and versions
  { en: "There's an issue with the selected model ({model}). It may not exist or you may not have access to it. Run /model to pick a different model.", ar: 'توجد مشكلة في النموذج المختار: {model}. قد يكون غير موجود، أو لا إذن لك باستعماله. لاختيار نموذج آخر: /model.' },
  { en: "There's an issue with the selected model ({model}). It may not exist or you may not have access to it.", ar: 'توجد مشكلة في النموذج المختار: {model}. قد يكون غير موجود، أو لا إذن لك باستعماله.' },
  { en: 'Claude Opus is not available with the Claude Pro plan. If you have updated your subscription plan recently, run /logout and /login for the plan to take effect.', ar: 'نموذج Claude Opus غير متاح في اشتراك Claude Pro. إن كان اشتراكك قد تغيّر مؤخرًا فيلزم تسجيل الخروج ثم الدخول ليبدأ أثره: /logout ثم /login.' },
  { en: 'API Error: 400 Auto mode needs a newer version of Claude Code', ar: 'خطأ في API: 400 يحتاج الوضع التلقائي إلى إصدار أحدث من Claude Code' },
  { en: "API Error: 400 Claude Code {version} does not support this model; version {version2} or newer is required. Run 'claude update', or update the Claude desktop app, then try again.", ar: 'خطأ في API: 400 لا يدعم Claude Code {version} هذا النموذج، ويلزم الإصدار {version2} أو أحدث. يلزم التحديث بالأمر claude update، أو تحديث تطبيق Claude لسطح المكتب، ثم إعادة المحاولة.' },
  { en: "API Error: 400 Claude Code {version} or later is required for your organization. You're on {version2}. Run 'claude update', or update the Claude desktop app, to continue. If your IT team manages updates, ask them for {version3} or later.", ar: 'خطأ في API: 400 تشترط منظمتك Claude Code {version} أو أحدث، وإصدارك الحالي {version2}. للمتابعة يلزم التحديث بالأمر claude update، أو تحديث تطبيق Claude لسطح المكتب. وإن كان قسم التقنية يتولى التحديث فيُطلب منه الإصدار {version3} أو أحدث.' },
  { en: "API Error: Effort '{level}' isn't available with thinking turned off on this model · run /effort {level2} to continue, or turn thinking back on (unset MAX_THINKING_TOKENS=0)", ar: 'خطأ في API: مستوى الجهد {level} غير متاح في هذا النموذج والتفكير متوقف · للمتابعة: /effort {level2}، أو تشغيل التفكير من جديد بإلغاء تعيين MAX_THINKING_TOKENS=0' },

  // Safeguards
  { en: "API Error: {model} can't help with this. Start a new session to continue.", ar: 'خطأ في API: لا يستطيع {model} المساعدة في هذا. للمتابعة يلزم بدء جلسة جديدة.' },
  { en: "API Error: {model}'s safeguards flagged this message. Our intentionally broad safeguards allow us to deliver more capabilities faster, but can sometimes flag legitimate cybersecurity work. Send feedback with /feedback or learn more: {url}", ar: 'خطأ في API: اعترضت وسائل الحماية في {model} على هذه الرسالة. وسائل الحماية عندنا واسعة عن قصد لنقدّم قدرات أكثر في وقت أقصر، لكنها قد تعترض أحيانًا على عمل مشروع في الأمن السيبراني. لإرسال رأيك: /feedback، ولمعرفة المزيد: {url}' },

  // A conversation that the service refuses
  // The apps leave out the command at the end
  { en: 'API Error: 400 due to tool use concurrency issues.', ar: 'خطأ في API: 400 · تداخل في استعمال الأدوات.' },
  { en: 'API Error: 400 orphaned tool_result in conversation history.', ar: 'خطأ في API: 400 · في المحادثة نتيجة أداة tool_result بلا استدعاء.' },
  { en: 'API Error: 400 duplicate tool_use ID in conversation history.', ar: 'خطأ في API: 400 · في المحادثة معرّف استدعاء أداة tool_use مكرر.' },
  { en: 'API Error: 400 due to tool use concurrency issues. Run /rewind to recover the conversation.', ar: 'خطأ في API: 400 · تداخل في استعمال الأدوات. لاستعادة المحادثة: /rewind.' },
  { en: 'API Error: 400 orphaned tool_result in conversation history. Run /rewind to recover the conversation.', ar: 'خطأ في API: 400 · في المحادثة نتيجة أداة tool_result بلا استدعاء. لاستعادة المحادثة: /rewind.' },
  { en: 'API Error: 400 duplicate tool_use ID in conversation history. Run /rewind to recover the conversation.', ar: 'خطأ في API: 400 · في المحادثة معرّف استدعاء أداة tool_use مكرر. لاستعادة المحادثة: /rewind.' },

  // Auto mode
  { en: 'Auto mode is unavailable — the server returned no safety verdict for the last {n} responses, so Claude stopped. Send a message to try again, or switch out of auto mode.', ar: 'الوضع التلقائي غير متاح: لم يُرجع الخادم حكم السلامة في آخر الردود، وعددها {n}، فتوقف Claude. لإعادة المحاولة: إرسال رسالة، أو الانتقال من الوضع التلقائي إلى وضع آخر.' },

  // Stopped by the person
  { en: '[Request interrupted by user]', ar: 'أوقف المستخدم الطلب' },
  { en: '[Request interrupted by user for tool use]', ar: 'أوقف المستخدم الطلب عند استعمال أداة' },
]
