import { useRef } from 'react'
import { PRACTICES } from '../content'
import useReveal from '../hooks/useReveal'

export default function PracticeAreas() {
  const sectionRef = useRef(null)
  useReveal(sectionRef)

  return (
    <section className="practice" ref={sectionRef} id="practice-areas" aria-labelledby="practice-title">
      {/* "Shadow of equity": an abstract balance that sways gently (CSS animation). */}
      <div className="practice__shadow" aria-hidden="true">
        <div className="practice__shadow-scale" />
        <div className="practice__shadow-arm" />
        <div className="practice__shadow-pan-left" />
        <div className="practice__shadow-pan-right" />
      </div>

      <div className="practice__header reveal">
        <p className="practice__label">Areas of Expertise</p>
        <h2 className="practice__title" id="practice-title">
          Precision Across Every Domain of Law
        </h2>
      </div>

      <ul className="practice__grid">
        {PRACTICES.map((p, i) => (
          <li className="practice__card reveal" key={p.title} style={{ transitionDelay: `${i * 0.15}s` }}>
            <div className="practice__card-image" style={{ backgroundImage: `url(${p.image})` }} aria-hidden="true" />
            <div className="practice__card-overlay" aria-hidden="true" />
            <div className="practice__card-content">
              <p className="practice__card-number" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </p>
              <h3 className="practice__card-title">{p.title}</h3>
              <p className="practice__card-desc">{p.desc}</p>
              <a className="practice__card-link" href="#contact">
                Consult a partner<span className="sr-only"> about {p.title}</span> <span aria-hidden="true">→</span>
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
