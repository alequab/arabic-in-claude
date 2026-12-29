<div align="center">

<img src="docs/readme/opening-kufic.svg" width="560" alt="بسم الله الرحمن الرحيم، والصلاة والسلام على رسول الله">

<h4 dir="rtl">واجهة Claude Code بالعربية · Claude Code in Arabic</h4>

<a href="LICENSE"><img src="docs/readme/badge-license.svg" alt="الترخيص: MIT · License: MIT"></a>

<div dir="rtl">

[ما تفعله الإضافة](#ما-تفعله-الإضافة) · [تطبيق سطح المكتب والويب](#في-تطبيق-سطح-المكتب-وعلى-الويب) · [الصور](#الصور) · [التثبيت](#التثبيت) · [التحديث](#التحديث) · [ردود Claude](#ردود-claude-بالعربية) · [ما يبقى بالإنجليزية](#ما-يبقى-بالإنجليزية) · [المساهمة](#المساهمة)

</div>

[What it does](#what-it-does) · [Desktop app and web](#in-the-desktop-app-and-on-the-web) · [Pictures](#pictures) · [Installing](#installing) · [Updating](#updating) · [Claude's replies](#claudes-replies-in-arabic) · [What stays in English](#what-stays-in-english) · [Contributing](#contributing)

</div>

<div dir="rtl">

### ما تفعله الإضافة

&rlm;Claude Code برنامج من Anthropic تطلب فيه من Claude أن يعمل على ملفات مشروعك، وواجهته بالإنجليزية. تعرض إضافة `arabic-ui` نصوص هذه الواجهة بالعربية: وصف الأوامر، والإعدادات، والنصائح، ورسائل الخطأ. وتعرض الرسائل العربية من اليمين إلى اليسار بترتيب صحيح للكلمات والأسماء والأرقام. وهي تغيّر ما يُعرض على الشاشة فقط، أما النص الذي يقرؤه Claude فلا يتغير.

هذه إضافة من المجتمع، وليست من عمل Anthropic.

يبيّن الجدول أين تظهر العربية: في الطرفية (البرنامج الذي تكتب فيه الأوامر)، وفي تبويب Code في تطبيق سطح المكتب، وفي VS Code.

| الجزء | الطرفية | تطبيق سطح المكتب | VS Code |
|---|---|---|---|
| ردود Claude ورسائلك العربية من اليمين إلى اليسار | ترتيب الكلمات دون المحاذاة | نعم | لم يُجرَّب بعد |
| قائمة الأوامر التي تظهر عند كتابة &lrm;`/`&lrm; | نعم | نعم | لم يُجرَّب بعد |
| ما يفعله Claude الآن | نعم | نعم | لم يُجرَّب بعد |
| أسطر الأدوات: ملخّصها بالعربية، ووصف كل أداة | نعم | نعم | لم يُجرَّب بعد |
| ما تطبعه الأوامر | نعم | نعم | لم يُجرَّب بعد |
| إشعارات المهام الخلفية ورسائل الخطأ | نعم | نعم | لم يُجرَّب بعد |
| صفحة المساعدة | &lrm;`/help`&lrm; | لوحة: &lrm;`/arabic-help`&lrm; | لم يُجرَّب بعد |
| أسماء الإعدادات في &lrm;`/config`&lrm; | نعم | لا | لا |
| شرح فوق طلب الإذن وفوق أسئلة Claude | نعم | لا | لا |
| النصائح، والتلميحات، وسطر ختام الرد وفيه المدة، والإشعارات تحت الشعار | نعم | لا | لا |
| لوحة &lrm;`/diff`&lrm; | نعم | لم يُجرَّب بعد | لم يُجرَّب بعد |

جُرّبت الإضافة على Windows، في الإصدارين &#x2066;2.1.353&#x2069; و&#x2066;2.1.358&#x2069; من Claude Code. ولم تُجرَّب بعد على macOS وLinux.

ولعرض صفحة المساعدة الأصلية بالإنجليزية في الطرفية اكتب &lrm;`/help en`&lrm;.

### في تطبيق سطح المكتب وعلى الويب

- **الاتجاه.** يأخذ التطبيق اتجاه الفقرة من أول حرف فيها، فتنقلب الفقرة العربية التي تبدأ باسم مثل README.md. تصحح الإضافة ذلك بعلامات لا تُرى، في الفقرات والقوائم والجداول. ولا تضع علامة داخل الشيفرة ولا داخل الروابط، ولنسخ نص عربي دون العلامات زر في القائمة التي يفتحها النقر الأيمن على النص المحدد.
- **لوحة المساعدة.** يفتحها الأمر &lrm;`/arabic-help`&lrm; بجانب المحادثة، وفيها الأوامر أزرارًا، ومعاني أزرار التطبيق الإنجليزية، ولغة ردود Claude. والضغط على أمر يكتبه في مربع الكتابة فقط، ولا يعمل قبل أن ترسله.
- **المحادثات المفتوحة قبل التثبيت.** اكتب فيها &lrm;`/reload-plugins`&lrm; لتظهر العربية.
- **على الويب.** تعمل في جلسات Claude Code على الويب الأجزاء نفسها التي في تطبيق سطح المكتب، إن أضفت الإضافة من حسابك. ولا تعمل الإضافات في محادثات claude.ai العادية.
- **إطار التطبيق.** أزرار التطبيق وشريطه الجانبي لا تصل إليها الإضافات. ويتبع اتجاه الإطار ترتيب اللغات في إعدادات Windows، فيصير من اليمين إن كانت العربية أول لغة فيها.

### الصور

قائمة الأوامر:

<p align="center" dir="rtl"><img src="docs/readme/menu.png" width="720" alt="قائمة الأوامر في الطرفية بعد كتابة الشرطة المائلة: أسماء الأوامر بالحروف اللاتينية، وبجانب كل أمر وصفه بالعربية"></p>

الإعدادات:

<p align="center" dir="rtl"><img src="docs/readme/config.png" width="720" alt="صفحة الإعدادات في الطرفية: أسماء الإعدادات بالعربية، وقيمها بالإنجليزية كما هي في البرنامج"></p>

في أثناء العمل: ملخّص الأدوات، والوكلاء، والسطر المتحرك، والنصيحة تحته:

<p align="center" dir="rtl"><img src="docs/readme/work.png" width="720" alt="جلسة عمل في الطرفية: سطر عربي يلخّص الأدوات التي استعملها Claude، ومدة كل دور وساعة انتهائه، وإشعار بانتهاء وكيل، والسطر المتحرك وتحته نصيحة، وفي الأسفل وضع الأذونات والتلميحات"></p>

شرح طلب الإذن:

<p align="center" dir="rtl"><img src="docs/readme/permission.png" width="720" alt="طلب إذن في الطرفية: فوقه شرح بالعربية لما يريده Claude ولما يعنيه السماح، وتحته الطلب نفسه وخياراته بالإنجليزية"></p>

### التثبيت

**من داخل Claude Code في الطرفية.** اكتب هذا السطر في مربع الكتابة:

</div>

```text
/plugin install arabic-ui --marketplace alequab/arabic-in-claude
```

<div dir="rtl">

يسألك البرنامج هل تضيف هذا المصدر، فأجب بالحرف `y`، ثم اختر نطاق التثبيت بمفتاح Enter.

**من سطر الأوامر.** شغّل هذا الأمر قبل فتح Claude Code:

</div>

```bash
claude plugin install arabic-ui --marketplace alequab/arabic-in-claude
```

<div dir="rtl">

**من حسابك على claude.ai.** تصلك الإصدارات الجديدة بعدها تلقائيًا، وتعمل الإضافة في Claude Code على الويب أيضًا، وفي كل طرفية تسجّل الدخول فيها بالحساب نفسه:

1. افتح [صفحة الإضافات](https://claude.ai/customize/plugins)، واختر **Add** ثم **Add marketplace**.
2. اكتب `alequab/arabic-in-claude`، ثم أضف `arabic-ui` من القائمة.
3. ابدأ جلسة جديدة.

**من تطبيق سطح المكتب:**

1. اضغط علامة + بجانب مربع الكتابة، ثم اختر **Plugins**.
2. اختر **Add marketplace** واكتب `alequab/arabic-in-claude`.
3. اختر **Add plugin**.

**للتجربة من نسخة من المستودع دون تثبيت.** استنسخ المستودع، ثم شغّل Claude Code من مجلده، فتعمل الإضافة في تلك الجلسة وحدها:

</div>

```bash
git clone https://github.com/alequab/arabic-in-claude
cd arabic-in-claude
claude --plugin-dir mod
```

<div dir="rtl">

### التحديث

إن أضفتها من حسابك على claude.ai فالتحديث تلقائي. وإن ثبّتها من الطرفية أو من تطبيق سطح المكتب فلا تُحدَّث وحدها، لأن Claude Code يوقف التحديث التلقائي لكل مصدر من خارج Anthropic. ويكفي تشغيله مرة واحدة من الطرفية:

1. اكتب &lrm;`/plugin`&lrm; ثم انتقل إلى **Marketplaces**.
2. اختر `arabic-in-claude`، ثم **Turn on auto-update**.

بعدها يبحث Claude Code عن الإصدار الجديد في أثناء العمل، ويعمل في الجلسة التالية. ويسري ذلك على تطبيق سطح المكتب في الجهاز نفسه بعد إغلاقه وفتحه. ومن لا يستعمل الطرفية يضيف &lrm;`"autoUpdate": true`&lrm; بعد `source` في مدخل `arabic-in-claude` من `extraKnownMarketplaces` في الملف &lrm;`~/.claude/settings.json`&lrm;.

**للتحديث يدويًا** شغّل الأمرين بهذا الترتيب، ثم ابدأ جلسة جديدة:

</div>

```bash
claude plugin marketplace update arabic-in-claude
claude plugin update arabic-ui@arabic-in-claude
```

<div dir="rtl">

**لإلغاء التثبيت:**

</div>

```bash
claude plugin uninstall arabic-ui
```

<div dir="rtl">

### ردود Claude بالعربية

لغة الردود إعداد مستقل لا تغيّره الإضافة. لتأتيك ردود Claude بالعربية في كل المشاريع، اكتب هذا الأمر في الطرفية أو في تطبيق سطح المكتب:

</div>

```text
/config language=arabic
```

<div dir="rtl">

### ما يبقى بالإنجليزية

- نص طلب الإذن وخياراته: يرسمها Claude Code بنفسه حفظًا للأمان، ولا تستطيع أي إضافة تغييرها. والإضافة تكتفي بشرحها من فوقها، في الطرفية، وقد لا يظهر الشرح في عرض ملء الشاشة.
- اللوحات مثل &lrm;`/model`&lrm; و&lrm;`/status`&lrm;: لا يتيح Claude Code للإضافات تغيير نصها.
- البحث في قائمة الأوامر: يجد الأمر باسمه، ولم يعد يجده بكلمة إنجليزية من وصفه.
- أسطر تطبعها بعض الأوامر، مثل &lrm;`/effort`&lrm; و&lrm;`/cd`&lrm;: لا يمرّرها Claude Code إلى الإضافات.
- أسماء الأوامر: هي ما تكتبه لتشغيل الأوامر.
- القيم في &lrm;`/config`&lrm;: لا يتيح Claude Code للإضافات تغييرها.
- عدد الرموز وكلمة Thinking في آخر سطر العمل في تطبيق سطح المكتب: يضيفهما التطبيق بعد ما ترسمه الإضافة.
- النصوص الجديدة بعد تحديث Claude Code: تبقى بالإنجليزية إلى أن تُترجم.
- أزرار تطبيق سطح المكتب وموقع claude.ai وقوائمهما وبطاقة الإذن فيهما: هي من التطبيق نفسه، ولا تصل إليها الإضافات. ومعاني أكثرها في لوحة المساعدة.

### المساهمة

النصوص العربية في المجلد [&lrm;`mod/hooks/strings/`&lrm;](mod/hooks/strings)، وكلماتها من مسرد [العربية على GitHub](https://github.com/alequab/arabic-on-github). فإن عرفت كلمة أصح، أو رأيت نصًا مقلوبًا أو باقيًا بالإنجليزية، فافتح مشكلة. وقواعد النصوص في [دليل المساهمة](CONTRIBUTING.md).

وما تقرؤه الإضافة وما تحفظه على جهازك في [سياسة الأمان](SECURITY.md)، وللمشاركة هنا [قواعد السلوك](CODE_OF_CONDUCT.md). والمشروع بترخيص [MIT](LICENSE).

</div>

---

### What it does

Claude Code is a program from Anthropic in which you ask Claude to work on your project's files, and its interface is in English. The `arabic-ui` mod shows the text of that interface in Arabic: command descriptions, settings, tips, and error messages. It also shows Arabic messages from right to left, with words, names, and numbers in the right order. It changes only what is drawn on the screen. The text that Claude reads doesn't change.

This is a community mod, not made by Anthropic.

The table shows where the Arabic appears: in the terminal (the program you type commands in), in the Code tab of the desktop app, and in VS Code.

| Part | Terminal | Desktop app | VS Code |
|---|---|---|---|
| Claude's replies and your messages in Arabic, from right to left | Word order, not alignment | Yes | Not tested yet |
| The command menu that opens when you type `/` | Yes | Yes | Not tested yet |
| What Claude is doing now | Yes | Yes | Not tested yet |
| Rows of tools: their summary in Arabic, and what each tool does | Yes | Yes | Not tested yet |
| The text that commands print | Yes | Yes | Not tested yet |
| Background task notices and error messages | Yes | Yes | Not tested yet |
| The help page | `/help` | A panel: `/arabic-help` | Not tested yet |
| The names of the settings in `/config` | Yes | No | No |
| An explanation above permission prompts and above Claude's questions | Yes | No | No |
| Tips, hints, the closing line with its duration, and the notices under the logo | Yes | No | No |
| The `/diff` pane | Yes | Not tested yet | Not tested yet |

The mod was tried on Windows, with Claude Code 2.1.353 and 2.1.358. It hasn't been tried on macOS and Linux yet.

To open the original help page in English in the terminal, type `/help en`.

### In the desktop app and on the web

- **Direction.** The app takes a paragraph's direction from its first letter, so an Arabic paragraph that opens with a name such as README.md turns around. The mod corrects this with invisible marks, in paragraphs, lists, and tables. It puts no mark inside code or links. To copy Arabic text without the marks, select it and use the mod's row in the right-click menu.
- **Help panel.** `/arabic-help` opens it beside the chat. It has the commands as buttons, the meanings of the app's English buttons, and the language of Claude's replies. A press only writes the command in the prompt box, and nothing runs until you send it.
- **Chats that were open before you installed the mod.** Type `/reload-plugins` in them to see the Arabic.
- **On the web.** Sessions of Claude Code on the web show the same parts as the desktop app, if you added the mod from your account. Mods don't run in ordinary claude.ai chats.
- **The app's frame.** Mods don't reach the app's buttons and sidebar. The side that the frame starts from follows the order of the languages in the Windows settings: it starts at the right when Arabic is the first one.

### Pictures

The command menu:

<p align="center"><img src="docs/readme/menu.png" width="720" alt="The command menu in the terminal after typing a slash: command names in Latin letters, each with its description in Arabic"></p>

The settings:

<p align="center"><img src="docs/readme/config.png" width="720" alt="The settings page in the terminal: the names of the settings in Arabic, and their values in English as the program has them"></p>

While it works: a summary of the tools, agents, the moving line, and a tip under it:

<p align="center"><img src="docs/readme/work.png" width="720" alt="A session at work in the terminal: an Arabic line that sums up the tools Claude used, how long each turn took and when it ended, a notice that an agent has finished, the moving line with a tip under it, and at the bottom the permission mode and the hints"></p>

The explanation of a permission prompt:

<p align="center"><img src="docs/readme/permission.png" width="720" alt="A permission prompt in the terminal: above it, an Arabic explanation of what Claude wants and what allowing it means, and below that the prompt itself and its choices in English"></p>

### Installing

**From inside Claude Code in the terminal.** Type this line in the prompt box:

```text
/plugin install arabic-ui --marketplace alequab/arabic-in-claude
```

The program asks whether to add this source. Answer with `y`, then choose the install scope with Enter.

**From the command line.** Run this command before you open Claude Code:

```bash
claude plugin install arabic-ui --marketplace alequab/arabic-in-claude
```

**From your claude.ai account.** You then get new versions automatically. The mod also works in Claude Code on the web, and in every terminal that you sign in to with the same account:

1. Open the [plugins page](https://claude.ai/customize/plugins), and choose **Add**, then **Add marketplace**.
2. Enter `alequab/arabic-in-claude`, then add `arabic-ui` from the list.
3. Start a new session.

**From the desktop app:**

1. Click + next to the prompt box, then choose **Plugins**.
2. Choose **Add marketplace** and enter `alequab/arabic-in-claude`.
3. Choose **Add plugin**.

**To try it from a copy of the repo without installing.** Clone the repo, then start Claude Code from its folder. The mod runs in that session only:

```bash
git clone https://github.com/alequab/arabic-in-claude
cd arabic-in-claude
claude --plugin-dir mod
```

### Updating

If you added it from your claude.ai account, it updates by itself. If you installed it from the terminal or the desktop app, it doesn't, because Claude Code turns automatic updates off for every source outside Anthropic. Turn them on once, in the terminal:

1. Type `/plugin`, then go to **Marketplaces**.
2. Choose `arabic-in-claude`, then **Turn on auto-update**.

From then on Claude Code looks for a new version while you work, and the next session runs it. This also covers the desktop app on the same computer, after you close it and open it again. If you don't use the terminal, add `"autoUpdate": true` after `source` in the `arabic-in-claude` entry of `extraKnownMarketplaces`, in the file `~/.claude/settings.json`.

**To update by hand**, run the two commands in this order, then start a new session:

```bash
claude plugin marketplace update arabic-in-claude
claude plugin update arabic-ui@arabic-in-claude
```

**To uninstall it:**

```bash
claude plugin uninstall arabic-ui
```

### Claude's replies in Arabic

The language of the replies is a separate setting that the mod doesn't change. To get Claude's replies in Arabic in every project, type this command in the terminal or in the desktop app:

```text
/config language=arabic
```

### What stays in English

- The wording and choices of permission prompts: Claude Code draws them itself, for safety, and no mod can change them. The mod only explains above them, in the terminal, and in fullscreen view the explanation may not show.
- Panels such as `/model` and `/status`: Claude Code gives mods no way to change their text.
- Searching the command menu: it finds a command by its name, and no longer by an English word of its description.
- Lines that some commands print, such as `/effort` and `/cd`: Claude Code doesn't hand them to mods.
- Command names: they are what you type to run the commands.
- The values in `/config`: Claude Code gives mods no way to change them.
- The number of tokens and the word Thinking at the end of the desktop app's working line: the app adds them after what the mod draws.
- New texts after a Claude Code update: they stay in English until they are translated.
- The buttons, menus, and permission card of the desktop app and of claude.ai: they belong to the app itself, and mods don't reach them. The help panel has the meanings of most of them.

### Contributing

The Arabic texts are in the folder [`mod/hooks/strings/`](mod/hooks/strings), and their words come from the glossary of [Arabic on GitHub](https://github.com/alequab/arabic-on-github). If you know a better word, or see a text that shows reversed or stays in English, open an issue. The rules for the texts are in the [contributing guide](CONTRIBUTING.md).

What the mod reads and what it keeps on your computer is in the [security policy](SECURITY.md), and the [code of conduct](CODE_OF_CONDUCT.md) applies here. The work is under the [MIT](LICENSE) license.
