import { expect, test } from './fixtures.js'

test.describe('page', () => {
  test('renders every section without console errors or CSP violations', async ({ page, problems }) => {
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1, name: 'We navigate the complex.' })).toBeVisible()
    for (const name of [
      'Appearing before',
      'Precision Across Every Domain of Law',
      'Our heritage',
      'The Minds Behind the Mandate',
      'Speak With a Partner',
    ]) {
      await expect(page.getByRole('heading', { level: 2, name })).toHaveCount(1)
    }
    await expect(page.locator('.practice__card')).toHaveCount(4)
    await expect(page.locator('.team__card img')).toHaveCount(3)
    await page.mouse.wheel(0, 20000)
    await expect(page.locator('footer')).toContainText('fictional')
    expect(problems).toEqual([])
  })

  test('has title, description, social and favicon metadata', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveTitle(/Sharma, Verma & Associates/)
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /fictional/)
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /^https:\/\/.+\/og-image\.jpg$/)
    await expect(page.locator('link[rel="icon"]')).toHaveAttribute('href', '/favicon.svg')
    for (const path of ['/favicon.svg', '/og-image.jpg', '/videos/hero-poster.webp', '/robots.txt', '/sitemap.xml']) {
      expect((await page.request.get(path)).ok(), path).toBe(true)
    }
  })

  test('is served with security headers', async ({ page }) => {
    const response = await page.goto('/')
    const headers = response.headers()
    expect(headers['content-security-policy']).toContain("script-src 'self'")
    expect(headers['content-security-policy']).toContain("frame-ancestors 'none'")
    expect(headers['x-content-type-options']).toBe('nosniff')
    expect(headers['referrer-policy']).toBe('strict-origin-when-cross-origin')
  })

  test('the hero video is muted, inline and has a poster', async ({ page }) => {
    await page.goto('/')
    const video = page.locator('.hero__video--bg')
    await expect(video).toHaveAttribute('poster', '/videos/hero-poster.webp')
    expect(await video.evaluate((v) => v.muted && v.playsInline)).toBe(true)
  })

  test('team portraits have alternative text', async ({ page }) => {
    await page.goto('/')
    for (const img of await page.locator('.team__card img').all()) {
      await expect(img).toHaveAttribute('alt', /^Portrait of /)
    }
  })

  for (const width of [375, 768, 1440]) {
    test(`does not scroll horizontally at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      await page.goto('/')
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
      expect(overflow).toBeLessThanOrEqual(0)
    })
  }
})

test.describe('intro', () => {
  test('the preloader plays once and then gets out of the way', async ({ page, problems }) => {
    await page.addInitScript(() => Object.defineProperty(navigator, 'webdriver', { get: () => false }))
    await page.goto('/')
    const preloader = page.locator('.preloader-split')
    await expect(preloader).toBeVisible()
    await expect(preloader).toBeHidden({ timeout: 8000 })
    await expect(page.locator('.site')).toHaveClass(/site--ready/)
    await page.reload()
    await expect(page.locator('.preloader-split')).toHaveCount(0)
    expect(problems).toEqual([])
  })

  test('is skipped for visitors who prefer reduced motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.addInitScript(() => Object.defineProperty(navigator, 'webdriver', { get: () => false }))
    await page.goto('/')
    await expect(page.locator('.preloader-split')).toHaveCount(0)
    await expect(page.locator('.heritage__quote-word:not(.active)')).toHaveCount(0)
  })
})

test.describe('Bar Council disclaimer', () => {
  test.use({ acceptDisclaimer: false })

  test('must be acknowledged once, and is remembered', async ({ page }) => {
    await page.goto('/')
    const dialog = page.getByRole('alertdialog', { name: /disclaimer/i })
    await expect(dialog).toBeVisible()
    const agree = dialog.getByRole('button', { name: 'I agree' })
    await expect(agree).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(dialog).toBeVisible()
    await page.keyboard.press('Tab')
    await expect(agree).toBeFocused()
    await agree.click()
    await expect(dialog).toBeHidden()
    await page.reload()
    await expect(page.locator('.site')).toHaveClass(/site--ready/)
    await expect(page.getByRole('alertdialog')).toHaveCount(0)
  })
})
