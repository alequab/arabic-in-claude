/** The Arabic page that `/help` prints. The hook adds each command's description, and drops the commands that this session does not have. */
export const help: {
  title: string
  intro: readonly string[]
  /** For the apps, which have no `/help`: the command that prints this page there, and what it says in other words. */
  app: { command: string; description: string; intro: readonly string[]; footer: readonly string[] }
  groups: readonly { title: string; commands: readonly string[] }[]
  tipsTitle: string
  tips: readonly { key: string; what: string }[]
  rest: string
  keysTitle: string
  keys: readonly { key: string; what: string }[]
  footer: readonly string[]
} = {
  title: 'المساعدة في Claude Code',
  intro: [
    'يقرأ Claude ملفات مشروعك ويعدّلها ويشغّل الأوامر من هذه الطرفية، بحسب وضع الأذونات المختار.',
    'تكفي كتابة المطلوب بالكلام المعتاد، بالعربية أو بغيرها، ثم Enter.',
  ],
  app: {
    command: 'arabic-help',
    description: 'المساعدة بالعربية: معاني الأزرار، وكل الأوامر، ولغة الردود',
    intro: [
      'يقرأ Claude ملفات مشروعك ويعدّلها ويشغّل الأوامر، بحسب وضع الأذونات المختار.',
      'تكفي كتابة المطلوب بالكلام المعتاد، بالعربية أو بغيرها، ثم Enter.',
    ],
    footer: ['التوثيق بالإنجليزية: https://code.claude.com/docs'],
  },
  groups: [
    { title: 'المحادثة', commands: ['clear', 'compact', 'context', 'resume', 'rewind', 'branch', 'btw', 'rename', 'recap', 'copy', 'export', 'exit'] },
    { title: 'المشروع', commands: ['init', 'memory', 'add-dir', 'cd', 'diff', 'plan', 'goal', 'run', 'verify'] },
    { title: 'الإعدادات', commands: ['config', 'arabic-steps', 'arabic-brief', 'model', 'effort', 'fast', 'theme', 'color', 'output-style', 'statusline', 'keybindings', 'terminal-setup', 'tui', 'focus', 'scroll-speed', 'voice', 'autocompact', 'update-config'] },
    { title: 'الأذونات والأمان', commands: ['permissions', 'sandbox', 'auto-mode-setup', 'fewer-permission-prompts', 'privacy-settings', 'security-review'] },
    { title: 'الوكلاء والعمل في الخلفية', commands: ['tasks', 'background', 'fork', 'subtask', 'batch', 'loop', 'schedule', 'workflows', 'list-agents', 'stop', 'deep-research'] },
    { title: 'الشيفرة وGitHub', commands: ['code-review', 'simplify', 'ship', 'steward', 'autofix-pr', 'install-github-app', 'web-setup'] },
    { title: 'المهارات والإضافات والأدوات', commands: ['skills', 'plugin', 'mcp', 'hooks', 'ide', 'chrome', 'reload-plugins', 'reload-skills', 'claude-api', 'dataviz', 'plugin-authoring', 'workflow-authoring', 'run-skill-generator'] },
    { title: 'العمل من أجهزة أخرى', commands: ['desktop', 'mobile', 'remote-control', 'teleport', 'remote-env'] },
    { title: 'الحساب والاستعمال', commands: ['usage', 'usage-credits', 'upgrade', 'login', 'logout', 'insights', 'passes'] },
    { title: 'المساعدة وحل المشكلات', commands: ['help', 'arabic-debug', 'doctor', 'status', 'debug', 'bug', 'feedback', 'release-notes', 'powerup', 'team-onboarding', 'radio', 'stickers'] },
  ],
  tips: [
    { key: '/config language=arabic', what: 'أن يرد Claude بالعربية دائمًا، في كل المشاريع' },
    { key: '/config language=english', what: 'أن يرد Claude بالإنجليزية' },
    { key: '/arabic-steps', what: 'أن يصف Claude خطوات عمله بالعربية، أو أن يتوقف عن ذلك' },
    { key: '/arabic-brief', what: 'أن يوجز Claude ردوده العربية، أو أن يتوقف عن ذلك' },
  ],
  tipsTitle: 'لغة الردود',
  rest: 'أوامر أخرى، ومنها أوامرك ومهاراتك',
  keysTitle: 'المفاتيح ورموز أول السطر',
  keys: [
    { key: '/', what: 'في أول السطر: عرض الأوامر والمهارات' },
    { key: '@', what: 'الإشارة إلى ملف من المشروع باسمه' },
    { key: '!', what: 'في أول السطر: تشغيل أمر في الطرفية مباشرة، وتُضاف مخرجاته إلى المحادثة' },
    { key: '?', what: 'والمربع فارغ: عرض اختصارات لوحة المفاتيح' },
    { key: 'Shift+Tab', what: 'التبديل بين أوضاع الأذونات' },
    { key: 'Esc', what: 'إيقاف Claude في أثناء العمل، أو إغلاق نافذة الحوار' },
    { key: 'Esc Esc', what: 'مسح ما كُتب، أو فتح قائمة الرجوع إلى نقطة سابقة إن كان المربع فارغًا' },
    { key: 'Ctrl+C', what: 'إيقاف العمل الجاري أو مسح ما كُتب، ثم الخروج بضغطة ثانية' },
    { key: 'Ctrl+O', what: 'عرض تفاصيل المحادثة والأدوات، أو إخفاؤها' },
    { key: 'Ctrl+B', what: 'نقل الأمر أو الوكيل الذي يعمل إلى الخلفية، وفي tmux بضغطتين' },
    { key: 'Ctrl+T', what: 'عرض قائمة مهام Claude أو إخفاؤها' },
    { key: 'Ctrl+R', what: 'البحث في ما كُتب سابقًا' },
    { key: 'Ctrl+G', what: 'كتابة الطلب في محرر النصوص' },
    { key: '\\ Enter', what: 'سطر جديد، في كل طرفية' },
    { key: 'Shift+Enter', what: 'سطر جديد، في الطرفيات التي تدعمه، وللإعداد: /terminal-setup' },
    { key: 'Alt+V', what: 'لصق صورة من الحافظة على Windows' },
    { key: 'Ctrl+V', what: 'لصق صورة من الحافظة على Mac وLinux، وفي iTerm2 يصلح Cmd+V أيضًا' },
  ],
  footer: [
    'لعرض المساعدة الأصلية بالإنجليزية: /help en',
    'التوثيق بالإنجليزية: https://code.claude.com/docs',
  ],
}
