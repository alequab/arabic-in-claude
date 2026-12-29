import type { Phrase, Plural } from './types'

const files: Plural = { zero: 'لا ملفات', one: 'ملف واحد', two: 'ملفان', few: '{n} ملفات', many: '{n} ملفًا', other: '{n} ملف' }
const moreFiles: Plural = { zero: 'لا ملفات أخرى', one: 'ملف آخر', two: 'ملفان آخران', few: '{n} ملفات أخرى', many: '{n} ملفًا آخر', other: '{n} ملف آخر' }
const changedFiles: Plural = { zero: 'لم يتغير أي ملف', one: 'تغيّر ملف واحد', two: 'تغيّر ملفان', few: 'تغيّرت {n} ملفات', many: 'تغيّر {n} ملفًا', other: 'تغيّر {n} ملف' }
const earlierFiles: Plural = { zero: 'لا ملفات عُدّلت', one: 'ملف واحد عُدّل', two: 'ملفان عُدّلا', few: '{n} ملفات عُدّلت', many: '{n} ملفًا عُدّل', other: '{n} ملف عُدّل' }
const deniedFiles: Plural = { zero: 'لا ملفات ممنوعة القراءة', one: 'ملف واحد ممنوع القراءة', two: 'ملفان ممنوعا القراءة', few: '{n} ملفات ممنوعة القراءة', many: '{n} ملفًا ممنوع القراءة', other: '{n} ملف ممنوع القراءة' }
const unshownFiles: Plural = { zero: 'لا ملفات غير معروضة', one: 'ملف واحد غير معروض', two: 'ملفان غير معروضين', few: '{n} ملفات غير معروضة', many: '{n} ملفًا غير معروض', other: '{n} ملف غير معروض' }
const missingSamples: Plural = { zero: 'لا قيم ناقصة', one: 'قيمة ناقصة واحدة', two: 'قيمتان ناقصتان', few: '{n} قيم ناقصة', many: '{n} قيمة ناقصة', other: '{n} قيمة ناقصة' }

