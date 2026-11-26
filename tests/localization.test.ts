import { expect, it } from 'vitest'
import { modules, questions, questionsFor, grade } from '../src/data'
import { contentFor, englishResources } from '../src/localized-content'
import { locales } from '../src/locale'

function expectEnglish(strings: string[]) {
  for (const value of strings) {
    expect(value.trim()).not.toBe('')
    expect(value).not.toMatch(/\p{Script=Han}/u)
  }
}

it('covers every module, lesson, diagram, example note, prompt, option, and feedback entry in English', () => {
  const english = contentFor('en')
  expect(Object.keys(englishResources)).toEqual(modules.map(module => String(module.id)))
  for (const module of modules) {
    const translated = englishResources[module.id]
    expectEnglish(Object.values(translated.module))
    expect(Object.keys(translated.lessons).sort()).toEqual(module.lessons.map(lesson => lesson.id).sort())
    expect(Object.keys(translated.questions).sort()).toEqual(questions.filter(question => question.moduleId === module.id).map(question => question.id).sort())
    for (const lesson of module.lessons) {
      const text = translated.lessons[lesson.id]
      expectEnglish([text.title, text.summary, text.detail, ...text.diagram, ...text.exampleLines, ...text.deepExampleLines])
      expect(text.diagram).toHaveLength(lesson.diagram.length)
      expect(text.exampleLines).toHaveLength(lesson.example.lines.length)
      expect(text.deepExampleLines).toHaveLength(lesson.deepExample.lines.length)
      const localized = english.lessons.find(item => item.id === lesson.id)!
      expect(localized.example).toEqual({ ...lesson.example, lines: text.exampleLines })
      expect(localized.deepExample).toEqual({ ...lesson.deepExample, lines: text.deepExampleLines })
      for (const mode of ['quick', 'deep'] as const) {
        expect(english.questionsFor(lesson.id, mode).map(item => item.id)).toEqual(questionsFor(lesson.id, mode).map(item => item.id))
      }
      for (const question of questionsFor(lesson.id, 'deep')) {
        const text = translated.questions[question.id]
        expectEnglish([text.prompt, text.explanation, ...Object.values(text.options), ...Object.values(text.feedback)])
        expect(Object.keys(text.options).sort()).toEqual(question.options.map(option => option.id).sort())
        expect(Object.keys(text.feedback).sort()).toEqual(Object.keys(question.feedback).sort())
        expect(new Set(Object.values(text.options)).size).toBe(question.options.length)
        const localized = english.questionsFor(lesson.id, 'deep').find(item => item.id === question.id)!
        expect(localized.code).toBe(question.code)
        expect(localized.options.map(option => option.id)).toEqual(question.options.map(option => option.id))
        for (const option of question.options) {
          expect(grade(localized, option.id).correct).toBe(grade(question, option.id).correct)
          if (!/\p{Script=Han}/u.test(option.text)) expect(text.options[option.id]).toBe(option.text)
        }
      }
    }
  }
})

it('provides English text for the UI dictionary', () => {
  const { types, difficulty, stats, moduleLessons, ...labels } = locales.en
  expectEnglish([...Object.values(labels), ...Object.values(types), ...Object.values(difficulty), stats(2, '50%'), moduleLessons('C')])
})
