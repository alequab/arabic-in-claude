<div dir="rtl">

# سياسة الأمان

&rlm;`arabic-ui` إضافة لبرنامج Claude Code تعمل على جهازك، أو في الجلسة السحابية إن أضفتها من حسابك على claude.ai، وتغيّر ما يُعرض على الشاشة. لا خادم لها، ولا تتصل بالشبكة، ولا تجمع بيانات أحد.

## الإصدار الذي نصلحه

نصلح آخر إصدار على الفرع الافتراضي &lrm;`main`&lrm; وحده.

## ما تفعله الإضافة وما لا تفعله

- تغيّر نصوص القوائم والأسطر التي يرسمها Claude Code، ومنها لوحة &lrm;`/diff`&lrm;. ولا تغيّر ما يقرؤه النموذج، ولا ما يُحفظ من المحادثة، إلا بأمرين لا يعملان حتى تكتبهما. يضيف كل منهما إلى أول كل محادثة تعليمة قصيرة: يطلب &lrm;`/arabic-steps`&lrm; من Claude وصف خطوات عمله بالعربية، ويطلب &lrm;`/arabic-brief`&lrm; منه إيجاز ردوده العربية. وتطبع الأوامر &lrm;`/help`&lrm; و&lrm;`/arabic-help`&lrm; و&lrm;`/arabic-debug`&lrm; نصًا عربيًا لا يُرسل إلى النموذج.
- يبني Claude Code قائمة المهارات التي يقرؤها النموذج من وصف الأوامر نفسه، فتعيد الإضافة إلى هذه القائمة وحدها نصها الإنجليزي كما كان. ويقارن &lrm;`code/same_requests.py`&lrm; كل ما يُرسل إلى النموذج في وجود الإضافة وفي غيابها.
- تضيف إلى الرسائل العربية عند عرضها علامات اتجاه لا تُرى. لا تُحفظ العلامات مع الرسالة ولا تُرسل، ولا توضع داخل الشيفرة ولا داخل الروابط.
- تضيف في الطرفية شرحًا فوق طلبات الإذن. لا تغيّر نص الطلب ولا خياراته، ولا تجيب عنه.
- لوحة المساعدة في تطبيق سطح المكتب لا تفتح إلا بالأمر &lrm;`/arabic-help`&lrm;. والضغط على زر فيها يكتب أمرًا في مربع الكتابة، ولا يرسله ولا يشغّله.
- تقرأ من إعداداتك إعدادًا واحدًا هو &lrm;`spinnerVerbs`&lrm;، لتُبقي الكلمات التي اخترتها. وتقرأ وضع الأذونات وقائمة الوكلاء العاملين لتعرضهما بالعربية.
- تقرأ متغير بيئة واحدًا هو &lrm;`CLAUDE_CODE_REMOTE`&lrm;، وعند كتابة &lrm;`/arabic-help`&lrm; فقط، لتعرف أنها في جلسة سحابية.
- تحتفظ في الذاكرة بآخر 500 نص وصل إليها من Claude Code، مثل أوصاف الأوامر وما تطبعه، ليعرضها الأمر &lrm;`/arabic-debug`&lrm;. وتزول بانتهاء الجلسة، ولا تكتبها الإضافة في ملف، ولا تنسخها إلا إذا ضغطت زر النسخ. وحين لا تُفتح لوحة يطبعها الأمر في المحادثة، فتُحفظ معها.
- تحفظ أربعة أشياء على جهازك: أسماء النصائح التي عُرضت، وهل أخبرتك بالأمر &lrm;`/arabic-help`&lrm;، وهل شغّلت &lrm;`/arabic-steps`&lrm;، وهل شغّلت &lrm;`/arabic-brief`&lrm;. والأولان يمنعان التكرار.
- تنسخ إلى الحافظة شيئًا واحدًا، وعند اختيارك فقط: النص المحدد دون علامات الاتجاه، من القائمة التي يفتحها النقر الأيمن.
- لا تشغّل أمرًا، ولا تقرأ ملفًا من مشروعك، ولا تكتب ملفًا.