/** The pane that `/diff` opens. */
const diff: readonly Phrase[] = [
  // Title and heading
  { en: 'Diff', ar: 'الفروق' },
  { en: 'Uncommitted changes', ar: 'تغييرات لم تودَع' },
  { en: 'Branch changes', ar: 'تغييرات الفرع' },
  { en: 'Staged and new files', ar: 'الملفات المؤهلة والجديدة' },
  { en: '(git diff HEAD)', ar: 'مقارنةً بآخر إيداع: git diff HEAD' },
  { en: '(vs {base})', ar: 'مقارنةً بالأساس {base}' },
  { en: '(no commits yet)', ar: 'لا إيداعات بعد' },
  { en: 'Turn {n}', ar: 'الدور {n}' },
  { en: 'Turn {n} "{text}"', ar: 'الدور {n}: "{text}"' },
  { en: '{n} file', ar: '{n}', plural: { n: files } },
  { en: '{n} files', ar: '{n}', plural: { n: files } },
  { en: 'changed', ar: 'بتغييرات' },
  { en: '{n} file changed', ar: '{n}', plural: { n: changedFiles } },
  { en: '{n} files changed', ar: '{n}', plural: { n: changedFiles } },

  // What the changes are compared with
  { en: 'this session', ar: 'هذه الجلسة' },
  { en: 'this session…', ar: 'هذه الجلسة…' },
  { en: 'uncommitted (vs {base})', ar: 'ما لم يودَع، مقارنةً بالأساس {base}' },
  { en: 'uncommitted (vs {base})…', ar: 'ما لم يودَع، مقارنةً بالأساس {base}…' },
  { en: 'branch vs {base}', ar: 'الفرع، مقارنةً بالأساس {base}' },
  { en: 'vs {base} (no base branch)', ar: 'مقارنةً بالأساس {base}، ولا فرع أساس' },
  { en: 'branch diff', ar: 'فروق الفرع' },
  { en: 'branch diff…', ar: 'فروق الفرع…' },
  { en: 'no commits yet — showing staged and new files', ar: 'لا إيداعات بعد، والمعروض هو الملفات المؤهلة والجديدة' },

  // Choices and buttons
  { en: 'source', ar: 'المصدر' },
  { en: 'repository', ar: 'المستودع' },
  { en: 'Current', ar: 'الحالي' },
  { en: '▾ Current', ar: '▾ الحالي' },
  { en: '{n} of {n2}', ar: '{n} من {n2}' },
  { en: 'T{n} (pick for newer)', ar: 'الدور {n}، ومنه إلى الأحدث' },
  { en: 'T{n} (pick for older)', ar: 'الدور {n}، ومنه إلى الأقدم' },
  { en: 'T{n}', ar: 'الدور {n}' },
  { en: 'ask', ar: 'سؤال عنه' },
  { en: 'asked ✓', ar: 'أُضيف ✓' },
  { en: '/diff to close', ar: 'للإغلاق: /diff' },
  { en: '←/→ to switch', ar: 'للتبديل: ←/→' },
  { en: '↑/↓ to scroll', ar: 'للتمرير: ↑/↓' },
  { en: '↑/↓ to select', ar: 'للاختيار: ↑/↓' },
  { en: 'esc to go back', ar: 'للرجوع: esc' },
  { en: 'esc to close', ar: 'للإغلاق: esc' },
  { en: 'enter to view', ar: 'للعرض: enter' },

  // The list of files
  { en: 'untracked', ar: 'غير متعقَّب' },
  { en: 'truncated', ar: 'مقتطع' },
  { en: '(untracked)', ar: 'غير متعقَّب' },
  { en: '(truncated)', ar: 'مقتطع' },
  { en: '(untracked, truncated)', ar: 'غير متعقَّب، ومقتطع' },
  { en: 'Binary file', ar: 'ملف ثنائي' },
  { en: '↑ {n} more file', ar: '↑ {n}', plural: { n: moreFiles } },
  { en: '↑ {n} more files', ar: '↑ {n}', plural: { n: moreFiles } },
  { en: '↓ {n} more file', ar: '↓ {n}', plural: { n: moreFiles } },
  { en: '↓ {n} more files', ar: '↓ {n}', plural: { n: moreFiles } },
  { en: '↑ {n} more above', ar: '↑ {n} في الأعلى', plural: { n: moreFiles } },
  { en: '↓ {n} more below (opt+↓ to scroll)', ar: '↓ {n} في الأسفل، وللتمرير: opt+↓', plural: { n: moreFiles } },
  { en: '{n} read-denied', ar: '{n}', plural: { n: deniedFiles } },
  { en: '… {n} read-denied', ar: '… {n}', plural: { n: deniedFiles } },
  { en: '{n} not shown', ar: '{n}', plural: { n: unshownFiles } },
  { en: '… {n} not shown', ar: '… {n}', plural: { n: unshownFiles } },
  { en: '{n} test/generated (show)', ar: 'ملفات الاختبار والملفات المولَّدة: {n} · للعرض' },
  { en: '{n} tests/generated (show)', ar: 'ملفات الاختبار والملفات المولَّدة: {n} · للعرض' },
  { en: '{n} test/generated (hide)', ar: 'ملفات الاختبار والملفات المولَّدة: {n} · للإخفاء' },
  { en: '{n} tests/generated (hide)', ar: 'ملفات الاختبار والملفات المولَّدة: {n} · للإخفاء' },
  { en: '+{n} file edited before this session (show)', ar: '{n} أيضًا قبل هذه الجلسة · للعرض', plural: { n: earlierFiles } },
  { en: '+{n} files edited before this session (show)', ar: '{n} أيضًا قبل هذه الجلسة · للعرض', plural: { n: earlierFiles } },
  { en: '+{n} file edited before this session (hide)', ar: '{n} أيضًا قبل هذه الجلسة · للإخفاء', plural: { n: earlierFiles } },
  { en: '+{n} files edited before this session (hide)', ar: '{n} أيضًا قبل هذه الجلسة · للإخفاء', plural: { n: earlierFiles } },
  { en: 'diffs hidden above {n} files', ar: 'تُخفى الفروق إن زاد عدد الملفات على {n}' },

  // Nothing to show
  { en: 'Loading diff…', ar: 'تحميل الفروق…' },
  { en: 'No changes yet', ar: 'لا تغييرات بعد' },
  { en: 'No changes this session', ar: 'لا تغييرات في هذه الجلسة' },
  { en: 'No uncommitted changes', ar: 'لا تغييرات لم تودَع' },
  { en: 'No tracked changes', ar: 'لا تغييرات في الملفات المتعقَّبة' },
  { en: 'No changes vs {base}', ar: 'لا تغييرات مقارنةً بالأساس {base}' },
  { en: 'No base branch to compare against — showing changes vs {base}', ar: 'لا فرع أساس للمقارنة، والمعروض هو التغييرات مقارنةً بالأساس {base}' },
  { en: 'No commits yet', ar: 'لا إيداعات بعد' },
  { en: "Nothing to diff against until the repo's first commit", ar: 'لا شيء للمقارنة به قبل أول إيداع في المستودع' },
  { en: 'No file changes in this turn', ar: 'لم تتغير ملفات في هذا الدور' },
  { en: 'No diff content', ar: 'لا فروق في المحتوى' },
  { en: 'Pick another repository', ar: 'يمكن اختيار مستودع آخر' },
  { en: 'Only hidden files changed', ar: 'لم تتغير إلا ملفات مخفية' },
  { en: 'Only read-denied files changed', ar: 'لم تتغير إلا ملفات ممنوعة القراءة' },
  { en: 'Only tests and generated files changed', ar: 'لم تتغير إلا ملفات الاختبار والملفات المولَّدة' },
  { en: 'Read-denied files are hidden in this panel', ar: 'الملفات الممنوعة القراءة مخفية في هذه اللوحة' },
  { en: 'Read-denied, test, and generated files are hidden in this panel', ar: 'الملفات الممنوعة القراءة وملفات الاختبار والملفات المولَّدة مخفية في هذه اللوحة' },
  { en: 'Tests and generated files are hidden · click "show" above to view them', ar: 'ملفات الاختبار والملفات المولَّدة مخفية · لعرضها: زر العرض في الأعلى' },

  // Too large, or of another kind
  { en: 'Too many files to display details', ar: 'الملفات أكثر من أن تُعرض تفاصيلها' },
  { en: 'Too many changed files to show diff', ar: 'الملفات المتغيرة أكثر من أن تُعرض فروقها' },
  { en: 'Per-file diff is skipped above 500 files', ar: 'لا تُعرض فروق كل ملف إن زاد العدد على 500 ملف' },
  { en: 'Large file - diff exceeds 1 MB limit', ar: 'ملف كبير: الفروق تتجاوز حد 1 MB' },
  { en: '… diff truncated (exceeded 400 line limit)', ar: '… اقتُطعت الفروق لأنها تجاوزت حد 400 سطر' },
  { en: 'Binary file - cannot display diff', ar: 'ملف ثنائي: لا يمكن عرض فروقه' },
  { en: 'New file not yet staged.', ar: 'ملف جديد لم يؤهَّل بعد.' },
  { en: 'New file not yet tracked.', ar: 'ملف جديد غير متعقَّب بعد.' },
  { en: 'Run `git add :/{path}` to see line counts.', ar: 'لعرض عدد السطور: `git add :/{path}`' },
  { en: 'Stage it with git add to see line counts.', ar: 'لعرض عدد السطور يلزم تأهيله بالأمر git add.' },

  // What went wrong
  { en: 'Diff unavailable', ar: 'الفروق غير متاحة' },
  { en: 'Diff unavailable ({reason})', ar: 'الفروق غير متاحة: {reason}' },
  { en: "Couldn't read the {command} ({reason}) — it will retry on the next change", ar: 'تعذّرت قراءة {command}: {reason}. تُعاد المحاولة عند التغيير التالي' },
  { en: "Couldn't read the {command} — it will retry on the next change", ar: 'تعذّرت قراءة {command}. تُعاد المحاولة عند التغيير التالي' },
  { en: "Read permissions couldn't be checked", ar: 'تعذّر التحقق من أذونات القراءة' },
  { en: 'Untracked files unavailable ({tool} could not list them); not counted', ar: 'الملفات غير المتعقَّبة غير متاحة لأن {tool} لم يستطع سردها، فلم تُحسب' },
  { en: "The diff panel couldn't read git state — git didn't answer; run /diff again", ar: 'لم تستطع لوحة الفروق قراءة حال Git لأنه لم يُجب. تلزم إعادة المحاولة: /diff' },
  { en: "The diff panel shows git changes — the current directory isn't in a git repository", ar: 'تعرض لوحة الفروق تغييرات Git، والمجلد الحالي ليس في مستودع Git' },
  { en: 'Resize your terminal to at least 110 columns to show the diff panel', ar: 'لعرض لوحة الفروق يلزم توسيع الطرفية إلى 110 أعمدة على الأقل' },
  { en: 'Nothing here can draw the diff panel yet; it opens as soon as something can', ar: 'لا يمكن رسم لوحة الفروق هنا بعد، وستُفتح حين يصير ذلك ممكنًا' },
  { en: 'could not register /diff: {reason}; the diff panel is unavailable this session', ar: 'تعذّر تسجيل الأمر /diff: {reason}. لوحة الفروق غير متاحة في هذه الجلسة' },

  // After an action
  { en: 'Diff panel shown', ar: 'ظهرت لوحة الفروق' },
  { en: 'Diff panel hidden', ar: 'أُخفيت لوحة الفروق' },
  { en: 'Diff dialog dismissed', ar: 'أُغلقت نافذة حوار الفروق' },
  { en: '{file} rides your next prompt (press asked ✓ to drop it)', ar: 'ستُرفق فروق {file} بطلبك التالي، ولإلغاء ذلك: زر "أُضيف ✓"' },
  { en: '{file} is read-denied; its diff was not attached', ar: 'الملف {file} ممنوع القراءة، فلم تُرفق فروقه' },
  { en: "{file}'s diff can't be attached from here", ar: 'لا يمكن إرفاق فروق {file} من هنا' },
  { en: '{file} is read-denied; its diff was not attached; {file2} still rides your next prompt', ar: 'الملف {file} ممنوع القراءة، فلم تُرفق فروقه. وما زالت فروق {file2} مرفقة بطلبك التالي' },
  { en: "{file}'s diff can't be attached from here; {file2} still rides your next prompt", ar: 'لا يمكن إرفاق فروق {file} من هنا. وما زالت فروق {file2} مرفقة بطلبك التالي' },
  { en: "{file}'s diff did not fit in the prompt and was dropped", ar: 'لم تتسع لفروق {file} مساحة الطلب، فلم تُرفق' },
]

