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
