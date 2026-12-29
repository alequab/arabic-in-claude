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
  /** When the prompt box can't be filled. The command stands after it. */
  type: 'يمكن كتابة هذا الأمر في مربع الكتابة:',
} as const
