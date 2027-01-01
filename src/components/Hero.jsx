import { useEffect, useRef, useState } from 'react'
import { FIRM } from '../content'

const PREAMBLE =
  'WE, THE PEOPLE OF INDIA, having solemnly resolved to constitute India into a SOVEREIGN SOCIALIST SECULAR DEMOCRATIC REPUBLIC and to secure to all its citizens: JUSTICE, social, economic and political; LIBERTY of thought, expression, belief, faith and worship; EQUALITY of status and of opportunity; and to promote among them all FRATERNITY assuring the dignity of the individual and the unity and integrity of the Nation; IN OUR CONSTITUENT ASSEMBLY this twenty-sixth day of November, 1949, do HEREBY ADOPT, ENACT AND GIVE TO OURSELVES THIS CONSTITUTION. '

const SCRAMBLE_CHARS = '!<>-_\\/[]{}—=+*^?#'
const LENS_RADIUS = 150
const VIDEO = '/videos/hero-bg.mp4'
const POSTER = '/videos/hero-poster.webp'
const SUBLINE = FIRM.tagline.split(' ')

/** Reveal `text` in `element` through a brief random-glyph scramble (DOM nodes, no HTML strings). */
function scrambleText(element, text) {
  const queue = [...text].map((to) => ({
    to,
    start: Math.floor(Math.random() * 40),
    end: Math.floor(Math.random() * 40) + 20,
    char: '',
  }))
  let frame = 0
  let rafId = 0

  const update = () => {
    const fragment = document.createDocumentFragment()
    let complete = 0
    for (const item of queue) {
      if (frame >= item.end) {
        complete++
        fragment.append(item.to)
      } else if (frame >= item.start) {
        if (!item.char || Math.random() < 0.28) {
          item.char = SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
        }
        const glyph = document.createElement('span')
        glyph.className = 'hero__glyph'
        glyph.textContent = item.char
        fragment.append(glyph)
      } else {
        fragment.append(item.to)
      }
    }
    element.replaceChildren(fragment)
    if (complete < queue.length) {
      frame++
      rafId = requestAnimationFrame(update)
    }
  }
  update()
  return () => cancelAnimationFrame(rafId)
}

function canUseLens() {
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches
}

export default function Hero({ ready, reducedMotion }) {
  const heroRef = useRef(null)
  const lensRef = useRef(null)
  const borderRef = useRef(null)
  const complexRef = useRef(null)
  const [lensEnabled] = useState(canUseLens)
  const lens = lensEnabled && !reducedMotion

  // Headline flourish once the intro has finished.
  useEffect(() => {
    if (!ready || reducedMotion || !complexRef.current) return undefined
    return scrambleText(complexRef.current, 'Complex.')
  }, [ready, reducedMotion])

  // "Portal lens": a brighter copy of the video follows the pointer. The loop runs
  // only while the lens is still moving, and only on devices with a fine pointer.
  useEffect(() => {
    const hero = heroRef.current
    const lensEl = lensRef.current
    const border = borderRef.current
    if (!lens || !hero || !lensEl || !border) return undefined

    let x = hero.clientWidth / 2
    let y = hero.clientHeight / 2
    let targetX = x
    let targetY = y
    let rafId = 0

    const render = () => {
      x += (targetX - x) * 0.15
      y += (targetY - y) * 0.15
      lensEl.style.clipPath = `circle(${LENS_RADIUS}px at ${x}px ${y}px)`
      border.style.transform = `translate(${x - LENS_RADIUS}px, ${y - LENS_RADIUS}px)`
      rafId = Math.abs(targetX - x) + Math.abs(targetY - y) > 0.5 ? requestAnimationFrame(render) : 0
    }
    const onMove = (event) => {
      const rect = hero.getBoundingClientRect()
      targetX = event.clientX - rect.left
      targetY = event.clientY - rect.top
      if (!rafId) rafId = requestAnimationFrame(render)
    }

    render()
    hero.addEventListener('pointermove', onMove)
    return () => {
      hero.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(rafId)
    }
  }, [lens])

  const videoProps = {
    src: VIDEO,
    poster: POSTER,
    muted: true,
    loop: true,
    playsInline: true,
    autoPlay: !reducedMotion,
    preload: 'auto',
    'aria-hidden': true,
    tabIndex: -1,
  }

  return (
    <section className={`hero${lens ? ' hero--lens' : ''}`} ref={heroRef} id="top" aria-labelledby="hero-title">
      <div className="hero__preamble" aria-hidden="true">
        {PREAMBLE.repeat(12)}
      </div>

      <video className="hero__video hero__video--bg" {...videoProps} />
      <div className="hero__overlay" aria-hidden="true" />

      {lens && (
        <>
          <div className="hero__lens" ref={lensRef} aria-hidden="true">
            <video className="hero__video hero__video--lens" {...videoProps} />
          </div>
          <div className="hero__lens-border" ref={borderRef} aria-hidden="true" />
        </>
      )}

      <div className="hero__content">
        <h1 className="hero__headline" id="hero-title">
          <span className="sr-only">We navigate the complex.</span>
          <span aria-hidden="true">
            We Navigate
            <br />
            the{' '}
            <em ref={complexRef} className="hero__complex-word">
              Complex.
            </em>
          </span>
        </h1>
        <p className={`hero__subline${ready ? ' hero__subline--visible' : ''}`}>
          {SUBLINE.map((word, i) => (
            <span key={word + i} style={{ transitionDelay: `${0.1 + i * 0.1}s` }}>
              {word}
              {i < SUBLINE.length - 1 ? ' ' : ''}
            </span>
          ))}
        </p>
        <a className="hero__cta" href="#contact">
          Book a Consultation
        </a>
      </div>

      <a className="hero__scroll-indicator" href="#practice-areas" aria-label="Scroll to practice areas">
        <span className="hero__scroll-line" aria-hidden="true" />
        <span className="hero__scroll-text" aria-hidden="true">
          Scroll
        </span>
      </a>
    </section>
  )
}
