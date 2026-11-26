const zhCN = {
  title: 'C Skeleton',
  home: '课程首页',
  desktop: '返回桌面',
  github: 'GitHub',
  catalog: '课程目录',
  allModules: '全部模块',
  overallProgress: '总体学习进度',
  moduleProgress: '本模块进度',
  completed: '已完成',
  start: '开始学习',
  resume: '继续上次学习',
  quick: '速成模式',
  deep: '深入模式',
  dark: '深色主题',
  light: '浅色主题',
  copy: '复制代码',
  copied: '已复制',
  copyError: '复制失败，请手动选择代码',
  submit: '提交答案',
  retry: '重新答题',
  correct: '回答正确',
  incorrect: '回答错误',
  answer: '正确答案　',
  language: '语言',
  skip: '跳到主要内容',
  module: 'MODULE',
  hero: 'C 语言交互式学习',
  description: '通过解释、C 代码和即时反馈，建立 C 语言的知识骨架。',
  tagline: '用简短解释、C 代码和即时反馈，建立你的 C 语言知识骨架。',
  subject: 'C 语言学习',
  storageError: '本次学习记录仅保留在当前页面。',
  snippet: 'C 代码片段 · 不能独立编译',
  example: '代码示例',
  deepExample: '深入示例',
  exampleInput: '示例输入',
  expectedOutput: '预期输出',
  wrongOptions: '查看错误选项分析',
  concept: '核心概念',
  detail: '详细解释',
  diagram: '内存或执行流程示意',
  practice: '互动练习',
  practiceNote: '核心题全部答对即可完成本知识点，历史答题计入正确率。',
  lessonNavigation: '切换知识点',
  previous: '← 上一节',
  next: '下一节 →',
  returnHome: '返回课程首页 →',
  moduleLessons: (title: string) => title + '课程列表',
  stats: (answered: number, rate: string) => `已答 ${answered} 次 · 正确率 ${rate}`,
  types: { single: '单选题', boolean: '判断题', output: '输出预测', completion: '代码补全' },
  difficulty: { basic: '基础', intermediate: '中等', advanced: '进阶' },
}

const en: typeof zhCN = {
  title: 'C Skeleton',
  home: 'Course home',
  desktop: 'Back to desktop',
  github: 'GitHub',
  catalog: 'Course catalog',
  allModules: 'All modules',
  overallProgress: 'Overall progress',
  moduleProgress: 'Module progress',
  completed: 'Completed',
  start: 'Start learning',
  resume: 'Resume learning',
  quick: 'Quick mode',
  deep: 'In-depth mode',
  dark: 'Dark theme',
  light: 'Light theme',
  copy: 'Copy code',
  copied: 'Copied',
  copyError: 'Could not copy. Select and copy the code manually.',
  submit: 'Submit answer',
  retry: 'Try again',
  correct: 'Correct',
  incorrect: 'Incorrect',
  answer: 'Correct answer: ',
  language: 'Language',
  skip: 'Skip to main content',
  module: 'MODULE',
  hero: 'Interactive C lessons',
  description: 'Learn how C fits together through explanations, C examples, and immediate feedback.',
  tagline: 'Learn how C fits together with short explanations, code examples, and immediate feedback.',
  subject: 'Learn C',
  storageError: 'Your progress will only be kept until you leave or refresh this page.',
  snippet: 'C snippet · Requires surrounding code or build files',
  example: 'Code example',
  deepExample: 'In-depth example',
  exampleInput: 'Example input',
  expectedOutput: 'Expected output',
  wrongOptions: 'Why the other options are wrong',
  concept: 'Core concepts',
  detail: 'Detailed explanation',
  diagram: 'Memory or execution flow',
  practice: 'Practice',
  practiceNote: 'Answer both core questions correctly to complete the lesson. All submissions count toward your accuracy.',
  lessonNavigation: 'Lesson navigation',
  previous: '← Previous lesson',
  next: 'Next lesson →',
  returnHome: 'Back to course home →',
  moduleLessons: (title: string) => `${title} lessons`,
  stats: (answered: number, rate: string) => `Attempts: ${answered} · Accuracy: ${rate}`,
  types: { single: 'Multiple choice', boolean: 'True or false', output: 'Predict the output', completion: 'Complete the code' },
  difficulty: { basic: 'Basic', intermediate: 'Intermediate', advanced: 'Advanced' },
}

export const locales = { 'zh-CN': zhCN, en }
export type Language = keyof typeof locales
export const languageNames = { 'zh-CN': '简体中文', en: 'English' } satisfies Record<Language, string>

const languageKey = 'c-skeleton:language'

export function loadLanguage(): Language {
  try {
    return window.localStorage.getItem(languageKey) === 'en' ? 'en' : 'zh-CN'
  } catch {
    return 'zh-CN'
  }
}

export function saveLanguage(language: Language) {
  try {
    window.localStorage.setItem(languageKey, language)
  } catch {
    // The selection remains active for the current session.
  }
}
