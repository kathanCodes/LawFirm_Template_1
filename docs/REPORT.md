# A Law-Firm Website Template: Audit, Compliance and Quality Engineering

**Project report** · Kathan Zula · December 2026
Repository: `kathanCodes/LawFirm_Template_1` · Live demo: https://law-firm-template-three.vercel.app

---

## Abstract

This report documents a React and Vite single-page website template for an Indian law firm, and a structured audit of its first version against professional front-end, accessibility and legal-industry standards. The audit found twenty-two defects in four groups:

- **Regulatory:** the "trust bar" presented real institutions (Forbes Legal 500, NITI Aayog, ICC Arbitration) as if they endorsed the firm, which is advertising that Bar Council of India Rule 36 prohibits. The heritage emblem imitated the Lion Capital of Ashoka, whose use the State Emblem of India (Prohibition of Improper Use) Act, 2005 restricts. There was no BCI disclaimer.
- **Functional:** phones had no navigation at all. The menu and "Schedule Consultation" controls were not real buttons or links. Fifteen links pointed to `#`.
- **Accessibility:** no keyboard support for the menu, practice details visible only on hover, and contrast as low as 2.3:1.
- **Performance:** 16 MB of media, a fake loading bar that always took 2.5 s, and two animation loops that ran forever.

All were fixed and the visual design was kept. The template gained a consultation form, a disclaimer dialog and one content file for re-branding. It now has 14 unit tests and 50 browser tests, including WCAG 2.2 AA checks with axe on desktop and mobile, zero known dependency vulnerabilities, a strict Content-Security-Policy, and continuous integration.

## 1. Introduction

### 1.1 Background

A law firm's website is held to two standards at once. Visitors expect the polish of a premium brand. The profession's regulator limits what the site may say: in India, Rule 36 of the Bar Council of India Rules bars advocates from advertising or soliciting work, and a 2008 amendment allows a website only for factual information such as names, contact details, enrolment and areas of practice [1]. Firms therefore show a disclaimer that the visitor must accept before reading on. A template for this market has to make compliance the default.

### 1.2 Objectives

1. Present a fictional firm's practices, partners and offices in a memorable, cinematic way.
2. Be usable by everyone, on any device and with any input method.
3. Comply with BCI rules and with Indian law on national emblems, without the person adapting the template having to know them.
4. Meet the quality bar of production front-end work: performance, security, maintainability and automated verification.

### 1.3 Scope

The audit covers the whole repository. The visual identity (colours, typography, the intro, the lens effect) was kept. Copy changed only where it was inaccurate, non-compliant or impersonated real organisations.

## 2. System Overview

### 2.1 Architecture

The site is a client-rendered React single-page application. `App.jsx` controls the intro and passes the visitor's reduced-motion preference down. Each page section is its own component, and every piece of copy comes from `src/content.js`. Two dialogs (the site menu and the disclaimer) share a `useDialog` hook. It moves focus into the dialog, traps Tab, handles Escape, locks scrolling, and returns focus to where it was.

```mermaid
flowchart LR
  C[content.js] --> App
  App --> Preloader & Header & Main & Footer & Disclaimer
  Main --> Hero & TrustBar & PracticeAreas & Heritage & Team & Contact
  Contact --> F[lib/contactForm.js]
  Header & Disclaimer --> D[useDialog]
  F -. no endpoint .-> M[mailto: pre-filled e-mail]
  F -. VITE_CONTACT_ENDPOINT .-> E[(Form service)]
```

### 2.2 Technology

React 19, Vite 8, GSAP 3 and plain CSS with custom properties. Quality tooling: ESLint 10, Prettier 3, the Node.js test runner, Playwright, axe-core and GitHub Actions. Hosted on Vercel (Hobby plan).

## 3. Features and Current Status

| Feature                              | Status                                                                                       |
| ------------------------------------ | -------------------------------------------------------------------------------------------- |
| Split-marble intro with motto fill   | Working; now tied to real loading, at most 4 s, once per session, skipped for reduced motion |
| Video hero, scrambling headline      | Working; poster frame, smaller video, no HTML injection                                      |
| "Portal lens" following the cursor   | Working; mouse devices only, animation stops when idle                                       |
| Desktop navigation and practice menu | Working; real buttons and links, keyboard and Escape support                                 |
| Mobile navigation                    | **New:** menu button and full-screen menu (previously no navigation on phones)               |
| Forums the firm appears before       | Rewritten from implied endorsements to factual forums                                        |
| Practice-area cards                  | Working; details reachable by keyboard and on touch screens                                  |
| Manifesto with word-by-word reveal   | Working; new scales-of-justice emblem replaces the national-emblem imitation                 |
| Partners                             | Working; real images with alt text, lazy-loaded                                              |
| Consultation form                    | **New:** validated, accessible, posts to an endpoint or falls back to e-mail                 |
| Bar Council of India disclaimer      | **New:** acknowledgement required once, remembered on the device                             |
| Footer                               | Working; all links real, contact details marked as fictional                                 |

