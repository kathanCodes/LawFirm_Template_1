import { FORUMS } from '../content'

/** Forums the firm appears before (stated as fact, not as endorsements). */
export default function TrustBar() {
  return (
    <section className="trust-bar" aria-labelledby="trust-bar-title">
      <h2 className="trust-bar__title" id="trust-bar-title">
        Appearing before
      </h2>
      <ul className="trust-bar__inner">
        {FORUMS.map((item) => (
          <li className="trust-bar__item" key={item}>
            {item}
          </li>
        ))}
      </ul>
    </section>
  )
}
