import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { FIRM } from '../content'

const text = FIRM.motto.toUpperCase()

/**
 * Split-panel intro. The motto fills with copper as `progress` rises; when
 * `done`, the two marble panels slide apart to reveal the page.
 */
export default function Preloader({ progress, done }) {
  const containerRef = useRef(null)
  const leftPanelRef = useRef(null)
  const rightPanelRef = useRef(null)
  const textLeftRef = useRef(null)
  const textRightRef = useRef(null)

  useEffect(() => {
    if (!textLeftRef.current || !textRightRef.current) return
    const spansLeft = textLeftRef.current.children
    const spansRight = textRightRef.current.children
    const filled = Math.floor((progress / 100) * text.length)
    for (let i = 0; i < text.length; i++) {
      const color = i < filled ? '#B87333' : '#2A2A2A'
      gsap.to([spansLeft[i], spansRight[i]], { color, duration: 0.3, overwrite: 'auto' })
    }
  }, [progress])

  useEffect(() => {
    if (!done) return undefined
    const tl = gsap.timeline()
    tl.to([leftPanelRef.current, rightPanelRef.current], {
      xPercent: (i) => (i === 0 ? -100 : 100),
      duration: 1.4,
      ease: 'power4.inOut',
      delay: 0.15,
    })
    tl.set(containerRef.current, { display: 'none' })
    return () => tl.kill()
  }, [done])

  const renderText = (ref, left) => (
    <div ref={ref} className="preloader-split__motto" style={{ left }} aria-hidden="true">
      {text.split('').map((char, index) => (
        <span key={index}>{char === ' ' ? ' ' : char}</span>
      ))}
    </div>
  )

  return (
    <div
      ref={containerRef}
      className="preloader-split"
      style={{ pointerEvents: done ? 'none' : 'all' }}
      role="status"
      aria-live="polite"
    >
      <span className="sr-only">{done ? 'Loaded' : `Loading ${FIRM.name}…`}</span>
      <div ref={leftPanelRef} className="preloader-split__panel preloader-split__panel--left">
        <img className="preloader-split__marble" src="/images/dark_marble.webp" alt="" style={{ left: 0 }} />
        {renderText(textLeftRef, '50vw')}
      </div>
      <div ref={rightPanelRef} className="preloader-split__panel preloader-split__panel--right">
        <img className="preloader-split__marble" src="/images/dark_marble.webp" alt="" style={{ left: '-50vw' }} />
        {renderText(textRightRef, '0')}
      </div>
    </div>
  )
}