## 4. Issues Identified and Resolutions

| #   | Issue                                                                                                                         | Resolution                                                                                                     |
| --- | ----------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 1   | Trust bar listed Forbes Legal 500, NITI Aayog Advisory, ICC Arbitration and others as if they endorsed the firm (BCI Rule 36) | Replaced with the forums the firm appears before (Supreme Court, High Courts, NCLT and others), stated as fact |
| 2   | The heritage SVG imitated the Lion Capital of Ashoka (State Emblem of India Act, 2005)                                        | Replaced with an original scales-of-justice emblem                                                             |
| 3   | No BCI disclaimer                                                                                                             | Added an accessible alert dialog that must be acknowledged                                                     |
| 4   | Contact details looked real (`contact@sva-law.in`, `+91 11 4567 8900`)                                                        | Replaced with reserved example values; the site is labelled as a template with fictional people                |
| 5   | At 768 px and below the navigation was hidden, so phones had no way to navigate                                               | Added a menu button that opens the full-screen menu                                                            |
| 6   | Nav items and menu links were `<span>`/`<div>`; "Schedule Consultation" did nothing                                           | Converted them to buttons and anchor links; the CTA goes to the new consultation form                          |
| 7   | The menu had no keyboard support, no Escape, no focus handling, and sat beneath the header, which covered its close button    | Turned it into a modal dialog through `useDialog`; it now sits above the header                                |
| 8   | 15 footer links pointed to `#`                                                                                                | Pointed them at real sections; added a test that every in-page link has a target                               |
| 9   | Practice descriptions and links appeared only on hover                                                                        | Also shown on `:focus-within`, and always on touch screens (`hover: none`)                                     |
| 10  | Partner photos were CSS backgrounds with no alternative text                                                                  | Changed to `<img>` with alt text, dimensions and lazy loading                                                  |
| 11  | Contrast failures: footer text 3.7:1, trust bar 2.3:1, copper labels on light backgrounds 3.4:1                               | Raised the opacities and added a `--copper-text` token (5.4:1); axe now reports no violations                  |
| 12  | No skip link, focus styles, landmark structure or heading hierarchy                                                           | Added a skip link, `:focus-visible` styles, `<main>`, and proper `h1`–`h3` and lists                           |
| 13  | No reduced-motion support                                                                                                     | The intro, lens, scramble, reveals and swing all stop or render statically                                     |
| 14  | Fake preloader: random progress and a fixed 2.5 s delay, with a separate hard-coded 2 s hero timer                            | Progress follows fonts and page load, is capped at 4 s, and plays once per session                             |
| 15  | Two `requestAnimationFrame` loops ran forever (lens and swing)                                                                | The lens stops when the cursor rests; the swing became a CSS animation                                         |
| 16  | 16 MB of media: 13 PNGs (9.4 MB, three never used) and a 5.4 MB 1080p video with an audio track                               | WebP images (592 KB), a 1280 px silent video (614 KB) and a 29 KB poster; total 1.3 MB                         |
| 17  | Fifteen font styles requested (ten Playfair Display, five Inter)                                                              | Reduced to the eight styles actually used                                                                      |
| 18  | Scramble effect wrote `innerHTML`; hover styling done with inline JavaScript handlers                                         | Builds DOM nodes; hover moved to CSS                                                                           |
| 19  | Unused `three` and `@studio-freight/lenis` dependencies; unused Vite assets                                                   | Removed                                                                                                        |
| 20  | Lint failed (2 errors); `npm audit` reported 13 dev-tool advisories (2 critical)                                              | Lint is clean; dependencies were updated and `npm audit` reports 0                                             |
| 21  | Default Vite favicon not linked; no description of the firm as fictional; no social metadata                                  | Monogram favicon, Open Graph and Twitter tags, a 1200 × 630 social image and a theme colour                    |
| 22  | Boilerplate Vite README, no licence, tests, CI or security headers                                                            | Wrote a README, SETUP and this report; added MIT licence, tests, CI, and CSP and security headers              |

## 5. Industry Expectations and Improvements Implemented

| Expectation                      | Implementation                                                                                                    |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Regulatory compliance by default | BCI disclaimer on, factual-only claims, no protected emblems; disclaimer text and switch in `content.js`          |
| Lead capture                     | Consultation form with validation, a consent checkbox and an optional endpoint; e-mail fallback needs no backend  |
| Accessibility (WCAG 2.2 AA)      | Semantic structure, keyboard-operable dialogs, focus management, contrast tokens, reduced motion; tested with axe |
| Mobile-first behaviour           | Mobile menu, touch-visible details, no horizontal scroll from 375 px; tested on a Pixel 7 profile                 |
| Performance                      | 92% less media, poster frame preloaded, lazy images, fewer fonts, immutable caching of hashed assets              |
| Security                         | CSP with no inline scripts, `frame-ancestors 'none'`, HSTS, nosniff, Referrer-Policy and Permissions-Policy       |
| Maintainability                  | Content separated from components, shared hooks, a pure and tested form module, Prettier and ESLint               |
| Automated verification           | Unit tests, Playwright and axe on two devices, and GitHub Actions on every push                                   |
| Discoverability and sharing      | Canonical URL, description, Open Graph and Twitter cards, favicon                                                 |
| Documentation                    | README, SETUP (run, configure, re-brand, deploy, troubleshoot) and this report                                    |

