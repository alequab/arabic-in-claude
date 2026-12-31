/** `/arabic-steps`: whether Claude writes the short labels beside its work in Arabic. */
export const askingWords = {
  command: 'arabic-steps',
  description: 'وصف عربي لكل خطوة يعملها Claude',
  on: 'يكتب Claude من الآن وصف خطواته بالعربية، في هذه المحادثة وفي المحادثات الجديدة على هذا الجهاز. ويشمل ذلك قائمة المهام وعناوين الجلسات، ويظهر في claude.ai أيضًا.',
  off: 'توقفت كتابة وصف الخطوات بالعربية.',
  again: 'للتشغيل أو الإيقاف:',
  title: 'وصف خطوات Claude',
  about: 'يكتب Claude وصفًا قصيرًا لبعض خطواته. وبهذا الأمر يكتبه بالعربية، فيظهر بها حيث يُعرض هذا الوصف، ومنه موقع claude.ai',
} as const

/**
 * What Claude reads while it is on. In English, because it is for the model. Some tools of connectors have a `description`
 * that is the content itself, such as the text of an issue, so only labels are named here.
 */
export const instruction = [
  'The user reads this interface in Arabic. Write in Arabic the short labels that the interface shows beside your work: the',
  '`description` that only labels a tool call for the user, such as that of a shell command or an agent, to-do items, and chapter',
  'or session titles. Use a short Arabic noun phrase, as in «قراءة ملف الإعدادات». Keep names, paths and commands in Latin letters.',
  'This does not change the language of your replies, code, files, commit messages, pull requests, issues, prompts to agents, or',
  'anything that a tool sends or saves as content.',
].join(' ')

/** What Claude reads in a conversation where it is turned off again. */
export const noInstruction =
  'The user turned Arabic step descriptions off. Ignore the earlier instruction about them, and write these labels as you would without it.'

/** `/arabic-brief`: whether Claude writes its Arabic replies in fewer words. */
export const briefWords = {
  command: 'arabic-brief',
  description: 'إيجاز الردود العربية لتقليل رموزها',
  on: 'يوجز Claude من الآن ردوده العربية، في هذه المحادثة وفي المحادثات الجديدة على هذا الجهاز. والمطلوب منه أن يقلل الكلمات لا المعلومات.',
  off: 'توقف إيجاز الردود العربية.',
  again: 'للتشغيل أو الإيقاف:',
  title: 'إيجاز الردود العربية',
  about: 'يأخذ الرد العربي رموزًا أكثر من الإنجليزي. وبهذا الأمر تطلب من Claude أن يقول المعلومات نفسها بكلمات أقل',
} as const

/** What Claude reads while it is on. Its length counts too, because every conversation begins with it. */
export const briefInstruction = [
  'When you reply in Arabic, say what you would otherwise say, no more and no less, in fewer words: each point once, in the',
  'shortest sentence that is still clear and complete, as a good Arab writer would put it and not as a translation. Save on',
  'words, never on points. Give every pronoun an obvious noun and every verb its object. Use the Arabic word for a term or a',
  'unit, and Latin letters for product names and commands. Keep every fact, number, condition, warning and degree of',
  'certainty. Leave out closing offers and summaries.',
].join(' ')

/** What Claude reads in a conversation where it is turned off again. */
export const noBriefInstruction = 'The user turned brief Arabic replies off. Ignore the earlier instruction about them, and reply as you would without it.'
