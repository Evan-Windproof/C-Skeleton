import { expect, test, type Page } from '@playwright/test'
import { lessons, modules } from '../src/data'
import { contentFor } from '../src/localized-content'

async function expectEnglish(page: Page) {
  const text = await page.locator('body').evaluate(body => {
    const copy = body.cloneNode(true) as HTMLElement
    copy.querySelectorAll('pre, #lang-zh-CN').forEach(item => item.remove())
    return copy.textContent
  })
  expect(text).not.toMatch(/\p{Script=Han}/u)
  expect(await page.locator('meta[name="description"]').getAttribute('content')).not.toMatch(/\p{Script=Han}/u)
}

test('all English pages render the localized content without Chinese prose', async ({ page }) => {
  const english = contentFor('en')
  await page.goto('./')
  await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN')
  await page.getByRole('button', { name: 'English', exact: true }).click()
  await expect(page).toHaveTitle('C Skeleton · Learn C')
  await expectEnglish(page)
  for (const module of english.modules) {
    await page.getByRole('link', { name: module.title + ' →', exact: true }).click()
    await expect(page.getByRole('heading', { name: module.title, exact: true })).toBeVisible()
    await expectEnglish(page)
    await page.getByRole('link', { name: /All modules/ }).click()
  }

  await page.getByRole('link', { name: /Start learning/ }).click()
  await page.getByRole('button', { name: 'In-depth mode' }).click()
  for (const [index, lesson] of english.lessons.entries()) {
    await expect(page.getByRole('heading', { name: lesson.title, exact: true })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'In-depth example' })).toBeVisible()
    const questions = english.questionsFor(lesson.id, 'deep')
    await expect(page.getByRole('radio')).toHaveCount(questions.reduce((sum, item) => sum + item.options.length, 0))
    for (const question of questions) {
      const form = page.locator('[data-question-id="' + question.id + '"]')
      await expect(form.locator('legend')).toContainText(question.prompt)
      expect(await form.locator('label span').allTextContents()).toEqual(question.options.map(option => option.text))
    }
    await expectEnglish(page)
    if (index < lessons.length - 1) await page.getByRole('link', { name: /Next lesson/ }).click()
  }
})

test('switching with the keyboard preserves drafts, feedback, disclosure state, and stored progress on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 820 })
  await page.goto('./#lesson/c-main')
  await page.getByRole('button', { name: '深入模式' }).click()
  const [first, second] = await page.locator('form').all()
  await first.getByRole('radio', { name: 'puts', exact: true }).check()
  await first.getByRole('button', { name: '提交答案' }).click()
  await first.locator('summary').click()
  await second.getByRole('radio').first().check()
  await page.locator('details.lesson-nav summary').click()

  const url = page.url()
  const english = page.getByRole('button', { name: 'English', exact: true })
  await english.focus()
  await page.keyboard.press('Enter')
  await expect(english).toBeFocused()
  await expect(english).toHaveAttribute('aria-pressed', 'true')
  await expect(page).toHaveURL(url)
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(first.getByText('Incorrect', { exact: true })).toBeVisible()
  await expect(first.locator('details')).toHaveAttribute('open', '')
  await expect(page.locator('details.lesson-nav')).toHaveAttribute('open', '')
  await expect(second.getByRole('radio').first()).toBeChecked()
  await expect(page.getByText('Attempts: 1 · Accuracy: 0%')).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
  await expectEnglish(page)

  const chinese = page.getByRole('button', { name: '简体中文', exact: true })
  await chinese.click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN')
  await expect(first.getByText('回答错误')).toBeVisible()
  await expect(second.getByRole('radio').first()).toBeChecked()
  await english.click()
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.getByText('Attempts: 1 · Accuracy: 0%')).toBeVisible()
  await expect(page.locator('pre code').first()).toHaveText(modules[0].lessons[0].example.code)
})

test('language selection works for the session when localStorage is unavailable', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', { get: () => { throw new Error('Storage blocked') } })
  })
  await page.goto('./#lesson/c-main')
  await page.getByRole('button', { name: 'English', exact: true }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.getByText('Your progress will only be kept until you leave or refresh this page.')).toBeVisible()
  await page.getByRole('button', { name: '简体中文', exact: true }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN')
})
