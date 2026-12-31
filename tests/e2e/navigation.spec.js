import { expect, test } from './fixtures.js'

test('the skip link moves focus to the main content', async ({ page, problems }) => {
  await page.goto('/')
  await page.keyboard.press('Tab')
  const skip = page.getByRole('link', { name: 'Skip to content' })
  await expect(skip).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('main')).toBeFocused()
  expect(problems).toEqual([])
})

test('the site menu is a keyboard-accessible modal dialog', async ({ page, isMobile }) => {
  await page.goto('/')
  const trigger = isMobile
    ? page.getByRole('button', { name: 'Menu', exact: true })
    : page.getByRole('navigation', { name: 'Primary' }).getByRole('button', { name: 'Practice Areas' })
  await expect(trigger).toBeVisible()
  await expect(trigger).toHaveAttribute('aria-expanded', 'false')

  await trigger.click()
  const menu = page.getByRole('dialog', { name: 'Site menu' })
  await expect(menu).toBeVisible()
  await expect(trigger).toHaveAttribute('aria-expanded', 'true')
  await expect(menu.getByRole('button', { name: 'Close menu' })).toBeFocused()

  // Focus stays inside the dialog.
  for (let i = 0; i < 25; i++) await page.keyboard.press('Tab')
  expect(await menu.evaluate((el) => el.contains(document.activeElement))).toBe(true)

  await page.keyboard.press('Escape')
  await expect(menu).toBeHidden()
  await expect(trigger).toBeFocused()
})

test('menu links close the menu and go to their section', async ({ page, isMobile }) => {
  await page.goto('/')
  await (
    isMobile
      ? page.getByRole('button', { name: 'Menu', exact: true })
      : page.getByRole('navigation', { name: 'Primary' }).getByRole('button', { name: 'Practice Areas' })
  ).click()
  await page.getByRole('dialog', { name: 'Site menu' }).getByRole('link', { name: 'Leadership' }).click()
  await expect(page.getByRole('dialog', { name: 'Site menu' })).toBeHidden()
  await expect(page).toHaveURL(/#team$/)
  await expect(page.getByRole('heading', { name: 'The Minds Behind the Mandate' })).toBeInViewport()
})

test('the inline navigation is replaced by the menu button on small screens', async ({ page, isMobile }) => {
  await page.goto('/')
  await expect(page.getByRole('navigation', { name: 'Primary' })).toBeVisible({ visible: !isMobile })
  await expect(page.getByRole('button', { name: 'Menu', exact: true })).toBeVisible({ visible: isMobile })
})

test('practice details are reachable without hovering', async ({ page, isMobile }) => {
  await page.goto('/')
  const card = page.locator('.practice__card').first()
  const link = card.getByRole('link', { name: /Consult a partner about/ })
  await card.scrollIntoViewIfNeeded()
  if (!isMobile) {
    // Keyboard users reveal the details by focusing the link.
    await link.focus()
  }
  await expect(card.locator('.practice__card-desc')).toBeVisible()
  await expect(link).toBeVisible()
  await expect
    .poll(() => card.locator('.practice__card-desc').evaluate((el) => Number(getComputedStyle(el).opacity)))
    .toBeGreaterThan(0.9)
})

test('every in-page link points at an element that exists', async ({ page }) => {
  await page.goto('/')
  const hrefs = await page.$$eval('a[href^="#"]', (links) => [...new Set(links.map((a) => a.getAttribute('href')))])
  expect(hrefs.length).toBeGreaterThan(3)
  for (const href of hrefs) {
    expect(href, 'empty "#" link').not.toBe('#')
    await expect(page.locator(href), href).toHaveCount(1)
  }
})

test('deep links scroll to their section on first load', async ({ page }) => {
  await page.goto('/#team')
  await expect(page.getByRole('heading', { name: 'The Minds Behind the Mandate' })).toBeInViewport()
})
