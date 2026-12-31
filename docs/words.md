# Words

Every technical word in the Arabic text, and where it comes from. The text itself is in `mod/hooks/strings/`.

The first table follows the owner's glossary. The second holds the words that the glossary lacks. Each source was checked on 2026-12-29 or 2026-12-30: the Forgejo, Firefox, WordPress, Ysmu and Pro Git lists by their entries, and Wikipedia by the title of the Arabic article that its API links to the English one.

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

The words that came with the texts of the desktop app and of claude.ai/code were looked up on 2026-12-30, in the same sources and in the articles of Hsoub Academy. "No source found" means that none of them has the word in this meaning. A different word that a source uses is in the last column.

| English | Arabic | Source | Why this word |
| --- | --- | --- | --- |
| activity panel, session rail | لوحة النشاط | no source found for the pair. [Forgejo](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/options/locale/locale_ar.ini): activity = «النشاط»; [Firefox](https://github.com/mozilla-l10n/firefox-l10n/tree/main/ar): pane = «لوحة» | Two English buttons open one panel, so the reader meets one word. |
| advisor (a second model) | المستشار | no source found | The everyday word. |
| animation | الرسوم المتحركة | no source found | The Wikipedia title is «تحريك صور», which names the act and not the result. |
| API credentials | بيانات المصادقة | [Forgejo](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/options/locale/locale_ar.ini): credentials = «بيانات اعتماد» | «المصادقة» is the glossary's word for authentication, so the reader meets one word. |
| archive / unarchive | الأرشفة / إلغاء الأرشفة | [Forgejo](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/options/locale/locale_ar.ini): archived = «مؤرشف» | The noun of the same root. No source found for unarchive. |
| artifact (a page that Claude publishes) | الصفحة المنشورة | [Forgejo](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/options/locale/locale_ar.ini) has «الآثار» for Artifacts. [Arabic Wikipedia, «مصنوع (تطوير البرمجيات)»](https://ar.wikipedia.org/wiki/مصنوع_(تطوير_البرمجيات)) | Both source words name build files. In Claude an artifact is a page on claude.ai, and «الآثار» reads as antiquities. **Needs the owner's choice.** |
| brief (replies) | الإيجاز | الجرجاني, «التعريفات», p. 41 (in the Shamela library, 2026-12-30): «أداء المقصود بأقل من العبارة المتعارفة» | The word of Arabic rhetoric for just this: the whole meaning in fewer words. الاختصار can also mean leaving something out. |
| budget | الميزانية | no source found | The everyday word. |
| category | الفئة | [Forgejo](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/options/locale_next/locale_ar.json), [Firefox](https://github.com/mozilla-l10n/firefox-l10n/tree/main/ar) | A column of `/context`. The [WordPress glossary](https://translate.wordpress.org/locale/ar/default/glossary/) says «تصنيف», which is the glossary's word for a label. |
| cell (of a notebook) | الخلية | [Hsoub Academy](https://academy.hsoub.com/questions/24300-x/): «خلايا», for Jupyter; [Firefox](https://github.com/mozilla-l10n/firefox-l10n/tree/main/ar): «خلية», for a table |  |
| chart | الرسم البياني | Glossary row «diagram» names it for another meaning | The glossary keeps «المخطط» for a diagram, so the two stay apart. |
| clipboard | الحافظة | [WordPress glossary](https://translate.wordpress.org/locale/ar/default/glossary/), [Arabic Wikipedia, «حافظة (حوسبة)»](https://ar.wikipedia.org/wiki/حافظة_(حوسبة)), [Firefox](https://github.com/mozilla-l10n/firefox-l10n/tree/main/ar) |  |
| cloud | السحابة، سحابي | [Arabic Wikipedia, «حوسبة سحابية»](https://ar.wikipedia.org/wiki/حوسبة_سحابية) |  |
| color scheme, theme | نسق الألوان | [Ysmu](https://www.noureddin.dev/ysmu) | Forgejo and Wikipedia say «السمة», which the glossary rejects for an HTML attribute. WordPress says «القالب», which is the glossary's word for a template. |
| column (of the terminal) | العمود | [Forgejo](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/options/locale/locale_ar.ini), [WordPress glossary](https://translate.wordpress.org/locale/ar/default/glossary/), [Firefox](https://github.com/mozilla-l10n/firefox-l10n/tree/main/ar) | The sources mean a column of a table or of text. |
| connection refused, dropped | رُفض الاتصال، انقطع الاتصال | no source found | Plain words. |
| connector (claude.ai) | الموصل | no source found | **Needs the owner's choice.** |
| cron, schedule | الجدولة، المهمة المجدولة | [Arabic Wikipedia, «جدولة (حاسوب)»](https://ar.wikipedia.org/wiki/جدولة_(حاسوب)) |  |
| custom (a schedule) | المخصّص | [Firefox](https://github.com/mozilla-l10n/firefox-l10n/tree/main/ar): custom domain = «نطاق مخصص» |  |
| customize | التخصيص | [Firefox](https://github.com/mozilla-l10n/firefox-l10n/tree/main/ar): «تخصيص الشريط الجانبي»; [WordPress glossary](https://translate.wordpress.org/locale/ar/default/glossary/): customizer = «أداة التخصيص» |  |
| deferred (a tool) | المؤجّل تحميله | no source found | [Arabic Wikipedia, «التحميل البطئ»](https://ar.wikipedia.org/wiki/التحميل_البطئ) is the nearest title, for lazy loading. It reads as a load that takes long, and here the load comes later. |
| dialog | نافذة الحوار | [Arabic Wikipedia, «نافذة حوار»](https://ar.wikipedia.org/wiki/نافذة_حوار) |  |
| dictation | الإملاء الصوتي | [Arabic Wikipedia, «مملاة»](https://ar.wikipedia.org/wiki/مملاة) is the machine | The noun of the same root. |
| domain (of a site) | النطاق | [Forgejo](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/options/locale/locale_ar.ini), [WordPress glossary](https://translate.wordpress.org/locale/ar/default/glossary/), [Firefox](https://github.com/mozilla-l10n/firefox-l10n/tree/main/ar), [Arabic Wikipedia, «نطاق (إنترنت)»](https://ar.wikipedia.org/wiki/نطاق_(إنترنت)) |  |
| environment (where a session runs) | بيئة التشغيل | [Hsoub Academy](https://academy.hsoub.com/programming/javascript/nodejs/x-r1463/): «بيئة تشغيل», for Node.js | «البيئة» alone is the environment of variables. The source means the program that runs JavaScript, and here it is the machine and its setup. |
| environment variable | متغير البيئة | [Pro Git terms](https://www.noureddin.dev/progit2/D-terms.html) |  |
| event (on GitHub) | الحدث | [Arabic Wikipedia, «حدث (حوسبة)»](https://ar.wikipedia.org/wiki/حدث_(حوسبة)), [Firefox](https://github.com/mozilla-l10n/firefox-l10n/tree/main/ar): «الأحداث» |  |
| exit code | رمز الخروج | [Arabic Wikipedia, «حالة الانتهاء»](https://ar.wikipedia.org/wiki/حالة_الانتهاء); [Pro Git terms](https://www.noureddin.dev/progit2/D-terms.html): «قيمة خروج» | The number that a command returns, so «رمز» and the root of «خروج». |
| feedback | الرأي | no source found | «الملاحظات» is taken by release notes and review findings. |
| firewall | جدار الحماية | [Arabic Wikipedia, «جدار حماية (حوسبة)»](https://ar.wikipedia.org/wiki/جدار_حماية_(حوسبة)) |  |
| full screen | ملء الشاشة | [Firefox](https://github.com/mozilla-l10n/firefox-l10n/tree/main/ar), [Forgejo](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/options/locale/locale_ar.ini): «املأ الشاشة» |  |
| gateway | البوابة | [Arabic Wikipedia, «بوابة (شبكات)»](https://ar.wikipedia.org/wiki/بوابة_(شبكات)) |  |
| goal (`/goal`) | الغاية | no source found | The glossary uses «الهدف» for a milestone. |
| header (HTTP) | الترويسة | [Arabic Wikipedia, «ترويسة (حوسبة)»](https://ar.wikipedia.org/wiki/ترويسة_(حوسبة)) |  |
| hint (under a text box) | التلميح | [Arabic Wikipedia, «تلميح (حاسوب)»](https://ar.wikipedia.org/wiki/تلميح_(حاسوب)) |  |
| IDE | بيئة التطوير | [Arabic Wikipedia, «بيئة تطوير متكاملة»](https://ar.wikipedia.org/wiki/بيئة_تطوير_متكاملة), [Pro Git terms](https://www.noureddin.dev/progit2/D-terms.html) | «المتكاملة» is dropped, as Pro Git allows. |
| idle | بلا عمل | no source found | An agent that waits. [Forgejo](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/options/locale_next/locale_ar.json), for a runner, and [Firefox](https://github.com/mozilla-l10n/firefox-l10n/tree/main/ar), for a connection, say «خامل». **Needs the owner's choice.** |
| interrupt, stop | الإيقاف | no source found | One word for both, because the reader sees one result. **Needs the owner's choice** if they must differ. |
| kernel (of a notebook) | النواة | [Arabic Wikipedia, «نواة (نظم تشغيل)»](https://ar.wikipedia.org/wiki/نواة_(نظم_تشغيل)) is the kernel of an operating system | English has one word for both, and so has the Arabic. |
| keychain | سلسلة المفاتيح | no source found | The meaning of the English word. |
| library (of sessions) | المكتبة | [Firefox](https://github.com/mozilla-l10n/firefox-l10n/tree/main/ar): «المكتبة»; [Arabic Wikipedia, «مكتبة»](https://ar.wikipedia.org/wiki/مكتبة) |  |
| loop (`/loop`) | التكرار | [WordPress glossary](https://translate.wordpress.org/locale/ar/default/glossary/): «حلقة» | «حلقة» is the programming construct. Here a prompt is repeated. |
| manifest | ملف التعريف | no source found | It says what the file does. |
| marketplace (of plugins) | متجر الإضافات | [Arabic Wikipedia, «متجر تطبيقات»](https://ar.wikipedia.org/wiki/متجر_تطبيقات) is for apps | «الإضافة» is the glossary's word for a plugin. |
| merge base | نقطة الالتقاء | no source found | The commit where two branches meet. |
| minimize | التصغير | [Firefox](https://github.com/mozilla-l10n/firefox-l10n/tree/main/ar): «صغّر» | The noun of the same verb. |
| mode | الوضع | [Ysmu](https://www.noureddin.dev/ysmu) |  |
| monitor (a command) | المتابعة | no source found | «المراقبة» is used for watching a pull request. |
| network access | الوصول إلى الشبكة | [Arabic Wikipedia, «التحكم في الوصول إلى الشبكة»](https://ar.wikipedia.org/wiki/التحكم_في_الوصول_إلى_الشبكة) |  |
| network secret | سر الشبكة | no source found for the pair | «السر» is the glossary's word for a secret. |
| notebook | الدفتر | no source found | [Arabic Wikipedia, «دفتر»](https://ar.wikipedia.org/wiki/دفتر) is the paper one. [Hsoub Academy](https://academy.hsoub.com/devops/linux/x-r388/) calls the Jupyter program «المفكرة». |
| notice (that a session receives) | الإشعار | [Forgejo](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/options/locale_next/locale_ar.json): system notices = «إشعارات النظام» | The same word as a notification. Firefox says «تنويه» for a privacy notice, which is a legal text. |
| output (of a command) | المخرجات | [Pro Git terms](https://www.noureddin.dev/progit2/D-terms.html): «ناتج» | The glossary has «رموز الإخراج», and «المخرجات» keeps that root. **Needs the owner's choice.** |
| output style | أسلوب الرد | no source found | The setting changes how Claude answers. |
| outputs (of a session) | ما أنتجته الجلسة | no source found | «المخرجات» is what a command prints. [Firefox](https://github.com/mozilla-l10n/firefox-l10n/tree/main/ar) says «الخرج» for a console and «الناتج» for a folder. |
| package manager | مدير الحزم | [Hsoub Academy](https://academy.hsoub.com/programming/javascript/nodejs/x-r1465/); [Arabic Wikipedia, «نظام إدارة الحزم»](https://ar.wikipedia.org/wiki/نظام_إدارة_الحزم) | The plural «مديرو الحزم» can be read as people, because «مدير المنظمة» is an administrator. So the button is «السماح بأدوات إدارة الحزم». |
| pane, panel | اللوحة | [Firefox](https://github.com/mozilla-l10n/firefox-l10n/tree/main/ar): «لوحة» | The same word as a dashboard, which is «لوحة التحكم». |
| path | المسار | [Forgejo](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/options/locale/locale_ar.ini), [Ysmu](https://www.noureddin.dev/ysmu), [Firefox](https://github.com/mozilla-l10n/firefox-l10n/tree/main/ar) |  |
| percentage | النسبة | [Arabic Wikipedia, «نسبة مئوية»](https://ar.wikipedia.org/wiki/نسبة_مئوية) | «المئوية» is dropped, because the column shows the % sign. |
| permission mode | وضع الأذونات | Ysmu for «وضع», glossary for «الإذن» |  |
| pin (a session) | التثبيت في أعلى القائمة | [Forgejo](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/options/locale/locale_ar.ini), [Firefox](https://github.com/mozilla-l10n/firefox-l10n/tree/main/ar): «ثبّت» | «التثبيت» alone is the glossary's word for install. |
| plan (subscription) | الاشتراك | [Arabic Wikipedia, «نموذج عمل بالاشتراك»](https://ar.wikipedia.org/wiki/نموذج_عمل_بالاشتراك) | «الخطة» is taken by plan mode. |
| plan mode | وضع الخطة | [Arabic Wikipedia, «خطة»](https://ar.wikipedia.org/wiki/خطة), Ysmu for «وضع» |  |
| presentation, slides | العرض التقديمي | [Arabic Wikipedia, «عرض تقديمي»](https://ar.wikipedia.org/wiki/عرض_تقديمي) |  |
| progress bar | شريط التقدم | [Arabic Wikipedia, «شريط تقدم»](https://ar.wikipedia.org/wiki/شريط_تقدم) |  |
| proxy | الخادم الوسيط | [Firefox](https://github.com/mozilla-l10n/firefox-l10n/tree/main/ar): «الوسيط» | The Wikipedia title is «وكيل», which is the glossary's word for an agent. |
| QR code | رمز الاستجابة السريعة | [Arabic Wikipedia, «رمز استجابة سريعة»](https://ar.wikipedia.org/wiki/رمز_استجابة_سريعة) |  |
| quota | الحصة | [Arabic Wikipedia, «حصص نسبية للقرص»](https://ar.wikipedia.org/wiki/حصص_نسبية_للقرص) |  |
| remote control | التحكم عن بُعد | [Arabic Wikipedia, «جهاز تحكم عن بعد»](https://ar.wikipedia.org/wiki/جهاز_تحكم_عن_بعد) is the device |  |
| rename | إعادة التسمية | no source found | [Forgejo](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/options/locale/locale_ar.ini) says «تغيير اسم», and [Firefox](https://github.com/mozilla-l10n/firefox-l10n/tree/main/ar) says «غيّر الاسم». |
| report (to copy) | التقرير | [Firefox](https://github.com/mozilla-l10n/firefox-l10n/tree/main/ar): «اعرض التقرير»; [Arabic Wikipedia, «تقرير»](https://ar.wikipedia.org/wiki/تقرير) |  |
| rewind, checkpoint | الإرجاع، نقطة الرجوع | no source found | **Needs the owner's choice.** |
| safeguards | وسائل الحماية | no source found | A reviewer read «الحماية» alone as a protection that was turned off. |
| sandbox | المَعزِل | [Ysmu](https://www.noureddin.dev/ysmu) | The Wikipedia title is «ملعب». |
| scheduled time | الموعد | no source found | The everyday word. «الجدولة» is the act. |
| scroll | التمرير | [Arabic Wikipedia, «تمرير (مشهد)»](https://ar.wikipedia.org/wiki/تمرير_(مشهد)) |  |
| setup | الإعداد | [Firefox](https://github.com/mozilla-l10n/firefox-l10n/tree/main/ar): «الإعداد» | «الضبط» is the glossary's word for configuration. |
| share (a session) | المشاركة | [Forgejo](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/options/locale/locale_ar.ini): «شارك» | The noun of the same verb. |
| sign in / sign out | تسجيل الدخول / تسجيل الخروج | [Forgejo](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/options/locale/locale_ar.ini) |  |
| single sign-on | تسجيل الدخول الموحّد | no source found | [Arabic Wikipedia, «تسجيل دخول أحادي»](https://ar.wikipedia.org/wiki/تسجيل_دخول_أحادي) has another word. |
| skip (a step) | التخطي | [Firefox](https://github.com/mozilla-l10n/firefox-l10n/tree/main/ar): «تخطَّ» | The noun of the same verb. |
| sleep (of a computer) | وضع السكون | [Arabic Wikipedia, «وضع السكون»](https://ar.wikipedia.org/wiki/وضع_السكون) |  |
| spend limit | حد الإنفاق | no source found |  |
| staged (a file) | المؤهل | [Pro Git terms](https://www.noureddin.dev/progit2/D-terms.html) |  |
| status, status line | الحال، سطر الحالة | [Forgejo](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/options/locale/locale_ar.ini): «حالة», [WordPress glossary](https://translate.wordpress.org/locale/ar/default/glossary/): «حالة» | The owner's glossary writes «الحال». The line keeps «الحالة». **Needs the owner's choice.** |
| suggestion | الاقتراح | [Firefox](https://github.com/mozilla-l10n/firefox-l10n/tree/main/ar): «الاقتراحات» |  |
| symlink | الرابط الرمزي | [Forgejo](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/options/locale/locale_ar.ini) | [Arabic Wikipedia, «وصلة لينة»](https://ar.wikipedia.org/wiki/وصلة_لينة) has another word. |
| tab (of a browser) | الصفحة المفتوحة | no source found | [Firefox](https://github.com/mozilla-l10n/firefox-l10n/tree/main/ar) says «لسان», and the [WordPress glossary](https://translate.wordpress.org/locale/ar/default/glossary/) says «علامة تبويب». The mod says what the reader sees. |
| timeout | المهلة | no source found |  |
| transcript | نص المحادثة | no source found |  |
| trigger (of a scheduled task) | سبب بدء المهمة | no source found | [Firefox](https://github.com/mozilla-l10n/firefox-l10n/tree/main/ar) has the verb, «ابدأ التحديث» for "Trigger Update". [Arabic Wikipedia, «المحرك في قواعد البيانات»](https://ar.wikipedia.org/wiki/المحرك_في_قواعد_البيانات) is the trigger of a database. |
| turn | الدور | no source found | One prompt and the work that follows it. **Needs the owner's choice.** |
| unread (a session) | غير مقروءة | [Forgejo](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/options/locale_next/locale_ar.json): «علّم كغير مقروء» |  |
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
- The descriptions of two commands follow the glossary: `/fork` is «نسخة المحادثة», and `/branch` is «فرع من المحادثة».
