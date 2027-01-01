# Law Firm Website Template · Sharma, Verma & Associates

> **This template has moved.** It is now the [`law-firm`](https://github.com/kathanCodes/UI_templates-/tree/main/law-firm) folder of [UI Templates](https://github.com/kathanCodes/UI_templates-), with its full history. The live demo is at https://kathan-law-firm.vercel.app, and the old demo address redirects there. This repository is kept for reference and is no longer updated.

[![CI](https://github.com/kathanCodes/LawFirm_Template_1/actions/workflows/ci.yml/badge.svg)](https://github.com/kathanCodes/LawFirm_Template_1/actions/workflows/ci.yml)
[![Live demo](https://img.shields.io/badge/demo-vercel-black?logo=vercel)](https://law-firm-template-three.vercel.app)
![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![WCAG 2.2 AA](https://img.shields.io/badge/WCAG-2.2%20AA-1d6b3a)
[![License: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)

A cinematic, single-page website template for an Indian law firm. It has a split-marble intro, a video hero with a "portal lens" that follows the cursor, practice areas, a manifesto, the partners, offices and a consultation form. The Bar Council of India disclaimer is built in.

> **Fictional content.** Sharma, Verma & Associates, its partners, offices, e-mail address and phone number are invented sample content. Replace them in [`src/content.js`](src/content.js) before using the template for a real firm.

**Live demo:** https://law-firm-template-three.vercel.app

## Features

- **Bar Council of India disclaimer.** Visitors must acknowledge it before using the site, as Indian firms' websites do under BCI Rule 36. The acknowledgement is remembered on that device.
- **Consultation form** with accessible inline validation. It posts JSON to any form endpoint (for example Formspree's free tier). With no endpoint configured, it opens a pre-filled e-mail instead.
- **Split-marble intro** that lasts only as long as fonts and images take to load (at most 4 s). It plays once per session and never for visitors who prefer reduced motion.
- **Video hero** with a scrambling headline and a magnifying "portal lens". The lens appears on mouse devices only and stops animating once the cursor rests.
- **Practice areas, manifesto, partners and offices.** All copy lives in one file, so the site can be re-branded without touching components.
- **Responsive navigation:** an inline nav on desktop and a full-screen menu on phones. Both are keyboard-operable, trap focus and close with Escape.
- **Accessible:** WCAG 2.2 AA (verified with axe), skip link, visible focus, real headings, lists and landmarks, alt text, and support for reduced motion.
- **Fast:** media is 1.3 MB in total, down from 16 MB (WebP images and a 614 KB H.264 video with a poster frame). Only the font weights in use are loaded.
- **Secure:** strict Content-Security-Policy and security headers on Vercel; the same headers apply under `vite preview`, so the tests run with them.

## Tech stack

| Layer   | Choice                                                       |
| ------- | ------------------------------------------------------------ |
| UI      | React 19 · plain CSS with custom properties                  |
| Motion  | GSAP 3 (intro), CSS transitions and keyframes                |
| Build   | Vite 8                                                       |
| Quality | ESLint 10 · Prettier 3 · Node test runner · Playwright · axe |
| CI / CD | GitHub Actions · Vercel (Hobby, free)                        |

## Architecture

```mermaid
flowchart TB
  C[src/content.js<br/>all copy and contact details] --> A
  A[App: intro timing, reduced motion] --> P[Preloader]
  A --> H[Header + site menu dialog]
  A --> M[main]
  M --> HE[Hero] & T[TrustBar] & PA[PracticeAreas] & HR[Heritage] & TM[Team] & CO[Contact]
  A --> F[Footer]
  A --> D[Disclaimer alertdialog]
  CO --> L[lib/contactForm.js<br/>validate · mailto]
  H & D --> UD[hooks/useDialog<br/>focus trap · Escape · restore focus]
  PA & TM & CO --> UR[hooks/useReveal]
```

## Quick start

```bash
npm install
npm run dev          # http://localhost:5173
```

[SETUP.md](SETUP.md) has the full instructions: requirements, environment variables, tests, re-branding and deployment.

## Project structure

```
├── public/              images (WebP), hero video + poster, favicon, social image
├── src/
│   ├── components/      one component per page section
│   ├── hooks/           useDialog, useReveal, useReducedMotion
│   ├── lib/             contactForm.js (pure validation + mailto logic)
│   ├── content.js       every piece of copy and contact detail
│   ├── App.jsx          intro timing and page layout
│   └── index.css        design tokens and all styles
├── tests/
│   ├── unit/            node:test tests for the form logic
│   └── e2e/             Playwright: behaviour, keyboard, layout, axe
├── docs/REPORT.md       audit and engineering report
└── vercel.json          build, caching and security headers
```

## Testing

```bash
npm run check        # lint + format check + unit tests + build
npm run test:e2e     # Playwright on desktop Chrome and Pixel 7 (50 tests)
```

The browser tests cover rendering, metadata, security headers, the disclaimer, the intro, keyboard navigation and focus trapping, the form, in-page links, horizontal overflow at 375, 768 and 1440 px, and WCAG 2.2 AA with axe.

## Deployment

The site deploys to Vercel's free Hobby plan as a static build (`dist/`). `vercel.json` sets the security headers and long-term caching for hashed assets. Instructions are in [SETUP.md](SETUP.md#deployment).

## Roadmap

- Pre-render the page (static HTML) for crawlers and faster first paint.
- Self-host the fonts to drop the Google Fonts dependency.
- Optional Hindi translation.

## Documentation

- [SETUP.md](SETUP.md): how to run, configure, test and deploy.
- [docs/REPORT.md](docs/REPORT.md): features, issues found and fixed, industry expectations, test results.

## Credits and license

Code is MIT-licensed (see [LICENSE](LICENSE)). The hero video comes from Pexels and is used under the Pexels License. The other photographs came with the original template and their source isn't recorded, so replace them with assets you have the rights to before using the template for a real firm. The people pictured are not the fictional partners named on the site.

## Author

Kathan Zula · GitHub [@kathanCodes](https://github.com/kathanCodes)
