# Setup

How to run, configure, test and deploy the law-firm website template.

## Requirements

| Tool    | Version                                             |
| ------- | --------------------------------------------------- |
| Node.js | 20.19 or newer (CI uses 24)                         |
| npm     | 10 or newer                                         |
| Browser | Chromium for the end-to-end tests (installed below) |

## Install

```bash
git clone https://github.com/kathanCodes/LawFirm_Template_1.git
cd LawFirm_Template_1
npm install
```

## Environment variables (optional)

Copy `.env.example` to `.env.local`. The site works without either variable.

| Variable                | Purpose                                                                                              | Default                                      |
| ----------------------- | ---------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| `VITE_CONTACT_ENDPOINT` | URL the consultation form POSTs JSON to. Leave it empty to open a pre-filled e-mail to `FIRM.email`. | empty (mailto)                               |
| `VITE_SITE_URL`         | Public URL, used for the canonical link and Open Graph tags.                                         | `https://kathan-lawfirm-template.vercel.app` |

If the form endpoint is on a domain other than `formspree.io`, add its origin to `connect-src` in the `Content-Security-Policy` header in `vercel.json`. Otherwise the browser blocks the request.

## Run

### Development

```bash
npm run dev
```

Open http://localhost:5173. Edits reload instantly. Security headers are not applied in development.

### Production build

```bash
npm run build      # outputs dist/
npm run preview    # serves dist/ on http://localhost:4173 with the production security headers
```

## Scripts

| Script                 | What it does                                          |
| ---------------------- | ----------------------------------------------------- |
| `npm run dev`          | Vite development server                               |
| `npm run build`        | Production build into `dist/`                         |
| `npm run preview`      | Serve the build with the headers from `vercel.json`   |
| `npm run lint`         | ESLint                                                |
| `npm run format`       | Prettier (write)                                      |
| `npm run format:check` | Prettier (check only)                                 |
| `npm test`             | Unit tests (Node test runner)                         |
| `npm run test:e2e`     | Playwright browser tests (builds and serves the site) |
| `npm run check`        | Lint, format check, unit tests and build in one go    |

## Tests

```bash
npm test                              # 14 unit tests, under a second
npx playwright install chromium       # first time only
npm run test:e2e                      # 48 tests: desktop Chrome + Pixel 7
npx playwright test --project=mobile  # one device only
npx playwright show-report            # after a failure
```

Playwright builds the site and serves it with `vite preview` on port 4173. Outside CI it reuses a server already running on that port. Google Fonts requests are stubbed, so the tests need no network.

## Re-branding

- **Copy and contact details:** edit `src/content.js` (firm name, motto, e-mail, phone, practices, partners, offices, form topics, disclaimer text). Components read everything from there.
- **Disclaimer:** set `DISCLAIMER.enabled = false` for firms outside India. Change `storageKey` if you need every visitor to acknowledge an updated text.
- **Colours and fonts:** design tokens are at the top of `src/index.css`. Use `--copper-text`, not `--copper`, for small text on light backgrounds; it keeps contrast at 4.5:1 or higher.
- **Images:** put WebP files in `public/images/` (about 800 px for portraits and 960 px for practice cards) and update the paths in `content.js`.
- **Hero video:** replace `public/videos/hero-bg.mp4` and `hero-poster.webp`. Keep it short, silent and around 1 MB. For example:
  `ffmpeg -i input.mp4 -vf scale=1280:-2 -c:v libx264 -crf 28 -preset slow -an -movflags +faststart hero-bg.mp4`
- **Metadata:** title, description and Open Graph tags are in `index.html`. The social image is `public/og-image.jpg` (1200 × 630). Update the URL in `public/robots.txt` and `public/sitemap.xml` too.

## Deployment

The site is a static build and deploys to Vercel's free Hobby plan:

1. Import the repository in Vercel (or run `npx vercel`). The framework, build command and output directory come from `vercel.json`.
2. Optionally set `VITE_CONTACT_ENDPOINT` and `VITE_SITE_URL` under Project → Settings → Environment Variables.
3. Every push to the production branch deploys. Other branches get preview URLs.

The build works on any static host (Netlify, Cloudflare Pages, GitHub Pages). Copy the headers from `vercel.json` into that host's configuration.

## Troubleshooting

| Problem                                            | Fix                                                                                              |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `Executable doesn't exist … chrome-headless-shell` | Run `npx playwright install chromium`.                                                           |
| `http://localhost:4173 is already used`            | Stop the other preview server, or run the tests with it still running (it is reused outside CI). |
| The form shows "could not be sent"                 | Check the endpoint URL, and that its origin is in `connect-src` in `vercel.json`.                |
| The disclaimer doesn't appear again while testing  | Clear site data, or run `localStorage.removeItem('sva-disclaimer-accepted')`.                    |
| The intro doesn't play                             | It plays once per tab session, and never when the OS asks for reduced motion.                    |
