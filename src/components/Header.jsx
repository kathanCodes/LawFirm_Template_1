import { useCallback, useEffect, useState } from 'react'
import { FIRM, MENU_CATEGORIES, NAV } from '../content'
import useDialog from '../hooks/useDialog'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = useCallback(() => setMenuOpen(false), [])
  const menuRef = useDialog(menuOpen, closeMenu)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header className={`header${scrolled ? ' scrolled' : ''}`}>
        <a className="header__logo" href="#top">
          {FIRM.monogram}
          <span className="sr-only"> — {FIRM.name}, back to top</span>
        </a>
        <nav className="header__nav" aria-label="Primary">
          {NAV.map((item) =>
            item.menu ? (
              <button
                key={item.label}
                type="button"
                className="header__nav-link"
                aria-haspopup="dialog"
                aria-expanded={menuOpen}
                aria-controls="mega-menu"
                onClick={() => setMenuOpen(true)}
              >
                {item.label}
              </button>
            ) : (
              <a key={item.label} className="header__nav-link" href={item.href}>
                {item.label}
              </a>
            ),
          )}
          <a className="header__cta" href="#contact">
            Schedule Consultation
          </a>
        </nav>
        <button
          type="button"
          className="header__menu-toggle"
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
          aria-controls="mega-menu"
          onClick={() => setMenuOpen(true)}
        >
          <span aria-hidden="true" className="header__menu-icon" />
          Menu
        </button>
      </header>

      <div
        className={`mega-menu${menuOpen ? ' open' : ''}`}
        id="mega-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        hidden={!menuOpen}
        ref={menuRef}
      >
        <button type="button" className="mega-menu__close" onClick={closeMenu} data-autofocus>
          <span aria-hidden="true">✕</span>
          <span className="sr-only">Close menu</span>
        </button>
        <div className="mega-menu__grid">
          {MENU_CATEGORIES.map((cat) => (
            <div className="mega-menu__category" key={cat.title}>
              <h2>{cat.title}</h2>
              <ul>
                {cat.links.map((link) => {
                  const { label, href } = typeof link === 'string' ? { label: link, href: '#practice-areas' } : link
                  return (
                    <li key={label}>
                      <a className="mega-menu__link" href={href} onClick={closeMenu}>
                        {label}
                        <span aria-hidden="true">→</span>
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
        <a className="mega-menu__cta" href="#contact" onClick={closeMenu}>
          Schedule Consultation
        </a>
      </div>
    </>
  )
}
