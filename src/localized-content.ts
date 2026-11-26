import { modules, moduleForLesson, lessons, questions, questionsFor } from './data'
import type { CourseModule, Question } from './data'
import type { Language } from './locale'
import module1 from './data/en/module-1.json' with { type: 'json' }
import module2 from './data/en/module-2.json' with { type: 'json' }
import module3 from './data/en/module-3.json' with { type: 'json' }
import module4 from './data/en/module-4.json' with { type: 'json' }
import module5 from './data/en/module-5.json' with { type: 'json' }
import module6 from './data/en/module-6.json' with { type: 'json' }

interface LessonText {
  title: string
  summary: string
  detail: string
  diagram: string[]
  exampleLines: string[]
  deepExampleLines: string[]
}

interface ModuleText {
  module: { title: string; description: string }
  lessons: Record<string, LessonText>
  questions: Record<string, {
    prompt: string
    explanation: string
    options: Record<string, string>
    feedback: Record<string, string>
  }>
}

export const englishResources: Readonly<Record<number, ModuleText>> = {
  1: module1, 2: module2, 3: module3, 4: module4, 5: module5, 6: module6,
}

const chinese = { modules, lessons, moduleForLesson, questionsFor }
let english: typeof chinese | undefined

export function contentFor(language: Language) {
  if (language === 'zh-CN') return chinese
  if (english) return english
  const text = (id: number) => englishResources[id]

  const moduleList: CourseModule[] = modules.map(module => ({
    ...module,
    ...text(module.id).module,
    lessons: module.lessons.map(lesson => {
      const { title, summary, detail, diagram, exampleLines, deepExampleLines } = text(module.id).lessons[lesson.id]
      return {
        ...lesson, title, summary, detail, diagram,
        example: { ...lesson.example, lines: exampleLines },
        deepExample: { ...lesson.deepExample, lines: deepExampleLines },
      }
    }),
  }))
  const bank = new Map<string, Question>(questions.map(question => {
    const { prompt, explanation, options, feedback } = text(question.moduleId).questions[question.id]
    return [question.id, {
      ...question, prompt, explanation, feedback,
      options: question.options.map(option => ({ ...option, text: options[option.id] })),
    }]
  }))
  english = {
    modules: moduleList,
    lessons: moduleList.flatMap(module => module.lessons),
    moduleForLesson: id => moduleList.find(module => module.id === moduleForLesson(id)?.id),
    questionsFor: (id, mode) => questionsFor(id, mode).map(question => bank.get(question.id)!),
  }
  return english
}