/** The charts drawn in the transcript. Their long notes are wrapped before they are drawn. */
const easel: readonly Phrase[] = [
  { en: 'total', ar: 'المجموع' },
  { en: 'total max {value} at {time}', ar: 'أعلى مجموع {value} عند {time}' },
  { en: 'each from {start} to {end}', ar: 'كل منها من {start} إلى {end}' },
  { en: '{n} others', ar: '{n}', plural: { n: { zero: 'لا سلاسل أخرى', one: 'سلسلة أخرى', two: 'سلسلتان أخريان', few: '{n} سلاسل أخرى', many: '{n} سلسلة أخرى', other: '{n} سلسلة أخرى' } } },
  { en: '{n} missing sample, left blank where the gap is wide enough to see', ar: '{n}، ومكانها فارغ حيث تتسع الفجوة لتُرى', plural: { n: missingSamples } },
  { en: '{n} missing samples, left blank where the gap is wide enough to see', ar: '{n}، ومكانها فارغ حيث تتسع الفجوة لتُرى', plural: { n: missingSamples } },
  { en: '{n} with no value, not drawn: {names}', ar: 'بلا قيمة فلم تُرسم، وعددها {n}: {names}' },
  { en: 'the last point may still be filling: its period had not ended at the call', ar: 'قد تكون النقطة الأخيرة ناقصة: لم تكن مدتها قد انتهت عند الطلب' },
  { en: 'the thinnest parts of a column are too thin to show here', ar: 'أدق أجزاء العمود أرفع من أن تظهر هنا' },
  { en: '{n} columns do not fit, so they are drawn as a line', ar: 'لا تتسع المساحة للأعمدة، وعددها {n}، فرُسمت خطًا' },
  { en: '{n} columns do not fit, so they are drawn as lines, one for each series', ar: 'لا تتسع المساحة للأعمدة، وعددها {n}، فرُسمت خطوطًا، لكل سلسلة خط' },
  { en: '{name} equals the sum of the other {kind}: if it is their total, leave it out', ar: 'قيمة {name} تساوي مجموع بقية {kind}: إن كانت هي المجموع فالأفضل حذفها' },
  { en: 'drawn as bars, not as {form}: {column} holds names, not times', ar: 'رُسم أشرطة لا {form}: في العمود {column} أسماء لا أوقات' },
  { en: 'mark at {time} not drawn: outside the times drawn', ar: 'لم تُرسم العلامة عند {time}: هي خارج الأوقات المرسومة' },
  { en: 'mark {label} at {time} not drawn: outside the times drawn', ar: 'لم تُرسم العلامة {label} عند {time}: هي خارج الأوقات المرسومة' },
]

/** What the mods built into Claude Code draw, by the name of the mod. `agents-md` draws nothing: its words are its row in `/config`. */
export const panes: Record<string, readonly Phrase[]> = { diff, 'agents-md': [], easel }

/** Short hints by the prompt, by their id. The keys are the ones that Claude Code sets by default. */
export const offers: Record<string, string> = {
  'external-editor-hint': 'للتعديل في محرر النصوص: ctrl+g',
  'kill-paste-hint': 'للصق النص المحذوف: ctrl+y',
  'stash-hint': 'لتخبئة النص المكتوب: ctrl+s',
}
