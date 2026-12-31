import { readFileSync } from 'node:fs'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

const DEFAULT_SITE_URL = 'https://kathan-lawfirm-template.vercel.app'

/** The security headers Vercel sends (vercel.json), reused by `vite preview` so tests run under the real CSP. */
function productionHeaders() {
  const config = JSON.parse(readFileSync(new URL('./vercel.json', import.meta.url), 'utf8'))
  const global = config.headers.find((rule) => rule.source === '/(.*)')
  const headers = Object.fromEntries(global.headers.map(({ key, value }) => [key, value]))
  // Preview runs over plain http on localhost.
  delete headers['Strict-Transport-Security']
  headers['Content-Security-Policy'] = headers['Content-Security-Policy'].replace('; upgrade-insecure-requests', '')
  return headers
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const siteUrl = (env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/$/, '')

  return {
    plugins: [
      react(),
      {
        name: 'site-url',
        transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl),
      },
    ],
    preview: { headers: productionHeaders() },
  }
})
