# Words

Every technical word in the Arabic text, and where it comes from. The text itself is in `mod/hooks/strings/`.

The first table follows the owner's glossary. The second holds the words that the glossary lacks. Each source was checked on 2026-12-29: the Forgejo, Firefox, WordPress, Ysmu and Pro Git lists by their entries, and Wikipedia by the title of the Arabic article that its API links to the English one.

## Words from the glossary

"1" to "5" are the sections of `glossary.md`. "hardware 1" to "hardware 5" are the sections of `glossary-hardware.md`. Both files are in `docs/` of https://github.com/alequab/arabic-on-github.

| English | Arabic | Section |
| --- | --- | --- |
| agent / subagent | الوكيل / الوكيل الفرعي | hardware 5 |
| background task | المهمة الخلفية | hardware 5 |
| branch | الفرع | 1 |
| bug | الخطأ البرمجي | 5 |
| changelog, release notes | ملاحظات الإصدار | 1 |
| code | الشيفرة | 2 |
| command | الأمر | 5 |
| commit | الإيداع | 1 |
| compaction | ضغط المحادثة | hardware 5 |
| configuration | الضبط | 5 |
| context, context window | السياق، نافذة السياق | hardware 5 |
| conversation | المحادثة | hardware 5 |
| dashboard | لوحة التحكم | 5 |
| debugging | التنقيح | 5 |
| default | الافتراضي | 5 |
| dependency | الاعتمادية | 5 |
| diff | الفروق | 1 |
| documentation | التوثيق | 5 |
| effort level | مستوى الجهد | hardware 5 |
| file / folder | الملف / المجلد | 4 |
| fork (a conversation) | نسخة المحادثة | hardware 5 |
| graphics processor | معالج الرسوميات | hardware 1 |
| hook | الخطاف | 1 |
| inference | الاستنتاج | hardware 4 |
| install | التثبيت | 5 |
| keyboard shortcut | اختصار لوحة المفاتيح | 5 |
| link | الرابط | 2 |
| log | سجل التشغيل | hardware 5 |
| model | النموذج | hardware 5 |
| notification | الإشعار | 1 |
| option | الخيار | 5 |
| organization / member | المنظمة / العضو | 1 |
| permission | الإذن | 5 |
| plugin / extension | الإضافة | 5 |
| prompt | الطلب | hardware 5 |
| pull request | طلب السحب | 1 |
| push | الدفع | 1 |
| README | الملف التمهيدي | 1 |
| repository | المستودع | 1 |
| review | المراجعة | 1 |
| runner | المشغِّل | 1 |
| script | البرنامج النصي | 2 |
| server | الخادم | hardware 5 |
| session | الجلسة | hardware 5 |
| settings | الإعدادات | 5 |
| skill | المهارة | hardware 5 |
| summary | الملخّص | hardware 5 |
| terminal | الطرفية | 5 |
| text editor | محرر النصوص | 5 |
| thinking | التفكير | hardware 5 |
| token | الرمز | hardware 5 |
| tool | الأداة | hardware 5 |
| update / upgrade | التحديث / الترقية | 5 |
| user interface | الواجهة | 5 |
| version | رقم الإصدار | 1 |
| vulnerability | الثغرة الأمنية | 1 |
| workflow | سير العمل | 1 |

The text avoids the three rows marked ؟ that could occur here: argument, check out, and job.

## Words missing from the glossary

The words marked "not looked up yet" came with the desktop app's texts on 2026-12-30.

