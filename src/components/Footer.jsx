import Container from './Container'

const LINKS = [
  { href: 'https://linkedin.com', label: 'LinkedIn' },
  { href: 'https://github.com', label: 'GitHub' },
  { href: 'mailto:hello@example.com', label: 'Email' },
]

export default function Footer() {
  return (
    <footer className="border-t border-border-primary bg-surface-bg-base py-sp-40">
      <Container>
        <div className="flex flex-col md:flex-row items-center justify-between gap-sp-16">
          <p className="type-body-sm text-text-highlight">
            &copy; {new Date().getFullYear()} Martina Francone. All rights reserved.
          </p>
          <ul className="flex items-center gap-sp-24">
            {LINKS.map(({ href, label }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="type-body-sm text-text-highlight hover:text-text-base transition-colors duration-200"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  )
}
