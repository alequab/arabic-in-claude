/** The Arabic panel beside the chat in the apps. */
export const panel = {
  title: 'المساعدة بالعربية',
  opened: 'فُتحت لوحة المساعدة بالعربية بجانب المحادثة.',
  mode: 'وضع الأذونات الآن',
  sections: { commands: 'الأوامر', words: 'معاني الأزرار', language: 'لغة الردود' },
  about: {
    commands: 'الضغط على أمر يكتبه في مربع الكتابة، ولا يعمل قبل الإرسال.',
    words: 'أزرار البرنامج بالإنجليزية ولا يمكن تغييرها، وهذه معانيها.',
    language: 'يُكتب الأمر في مربع الكتابة، وبعد إرساله تتغير لغة الردود في كل المشاريع.',
  },
  languages: [
    { label: 'العربية', args: 'language=arabic' },
    { label: 'الإنجليزية', args: 'language=english' },
  ],
  /** Told once, as nothing on an app's screen names the command. It comes first, because the app starts at the left. */
  told: '/arabic-help للمساعدة بالعربية',
  /** A row of the menu that a right-click opens on selected text. */
  copy: 'نسخ النص دون علامات الاتجاه',
  notCopied: 'لم يُنسخ النص.',
  /** The page that is printed where no panel can open, as on claude.ai/code. */
  page: {
    about: 'أزرار الموقع والتطبيق بالإنجليزية ولا يمكن تغييرها، وهذه معانيها.',
    /** The word after the command that prints the commands in place of the buttons. */
    commands: 'commands',
    more: 'لعرض الأوامر:',
    /** In a cloud session, whose settings do not come from the person's computer. */
    cloud: 'ليرد Claude ويصف خطوات عمله بالعربية في الجلسات الجديدة التي تستعمل بيئة سحابية، يوضع هذا في Setup script عند تعديل البيئة:',
    script: "mkdir -p ~/.claude && echo 'Always reply in Arabic. Also write in Arabic the short description that labels each shell command or agent. Keep code, commit messages, pull requests and issues in their usual language.' >> ~/.claude/CLAUDE.md",
  },
  /** When the prompt box can't be filled. The command stands after it. */
  type: 'يمكن كتابة هذا الأمر في مربع الكتابة:',
} as const