| English | Arabic | Source | Why this word |
| --- | --- | --- | --- |
| advisor (a second model) | المستشار | no source found | The everyday word. |
| animation | الرسوم المتحركة | no source found | The Wikipedia title is «تحريك صور», which names the act and not the result. |
| API credentials | بيانات المصادقة | [Forgejo](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/options/locale/locale_ar.ini): credentials = «بيانات اعتماد» | «المصادقة» is the glossary's word for authentication, so the reader meets one word. |
| archive / unarchive | الأرشفة / إلغاء الأرشفة | not looked up yet |  |
| artifact (a page that Claude publishes) | الصفحة المنشورة | [Forgejo](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/options/locale/locale_ar.ini) has «الآثار» for Artifacts. [Arabic Wikipedia, «مصنوع (تطوير البرمجيات)»](https://ar.wikipedia.org/wiki/مصنوع_(تطوير_البرمجيات)) | Both source words name build files. In Claude an artifact is a page on claude.ai, and «الآثار» reads as antiquities. **Needs the owner's choice.** |
| budget | الميزانية | no source found | The everyday word. |
| category | النوع | not looked up yet | A column of `/context`. |
| cell (of a notebook) | الخلية | not looked up yet |  |
| chart | الرسم البياني | Glossary row «diagram» names it for another meaning | The glossary keeps «المخطط» for a diagram, so the two stay apart. |
| clipboard | الحافظة | [WordPress glossary](https://translate.wordpress.org/locale/ar/default/glossary/), [Arabic Wikipedia, «حافظة (حوسبة)»](https://ar.wikipedia.org/wiki/حافظة_(حوسبة)), [Firefox](https://github.com/mozilla-l10n/firefox-l10n/tree/main/ar) |  |
| cloud | السحابة، سحابي | [Arabic Wikipedia, «حوسبة سحابية»](https://ar.wikipedia.org/wiki/حوسبة_سحابية) |  |
| color scheme, theme | نسق الألوان | [Ysmu](https://www.noureddin.dev/ysmu) | Forgejo and Wikipedia say «السمة», which the glossary rejects for an HTML attribute. WordPress says «القالب», which is the glossary's word for a template. |
| column (of the terminal) | العمود | not looked up yet |  |
| connection refused, dropped | رُفض الاتصال، انقطع الاتصال | no source found | Plain words. |
| connector (claude.ai) | الموصل | no source found | **Needs the owner's choice.** |
| cron, schedule | الجدولة، المهمة المجدولة | [Arabic Wikipedia, «جدولة (حاسوب)»](https://ar.wikipedia.org/wiki/جدولة_(حاسوب)) |  |
| customize | التخصيص | not looked up yet |  |
| deferred (a tool) | المؤجّل تحميله | not looked up yet |  |
| dialog | نافذة الحوار | [Arabic Wikipedia, «نافذة حوار»](https://ar.wikipedia.org/wiki/نافذة_حوار) |  |
| dictation | الإملاء الصوتي | [Arabic Wikipedia, «مملاة»](https://ar.wikipedia.org/wiki/مملاة) is the machine | The noun of the same root. |
| environment (where a session runs) | بيئة التشغيل | not looked up yet | «البيئة» alone is the environment of variables. |
| environment variable | متغير البيئة | [Pro Git terms](https://www.noureddin.dev/progit2/D-terms.html) |  |
| exit code | رمز الخروج | [Arabic Wikipedia, «حالة الانتهاء»](https://ar.wikipedia.org/wiki/حالة_الانتهاء); [Pro Git terms](https://www.noureddin.dev/progit2/D-terms.html): «قيمة خروج» | The number that a command returns, so «رمز» and the root of «خروج». |
| feedback | الرأي | no source found | «الملاحظات» is taken by release notes and review findings. |
| firewall | جدار الحماية | [Arabic Wikipedia, «جدار حماية (حوسبة)»](https://ar.wikipedia.org/wiki/جدار_حماية_(حوسبة)) |  |
| full screen | ملء الشاشة | [Firefox](https://github.com/mozilla-l10n/firefox-l10n/tree/main/ar), [Forgejo](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/options/locale/locale_ar.ini): «املأ الشاشة» |  |
| gateway | البوابة | [Arabic Wikipedia, «بوابة (شبكات)»](https://ar.wikipedia.org/wiki/بوابة_(شبكات)) |  |
| goal (`/goal`) | الغاية | no source found | The glossary uses «الهدف» for a milestone. |
| header (HTTP) | الترويسة | [Arabic Wikipedia, «ترويسة (حوسبة)»](https://ar.wikipedia.org/wiki/ترويسة_(حوسبة)) |  |
| hint (under a text box) | التلميح | [Arabic Wikipedia, «تلميح (حاسوب)»](https://ar.wikipedia.org/wiki/تلميح_(حاسوب)) |  |
| IDE | بيئة التطوير | [Arabic Wikipedia, «بيئة تطوير متكاملة»](https://ar.wikipedia.org/wiki/بيئة_تطوير_متكاملة), [Pro Git terms](https://www.noureddin.dev/progit2/D-terms.html) | «المتكاملة» is dropped, as Pro Git allows. |
| idle | بلا عمل | not looked up yet | An agent that waits. |
| interrupt, stop | الإيقاف | no source found | One word for both, because the reader sees one result. **Needs the owner's choice** if they must differ. |
| kernel (of a notebook) | النواة | not looked up yet |  |
| keychain | سلسلة المفاتيح | no source found | The meaning of the English word. |
| loop (`/loop`) | التكرار | [WordPress glossary](https://translate.wordpress.org/locale/ar/default/glossary/): «حلقة» | «حلقة» is the programming construct. Here a prompt is repeated. |
| manifest | ملف التعريف | no source found | It says what the file does. |
| marketplace (of plugins) | متجر الإضافات | [Arabic Wikipedia, «متجر تطبيقات»](https://ar.wikipedia.org/wiki/متجر_تطبيقات) is for apps | «الإضافة» is the glossary's word for a plugin. |
| merge base | نقطة الالتقاء | no source found | The commit where two branches meet. |
| minimize | التصغير | not looked up yet |  |
| mode | الوضع | [Ysmu](https://www.noureddin.dev/ysmu) |  |
| monitor (a command) | المتابعة | no source found | «المراقبة» is used for watching a pull request. |
| notebook | الدفتر | not looked up yet |  |
| output (of a command) | المخرجات | [Pro Git terms](https://www.noureddin.dev/progit2/D-terms.html): «ناتج» | The glossary has «رموز الإخراج», and «المخرجات» keeps that root. **Needs the owner's choice.** |
| output style | أسلوب الرد | no source found | The setting changes how Claude answers. |
| pane, panel | اللوحة | not looked up yet | The same word as a dashboard, which is «لوحة التحكم». |
| path | المسار | not looked up yet |  |
| percentage | النسبة | not looked up yet |  |
| permission mode | وضع الأذونات | Ysmu for «وضع», glossary for «الإذن» |  |
| plan (subscription) | الاشتراك | [Arabic Wikipedia, «نموذج عمل بالاشتراك»](https://ar.wikipedia.org/wiki/نموذج_عمل_بالاشتراك) | «الخطة» is taken by plan mode. |
| plan mode | وضع الخطة | [Arabic Wikipedia, «خطة»](https://ar.wikipedia.org/wiki/خطة), Ysmu for «وضع» |  |
| presentation, slides | العرض التقديمي | [Arabic Wikipedia, «عرض تقديمي»](https://ar.wikipedia.org/wiki/عرض_تقديمي) |  |
| progress bar | شريط التقدم | [Arabic Wikipedia, «شريط تقدم»](https://ar.wikipedia.org/wiki/شريط_تقدم) |  |
| proxy | الخادم الوسيط | [Firefox](https://github.com/mozilla-l10n/firefox-l10n/tree/main/ar): «الوسيط» | The Wikipedia title is «وكيل», which is the glossary's word for an agent. |
| QR code | رمز الاستجابة السريعة | [Arabic Wikipedia, «رمز استجابة سريعة»](https://ar.wikipedia.org/wiki/رمز_استجابة_سريعة) |  |
| quota | الحصة | [Arabic Wikipedia, «حصص نسبية للقرص»](https://ar.wikipedia.org/wiki/حصص_نسبية_للقرص) |  |
| remote control | التحكم عن بُعد | [Arabic Wikipedia, «جهاز تحكم عن بعد»](https://ar.wikipedia.org/wiki/جهاز_تحكم_عن_بعد) is the device |  |
| rewind, checkpoint | الإرجاع، نقطة الرجوع | no source found | **Needs the owner's choice.** |
| safeguards | وسائل الحماية | no source found | A reviewer read «الحماية» alone as a protection that was turned off. |
| sandbox | المَعزِل | [Ysmu](https://www.noureddin.dev/ysmu) | The Wikipedia title is «ملعب». |
| scroll | التمرير | [Arabic Wikipedia, «تمرير (مشهد)»](https://ar.wikipedia.org/wiki/تمرير_(مشهد)) |  |
| sign in / sign out | تسجيل الدخول / تسجيل الخروج | [Forgejo](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/options/locale/locale_ar.ini) |  |
| single sign-on | تسجيل الدخول الموحّد | no source found | [Arabic Wikipedia, «تسجيل دخول أحادي»](https://ar.wikipedia.org/wiki/تسجيل_دخول_أحادي) has another word. |
| sleep (of a computer) | وضع السكون | [Arabic Wikipedia, «وضع السكون»](https://ar.wikipedia.org/wiki/وضع_السكون) |  |
| spend limit | حد الإنفاق | no source found |  |
| staged (a file) | المؤهل | [Pro Git terms](https://www.noureddin.dev/progit2/D-terms.html) |  |
| status, status line | الحال، سطر الحالة | [Forgejo](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/options/locale/locale_ar.ini): «حالة», [WordPress glossary](https://translate.wordpress.org/locale/ar/default/glossary/): «حالة» | The owner's glossary writes «الحال». The line keeps «الحالة». **Needs the owner's choice.** |
| suggestion | الاقتراح | not looked up yet |  |
| symlink | الرابط الرمزي | [Forgejo](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/options/locale/locale_ar.ini) | [Arabic Wikipedia, «وصلة لينة»](https://ar.wikipedia.org/wiki/وصلة_لينة) has another word. |
| timeout | المهلة | no source found |  |
| transcript | نص المحادثة | no source found |  |
| turn | الدور | no source found | One prompt and the work that follows it. **Needs the owner's choice.** |
| untracked (a file) | غير متعقَّب | [Pro Git terms](https://www.noureddin.dev/progit2/D-terms.html) |  |
| usage credits | رصيد الاستعمال الإضافي | no source found | Bought apart from the subscription. «الرصيد» alone is the API credit balance. |
| usage, usage limit | الاستعمال، حد الاستعمال | Glossary: «الاستعمال» runs through its text |  |
| whiteboard | اللوحة البيضاء | [Arabic Wikipedia, «سبورة بيضاء»](https://ar.wikipedia.org/wiki/سبورة_بيضاء) | The one place is a drawing page, so «لوحة». |
| workspace (working directory) | مجلد العمل | Glossary: «المجلد» |  |
| worktree, working tree | شجرة العمل | [Pro Git terms](https://www.noureddin.dev/progit2/D-terms.html) | Pro Git has working tree. A Git worktree is another one of the same kind. |

## Rules that shaped the wording

- An instruction puts the purpose first and the key last, as in `للإيقاف: esc`. The line then starts from the right.
- Arabic text holds no brackets and no guillemets, because the Windows terminal draws them reversed. Straight quotes and commas take their place.
- A command's description has no Latin word before its end, because the row starts with the command's Latin name.
- `/fork` is «نسخة المحادثة» and `/branch` is «فرع من المحادثة», as in the glossary.
