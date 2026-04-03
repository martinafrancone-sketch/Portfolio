import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import Container from './Container'

const NAV_LINKS = [
  { to: '/design', label: 'Design' },
  { to: '/illustration', label: 'Illustration' },
  { to: '/about', label: 'About' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const linkClass = 'font-body text-body-md text-text-base transition-colors duration-200 hover:text-text-highlight'

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface-bg-base border-b border-border-primary">
      <Container>
        <nav className="flex flex-col items-center justify-center gap-sp-8 py-sp-16 md:flex-row md:gap-sp-40 md:h-[80px] md:py-0">
          {/* Wordmark — links to Home */}
          <NavLink
            to="/"
            className="font-heading text-h2 text-text-highlight leading-none"
          >
            Martina Francone
          </NavLink>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-sp-32">
            {NAV_LINKS.map(({ to, label }) => (
              <li key={to}>
                <NavLink to={to} className={linkClass}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Mobile hamburger */}
          <button
            className="md:hidden absolute right-sp-24 top-sp-16 flex flex-col gap-[5px] p-sp-8 text-text-base"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span
              className={[
                'block w-[22px] h-[2px] bg-current transition-transform duration-200',
                open && 'translate-y-[7px] rotate-45',
              ]
                .filter(Boolean)
                .join(' ')}
            />
            <span
              className={[
                'block w-[22px] h-[2px] bg-current transition-opacity duration-200',
                open && 'opacity-0',
              ]
                .filter(Boolean)
                .join(' ')}
            />
            <span
              className={[
                'block w-[22px] h-[2px] bg-current transition-transform duration-200',
                open && '-translate-y-[7px] -rotate-45',
              ]
                .filter(Boolean)
                .join(' ')}
            />
          </button>
        </nav>

        {/* Mobile dropdown */}
        {open && (
          <ul className="md:hidden flex flex-col items-center border-t border-border-primary py-sp-16 gap-sp-16">
            {NAV_LINKS.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  className={linkClass}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </header>
  )
}
