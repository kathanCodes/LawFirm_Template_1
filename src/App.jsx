import { useEffect, useState } from 'react'
import Preloader from './components/Preloader'
import Header from './components/Header'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import PracticeAreas from './components/PracticeAreas'
import Heritage from './components/Heritage'
import Team from './components/Team'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Disclaimer from './components/Disclaimer'
import useReducedMotion from './hooks/useReducedMotion'
import useHashScroll from './hooks/useHashScroll'

const SEEN_KEY = 'sva-intro-seen'
const MIN_INTRO_MS = 900
const MAX_INTRO_MS = 4000

function shouldSkipIntro() {
  try {
    return (
      sessionStorage.getItem(SEEN_KEY) === '1' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      navigator.webdriver === true
    )
  } catch {
    return false
  }
}

/** Resolves when web fonts and the page's critical resources have loaded. */
function pageReady() {
  const loaded =
    document.readyState === 'complete'
      ? Promise.resolve()
      : new Promise((resolve) => window.addEventListener('load', resolve, { once: true }))
  const fonts = document.fonts?.ready ?? Promise.resolve()
  return Promise.all([loaded, fonts])
}

export default function App() {
  const [skipIntro] = useState(shouldSkipIntro)
  const [progress, setProgress] = useState(skipIntro ? 100 : 0)
  const [ready, setReady] = useState(skipIntro)
  const reducedMotion = useReducedMotion()
  useHashScroll(ready)

  useEffect(() => {
    if (skipIntro) return undefined
    let cancelled = false
    const start = performance.now()

    // Ease the bar towards 90% while resources load; it only completes when they have.
    const tick = setInterval(() => {
      setProgress((p) => (p < 90 ? p + (90 - p) * 0.12 + 0.5 : p))
    }, 100)

    const finish = () => {
      if (cancelled) return
      clearInterval(tick)
      setProgress(100)
      const wait = Math.max(0, MIN_INTRO_MS - (performance.now() - start))
      setTimeout(() => {
        if (cancelled) return
        setReady(true)
        try {
          sessionStorage.setItem(SEEN_KEY, '1')
        } catch {
          /* storage unavailable: show the intro again next time */
        }
      }, wait)
    }

    Promise.race([pageReady(), new Promise((r) => setTimeout(r, MAX_INTRO_MS))]).then(finish)
    return () => {
      cancelled = true
      clearInterval(tick)
    }
  }, [skipIntro])

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      {!skipIntro && <Preloader progress={progress} done={ready} />}
      <div className={`site${ready ? ' site--ready' : ''}`} aria-busy={!ready}>
        <Header />
        <main id="main" tabIndex={-1}>
          <Hero ready={ready} reducedMotion={reducedMotion} />
          <TrustBar />
          <PracticeAreas />
          <Heritage reducedMotion={reducedMotion} />
          <Team />
          <Contact />
        </main>
        <Footer />
      </div>
      {ready && <Disclaimer />}
    </>
  )
}
