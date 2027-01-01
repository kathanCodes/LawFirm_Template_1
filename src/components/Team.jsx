import { useRef } from 'react'
import { ATTORNEYS } from '../content'
import useReveal from '../hooks/useReveal'

export default function Team() {
  const sectionRef = useRef(null)
  useReveal(sectionRef, 0.1)

  return (
    <section className="team" ref={sectionRef} id="team" aria-labelledby="team-title">
      <div className="team__header reveal">
        <p className="team__label">Leadership</p>
        <h2 className="team__title" id="team-title">
          The Minds Behind the Mandate
        </h2>
      </div>

      <ul className="team__grid">
        {ATTORNEYS.map((a, i) => (
          <li className="team__card reveal" key={a.name} style={{ transitionDelay: `${i * 0.15}s` }}>
            <img
              className="team__card-img"
              src={a.image}
              alt={`Portrait of ${a.name}`}
              width="800"
              height="800"
              loading="lazy"
              decoding="async"
            />
            <div className="team__card-info">
              <h3 className="team__card-name">{a.name}</h3>
              <p className="team__card-title">{a.title}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
