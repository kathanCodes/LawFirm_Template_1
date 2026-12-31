import { useEffect, useRef, useState } from 'react'
import { FIRM, MANIFESTO } from '../content'

const WORDS = MANIFESTO.quote.split(' ')
const WORD_STEP_MS = 80

/**
 * Line-art scales of justice. (The earlier artwork imitated the Lion Capital of
 * Ashoka, India's State Emblem, whose use in trade or professional material is
 * restricted by the State Emblem of India (Prohibition of Improper Use) Act, 2005.)
 */
function ScalesEmblem() {
  return (
    <svg viewBox="0 0 120 160" xmlns="http://www.w3.org/2000/svg" focusable="false">
      {/* Base */}
      <line x1="30" y1="150" x2="90" y2="150" />
      <line x1="38" y1="144" x2="82" y2="144" />
      <path d="M 48 144 Q 54 136 60 134 Q 66 136 72 144" />
      {/* Column */}
      <line x1="60" y1="134" x2="60" y2="34" />
      <line x1="56" y1="40" x2="64" y2="40" />
      {/* Finial */}
      <circle cx="60" cy="26" r="6" />
      <line x1="60" y1="20" x2="60" y2="14" />
      {/* Beam */}
      <path d="M 18 46 Q 60 38 102 46" />
      <circle cx="60" cy="42" r="2.5" />
      {/* Left pan */}
      <line x1="20" y1="46" x2="8" y2="92" />
      <line x1="20" y1="46" x2="32" y2="92" />
      <path d="M 4 92 Q 20 106 36 92 Z" />
      {/* Right pan */}
      <line x1="100" y1="46" x2="88" y2="92" />
      <line x1="100" y1="46" x2="112" y2="92" />
      <path d="M 84 92 Q 100 106 116 92 Z" />
    </svg>
  )
}

export default function Heritage({ reducedMotion }) {
  const sectionRef = useRef(null)
  const [revealed, setRevealed] = useState(0)
  const [drawn, setDrawn] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined
    if (reducedMotion || !('IntersectionObserver' in window)) return undefined

    let interval = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        setDrawn(true)
        interval = window.setInterval(() => {
          setRevealed((n) => {
            if (n + 1 >= WORDS.length) window.clearInterval(interval)
            return Math.min(n + 1, WORDS.length)
          })
        }, WORD_STEP_MS)
      },
      { threshold: 0.3 },
    )
    observer.observe(section)
    return () => {
      observer.disconnect()
      window.clearInterval(interval)
    }
  }, [reducedMotion])

  // Without animation the whole manifesto is shown at once.
  const staticView = reducedMotion || typeof IntersectionObserver === 'undefined'
  const shownWords = staticView ? WORDS.length : revealed
  const emblemDrawn = staticView || drawn

  return (
    <section className="heritage" ref={sectionRef} id="heritage" aria-labelledby="heritage-title">
      <h2 className="sr-only" id="heritage-title">
        Our heritage
      </h2>
      <div className={`heritage__emblem${emblemDrawn ? ' animate' : ''}`} aria-hidden="true">
        <ScalesEmblem />
      </div>

      <figure className="heritage__figure">
        <blockquote className="heritage__quote">
          <p>
            {WORDS.map((word, i) => (
              <span className={`heritage__quote-word${i < shownWords ? ' active' : ''}`} key={i}>
                {word}
              </span>
            ))}
          </p>
        </blockquote>
        <figcaption className="heritage__attribution">
          — {MANIFESTO.attribution}, {FIRM.name}
        </figcaption>
      </figure>
    </section>
  )
}
