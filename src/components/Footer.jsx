import Container from './Container'

const LINKS = [
  { href: 'https://www.linkedin.com/in/martinafrancone/', label: 'LinkedIn', external: true },
  { href: 'mailto:malva.martinafrancone@gmail.com', label: 'Email', external: false },
  { href: 'https://www.instagram.com/martina.francone', label: 'Instagram', external: true },
]

export default function Footer() {
  return (
    <footer className="border-t border-border-primary bg-surface-bg-base py-sp-40">
      <Container>
        <div className="flex flex-col md:flex-row items-center justify-between gap-sp-24">
          {/* Left */}
          <h3 className="type-h3 text-brand-accent">Let's work together</h3>

          {/* Right — copyright + links in one row */}
          <div className="flex items-center gap-sp-24">
            <p className="type-body-sm text-text-highlight">
              &copy; {new Date().getFullYear()}{' '}
              <span className="font-heading font-regular">Martina Francone</span>
            </p>
            {LINKS.map(({ href, label, external }) => (
              <a
                key={label}
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="type-body-sm text-text-highlight hover:text-text-base transition-colors duration-200"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  )
}
