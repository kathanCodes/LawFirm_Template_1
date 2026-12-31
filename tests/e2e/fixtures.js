import { test as base, expect } from '@playwright/test'

/**
 * A page that has already accepted the Bar Council disclaimer and records
 * console errors and Content-Security-Policy violations.
 */
export const test = base.extend({
  acceptDisclaimer: [true, { option: true }],
  problems: [
    async ({ page, acceptDisclaimer }, use) => {
      const problems = []
      page.on('console', (msg) => msg.type() === 'error' && problems.push(msg.text()))
      page.on('pageerror', (err) => problems.push(err.message))
      await page.addInitScript((accept) => {
        if (accept) localStorage.setItem('sva-disclaimer-accepted', '1')
        document.addEventListener('securitypolicyviolation', (e) =>
          console.error(`CSP violation: ${e.violatedDirective} ${e.blockedURI}`),
        )
      }, acceptDisclaimer)
      // Keep tests independent of the network: Google Fonts are optional.
      await page.route(/fonts\.(googleapis|gstatic)\.com/, (route) => route.fulfill({ status: 200, body: '' }))
      await use(problems)
    },
    { auto: true },
  ],
})

export { expect }
