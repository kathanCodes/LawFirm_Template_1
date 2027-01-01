import AxeBuilder from '@axe-core/playwright'
import { expect, test } from './fixtures.js'

const WCAG = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']

function summary(violations) {
  return violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)
}

test.describe('WCAG 2.2 AA (axe)', () => {
  test.beforeEach(async ({ page }) => {
    // Static rendering: every reveal animation has finished.
    await page.emulateMedia({ reducedMotion: 'reduce' })
  })

  test('the page has no violations', async ({ page }) => {
    await page.goto('/')
    const { violations } = await new AxeBuilder({ page }).withTags(WCAG).analyze()
    expect(summary(violations)).toEqual([])
  })

  test('the open site menu has no violations', async ({ page, isMobile }) => {
    await page.goto('/')
    await (
      isMobile
        ? page.getByRole('button', { name: 'Menu', exact: true })
        : page.getByRole('navigation', { name: 'Primary' }).getByRole('button', { name: 'Practice Areas' })
    ).click()
    await expect(page.getByRole('dialog')).toBeVisible()
    const { violations } = await new AxeBuilder({ page }).include('#mega-menu').withTags(WCAG).analyze()
    expect(summary(violations)).toEqual([])
  })

  test('the form with errors has no violations', async ({ page }) => {
    await page.goto('/#contact')
    await page.getByRole('button', { name: 'Request Consultation' }).click()
    const { violations } = await new AxeBuilder({ page }).include('.contact').withTags(WCAG).analyze()
    expect(summary(violations)).toEqual([])
  })
})

test.describe('WCAG 2.2 AA (axe) with the disclaimer open', () => {
  test.use({ acceptDisclaimer: false })

  test('the disclaimer has no violations', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    await expect(page.getByRole('alertdialog')).toBeVisible()
    const { violations } = await new AxeBuilder({ page }).include('.disclaimer').withTags(WCAG).analyze()
    expect(summary(violations)).toEqual([])
  })
})
