import { expect, test } from './fixtures.js'

async function fill(page) {
  await page.getByLabel('Full name').fill('Asha Rao')
  await page.getByLabel('E-mail').fill('asha@example.com')
  await page.getByLabel('Area of law').selectOption({ index: 1 })
  await page.getByLabel('Your matter').fill('We need advice on a shareholder dispute in our company.')
  await page.getByLabel(/does not create a lawyer–client relationship/).check()
}

test('an empty request shows accessible errors and focuses the first field', async ({ page }) => {
  await page.goto('/#contact')
  await page.getByRole('button', { name: 'Request Consultation' }).click()
  const name = page.getByLabel('Full name')
  await expect(name).toBeFocused()
  await expect(name).toHaveAttribute('aria-invalid', 'true')
  await expect(name).toHaveAccessibleDescription('Please enter your full name.')
  await expect(page.locator('.contact__error')).toHaveCount(5)
  await expect(page.getByRole('status').filter({ hasText: 'correct the highlighted' })).toBeVisible()
})

test('errors clear as the visitor corrects each field', async ({ page }) => {
  await page.goto('/#contact')
  await page.getByRole('button', { name: 'Request Consultation' }).click()
  await page.getByLabel('Full name').fill('Asha Rao')
  await expect(page.getByLabel('Full name')).not.toHaveAttribute('aria-invalid')
  await expect(page.locator('.contact__error')).toHaveCount(4)
})

test('without a form endpoint a valid request opens a pre-filled e-mail', async ({ page }) => {
  await page.goto('/#contact')
  await fill(page)
  await page.getByRole('button', { name: 'Request Consultation' }).click()
  await expect(page.getByRole('status').filter({ hasText: 'e-mail app should now open' })).toBeVisible()
  await expect(page.locator('.contact__error')).toHaveCount(0)
  // The page itself stays put (the mailto: hand-off happens in the e-mail app).
  await expect(page).toHaveURL(/#contact$/)
})
