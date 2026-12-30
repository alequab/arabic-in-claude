<div dir="rtl">

# المساهمة

شكرًا لاهتمامك. أكثر ما تحتاجه هذه الإضافة هو نصوص عربية أصح، ونصوص جديدة بعد كل تحديث لبرنامج Claude Code.

- **هل وجدت كلمة أو جملة أصح؟** افتح مشكلة بالنموذج «نص»، واذكر النص كما ظهر، والنص الذي تقترحه، والسبب.
- **هل ظهر نص مقلوب أو مقطوع؟** افتح مشكلة بالنموذج «عرض خاطئ»، واذكر الطرفية أو التطبيق ورقم الإصدار، وأرفق لقطة شاشة إن استطعت.
- **هل بقي نص بالإنجليزية؟** انظر أولًا [ما تستطيع الإضافات تغييره](docs/coverage.md)، فبعض النصوص لا تصل إليه أي إضافة. فإن كان مما يمكن تغييره، فافتح مشكلة بالنموذج «نص».
- **لفحص نص** اكتب &lrm;`/arabic-debug`&lrm; ثم النص كما يظهر. ومن غير نص تُفتح لوحة فيها آخر ما وصل إلى الإضافة، وزر ينسخ تقريرًا للمشكلة.

### قواعد النصوص

النصوص كلها في المجلد &lrm;`mod/hooks/strings/`&lrm;، والملف &lrm;`types.ts`&lrm; فيه يشرح صيغتها.

- المعنى أولًا: لا يزيد النص العربي على الإنجليزي ولا ينقص منه، ويحفظ كل شرط وتحذير ورقم.
- كلمة عربية واحدة لكل مصطلح، من [مسرد المصطلحات](https://github.com/alequab/arabic-on-github/blob/main/docs/glossary.md) أو [مسرد العتاد والذكاء الاصطناعي](https://github.com/alequab/arabic-on-github/blob/main/docs/glossary-hardware.md). فإن لم تكن فيهما، فاكتبها في &lrm;`docs/words.md`&lrm; مع مصدرها.
- المصدر للأفعال (الإلغاء، لا «ألغِ»)، والعربية الفصحى، وعلامات الترقيم العربية، والأرقام المغربية (123).
- لا أقواس ولا علامات «» ولا حروف خفية داخل النص العربي، لأن الطرفية تعرضها مقلوبة أو بشكل «�».
- لا تأتي كلمة لاتينية في وصف الأمر إلا في آخره.
- لكل عدد صيغه الست: الصفر، والواحد، والاثنان، ومن 3 إلى 10، ومن 11 إلى 99، والمئة وما بعدها.
- طلبات الإذن: تشرح الإضافة فوقها بحياد، ولا تغيّر نصها ولا خياراتها أبدًا.
- النص الإنجليزي يؤخذ مما يعرضه البرنامج أو من توثيقه المنشور، ولا يُستخرج من داخل ملف البرنامج.

### قبل الإرسال

</div>

```bash
node code/check.mjs
```

<div dir="rtl">

يفحص هذا الأمر الأنواع والاختبارات وملفات التعريف، ولا يحتاج إلى حساب ولا إلى نموذج. وفي [&lrm;`code/README.md`&lrm;](code/README.md) طريقة تشغيل البرنامج نفسه بالإضافة ورؤية الشاشة. ثم اطلب من غيرك، إنسانًا كان أو أداة، أن يقارن النص العربي بالإنجليزي.

بمساهمتك توافق على أن يكون عملك بترخيص [MIT](LICENSE)، وعلى [قواعد السلوك](CODE_OF_CONDUCT.md).

</div>

---

# Contributing

Thank you for your interest. What this mod needs most is better Arabic, and Arabic for the new texts of each Claude
Code update.

- **Found a better word or sentence?** Open an issue with the "Text" form: the text as it shows, the text you suggest,
  and why.
- **Does a text show reversed or cut?** Open an issue with the "Wrong display" form: the terminal or app, the version,
  and a screenshot if you can.
- **Is a text still in English?** First see [what a mod can change](docs/coverage.md), because no mod can reach some
  texts. If this one can be changed, open an issue with the "Text" form.
- **To check a text**, type `/arabic-debug` and then the text as it shows. Without a text it opens a panel with the latest
  texts that reached the mod, and a button that copies a report for the issue.

### Rules for the texts

All texts are in the folder `mod/hooks/strings/`, and its file `types.ts` explains their format.

- Meaning first: the Arabic says no more and no less than the English, and keeps every condition, warning and number.
- One Arabic word for each term, from the
  [glossary](https://github.com/alequab/arabic-on-github/blob/main/docs/glossary.md#glossary) or the
  [hardware and AI glossary](https://github.com/alequab/arabic-on-github/blob/main/docs/glossary-hardware.md#hardware-and-ai-glossary).
  If neither has it, write it in `docs/words.md` with its source.
- Verbal nouns for actions (الإلغاء, not «ألغِ»), Modern Standard Arabic, Arabic punctuation, and Western digits (123).
- No brackets, no «» and no invisible characters inside the Arabic text, because the terminal shows them reversed or as
  "�".
- A command description has a Latin word only at its end.
- Every number has its six forms: zero, one, two, 3 to 10, 11 to 99, and a hundred and above.
- Permission prompts: the mod explains above them, neutrally, and never changes their words or choices.
- The English text comes from what the program shows or from its published documentation. It is never taken from inside
  the program file.

### Before you send

```bash
node code/check.mjs
```

This command checks the types, the tests and the manifests. It needs no account and no model.
[`code/README.md`](code/README.md) shows how to run the real program with the mod and see the screen. Then have someone
or a tool other than you compare the Arabic with the English.

By contributing you agree that your work is licensed under the [MIT License](LICENSE), and you agree to the
[code of conduct](CODE_OF_CONDUCT.md).
