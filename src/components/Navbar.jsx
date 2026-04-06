import { NavLink } from 'react-router-dom'
import { LINK_BUTTON_BASE, BUTTON_VARIANTS } from './Button'

const NAV_LINKS = [
  { to: '/design', label: 'Design' },
  { to: '/illustration', label: 'Illustration' },
  { to: '/about', label: 'About' },
]

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface-bg-base">
      <nav className="flex flex-col items-center gap-[24px] py-sp-16">
        {/* Row 1 — wordmark / logo */}
        <NavLink
          to="/"
          className="text-center outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface-bg-base rounded-rd-4"
        >
          <h2 className="font-body text-h3 leading-h3 font-semibold text-brand-accent">
            Martina Francone
          </h2>
        </NavLink>

        {/* Row 2 — navigation items as buttons */}
        <ul className="flex items-center gap-[50px]">
          {NAV_LINKS.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  [
                    LINK_BUTTON_BASE,
                    isActive ? BUTTON_VARIANTS['link-selected'] : BUTTON_VARIANTS['link-deselected'],
                  ].join(' ')
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