## 6. Testing and Evaluation

### 6.1 Method

The form logic is a pure module, unit-tested with the Node.js test runner. Browser behaviour is tested with Playwright against the production build, served by `vite preview` with the same security headers as Vercel, so any CSP violation fails the test. The browser suite runs in desktop Chrome and on a Pixel 7 profile. Accessibility is checked with axe-core against WCAG 2.0, 2.1 and 2.2 A/AA rules, with reduced motion emulated so that every element is in its final state.

### 6.2 Coverage

| Area           | What is verified                                                                                                                 |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Form logic     | Required fields, e-mail and phone formats, minimum message length, consent, mailto encoding, header injection                    |
| Page           | Every section renders with no console errors or CSP violations; metadata, favicon and social image                               |
| Security       | CSP, nosniff and Referrer-Policy headers are served                                                                              |
| Intro          | Plays and then hides, isn't repeated in the same session, and is skipped for reduced motion                                      |
| Disclaimer     | Gets focus, cannot be dismissed with Escape, traps focus, and is remembered after acceptance                                     |
| Navigation     | Skip link; menu opens, traps focus, closes on Escape and returns focus; links close it and scroll; deep links work on first load |
| Responsiveness | No horizontal scroll at 375, 768 and 1440 px; correct navigation per device                                                      |
| Content access | Practice details are visible on keyboard focus and on touch; portraits have alt text                                             |
| Links          | Every `#…` link has a matching element; there are no bare `#` links                                                              |
| Accessibility  | axe on the page, the open menu, the form showing errors, and the disclaimer                                                      |

### 6.3 Results

| Check                 | Result                                         |
| --------------------- | ---------------------------------------------- |
| ESLint                | 0 errors (2 before)                            |
| Prettier              | All files formatted                            |
| Unit tests            | 14 passed, 0 failed                            |
| Playwright            | 50 passed, 0 failed (25 per device)            |
| axe WCAG 2.2 AA       | 0 violations in all four scans on both devices |
| `npm audit`           | 0 vulnerabilities (13 before)                  |
| Production JavaScript | 285 KB (95 KB gzip)                            |
| Media in `public/`    | 1.3 MB (16.1 MB before)                        |

## 7. Deployment

The site is a static build on Vercel's free Hobby plan. `vercel.json` defines the build, the security headers and caching: one year, immutable, for hashed assets, and 30 days for media. The project is linked to the repository: `main` deploys to production at `law-firm-template-three.vercel.app`, and other branches get preview deployments, which Vercel Authentication restricts to the owner. No paid services are used. The form's e-mail fallback needs no server; a free form service can be connected through `VITE_CONTACT_ENDPOINT`.

## 8. Limitations and Future Work

- **Client-side rendering:** crawlers that don't run JavaScript see an empty page. Pre-rendering the single route to static HTML would fix this and speed up first paint.
- **Third-party fonts:** Google Fonts is the only external dependency. Self-hosting the fonts would simplify the CSP and remove a privacy concern.
- **Image provenance:** the hero video is from Pexels. The source of the other photographs wasn't recorded, so they should be replaced before production use.
- **Disclaimer storage:** acceptance is stored per device in `localStorage`. A firm that needs an audit trail would have to log it on a server.
- **Performance budget:** Lighthouse scores were not measured in CI. Adding Lighthouse CI would enforce a budget.

## References

1. Bar Council of India. _Rules, Part VI, Chapter II, Section IV: Rule 36_ (as amended 2008). https://www.barcouncilofindia.org
2. Government of India. _The State Emblem of India (Prohibition of Improper Use) Act, 2005._ https://www.indiacode.nic.in
3. W3C. _Web Content Accessibility Guidelines (WCAG) 2.2_, 2023. https://www.w3.org/TR/WCAG22/
4. W3C WAI. _ARIA Authoring Practices Guide: Dialog (Modal) pattern._ https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/
5. Deque Systems. _axe-core Rules._ https://dequeuniversity.com/rules/axe/
6. MDN. _prefers-reduced-motion._ https://developer.mozilla.org/docs/Web/CSS/@media/prefers-reduced-motion
7. MDN. _Content Security Policy (CSP)._ https://developer.mozilla.org/docs/Web/HTTP/CSP
8. Google. _Serve images in modern formats._ https://developer.chrome.com/docs/lighthouse/performance/uses-webp-images
9. The Open Graph protocol. https://ogp.me