## تعريف الثغرة الأمنية

- شرح فوق طلب إذن يصف غير ما يطلبه البرنامج، أو يهوّن من خطره.
- نص عربي يخفي تحذيرًا أو يقلب معناه.
- الإضافة تفعل شيئًا مما ذكرنا أعلاه أنها لا تفعله.

## الإبلاغ عن ثغرة أمنية

افتح مشكلة يبدأ عنوانها بكلمة «الأمان» (أو Security)، واذكر النص أو الملف وما يحدث وخطوات تكراره. فإن كان في التفاصيل ما يضر نشره قبل الإصلاح، فاكتب في المشكلة اسم الملف فقط، وأن فيه ثغرة أمنية، ولا تذكر التفاصيل. عندها يفتح القائم على المشروع صفحة خاصة على GitHub ويضيفك إليها.

أما ثغرات برنامج Claude Code نفسه فأبلغ بها Anthropic، لا هذا المستودع.

</div>

---

# Security policy

`arabic-ui` is a mod for Claude Code that runs on your own computer, or in the cloud session if you added it from your
claude.ai account, and changes what is drawn on the screen. It has no server, doesn't use the network, and collects no
one's data.

## Supported versions

Only the latest version on the default branch, `main`, is fixed.

## What the mod does and doesn't do

- It changes the text of the menus and lines that Claude Code draws, the `/diff` pane among them. It doesn't change what
  the model reads or what is stored of the conversation, except through two commands that are off until you type them. Each adds a
  short instruction at the start of each conversation: `/arabic-steps` asks Claude to describe its steps in Arabic, and
  `/arabic-brief` asks it to write its Arabic replies in fewer words. `/help`, `/arabic-help` and `/arabic-debug` print Arabic text, which isn't sent to
  the model.
- Claude Code builds the list of skills that the model reads from the same command descriptions, so the mod puts the
  original English back into that one list. `code/same_requests.py` compares everything that is sent to the model with
  the mod and without it.
- It adds invisible direction marks to Arabic messages when they are drawn. The marks aren't stored with the message or
  sent, and none goes inside code or links.
- In the terminal it adds an explanation above permission prompts. It doesn't change a prompt's words or choices, and
  doesn't answer it.
- The help panel in the desktop app opens only when you type `/arabic-help`. A button in it writes a command in the prompt
  box. It doesn't send the command or run it.
- It reads one of your settings, `spinnerVerbs`, to keep the words that you chose. It reads the permission mode and the
  list of running agents to show them in Arabic.
- It reads one environment variable, `CLAUDE_CODE_REMOTE`, and only when you type `/arabic-help`, to know that it is in a
  cloud session.
- It keeps the last 500 texts that Claude Code handed to it in memory, such as command descriptions and what commands print, to
  show them in `/arabic-debug`. They are gone when the session ends. The mod writes them to no file, and copies them only when
  you press the copy button. When no panel can open, the command prints them in the conversation, and they are kept with it.
- It keeps four things on your computer: the names of the tips that were shown, whether it told you about `/arabic-help`,
  whether you turned on `/arabic-steps`, and whether you turned on `/arabic-brief`. The first two keep it from repeating itself.
- It copies one thing to the clipboard, and only when you choose it: the selected text without the direction marks, from the
  right-click menu.
- It runs no command, reads no file of your project, and writes no file.

## What counts as a vulnerability

- An explanation above a permission prompt that describes something other than what the program asks, or makes its risk
  look smaller.
- An Arabic text that hides a warning or turns its meaning around.
- The mod doing something that the list above says it doesn't do.

## Reporting a vulnerability

Open an issue whose title starts with "Security" (or «الأمان»), and give the text or the file, what happens and how to
repeat it. If the details could do harm if published before the fix, write only the file name in the issue and that it
has a vulnerability, without the details. The maintainer then opens a private page on GitHub and adds you to it.

Report vulnerabilities of Claude Code itself to Anthropic, not to this repo.
