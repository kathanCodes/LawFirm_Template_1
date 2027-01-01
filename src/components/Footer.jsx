import { DISCLAIMER, FIRM, OFFICES, PRACTICES } from '../content'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div>
          <p className="footer__brand">{FIRM.name}</p>
          <p className="footer__tagline">{FIRM.summary}</p>
        </div>

        <nav className="footer__col" aria-label="Practice areas">
          <h2>Practice</h2>
          {PRACTICES.map((p) => (
            <a key={p.title} href="#practice-areas">
              {p.title}
            </a>
          ))}
        </nav>

        <nav className="footer__col" aria-label="Firm">
          <h2>Firm</h2>
          <a href="#heritage">Our Heritage</a>
          <a href="#team">Leadership</a>
          <a href="#contact">Consultation</a>
        </nav>

        <div className="footer__col">
          <h2>Contact</h2>
          <address>
            {OFFICES.map((o) => (
              <span key={o.city}>
                {o.city}
                {o.note === 'Headquarters' ? ' — HQ' : ''}
              </span>
            ))}
            <a href={`mailto:${FIRM.email}`}>{FIRM.email}</a>
            <a href={`tel:${FIRM.phoneHref}`}>{FIRM.phone}</a>
          </address>
        </div>
      </div>

      <div className="footer__bottom">
        <span>
          © {year} {FIRM.name}. All rights reserved.
        </span>
        <span>{FIRM.enrolment}</span>
      </div>
      <p className="footer__note">
        Nothing on this website is legal advice or a solicitation of work. {DISCLAIMER.templateNote}
      </p>
    </footer>
  )
}
