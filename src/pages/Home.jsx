import { Link } from 'react-router-dom'
import Button from '../components/Button'
import Card from '../components/Card'
import Container from '../components/Container'
import Section from '../components/Section'

// ── Placeholder project data ─────────────────────────────────────────────────
const FEATURED_PROJECTS = [
  {
    id: 1,
    title: 'Brand Identity',
    description: 'Visual language and design system for a fintech startup.',
    tag: 'Design',
    to: '/design',
  },
  {
    id: 2,
    title: 'Editorial Illustration',
    description: 'Series of illustrated covers for a digital magazine.',
    tag: 'Illustration',
    to: '/illustration',
  },
  {
    id: 3,
    title: 'Product UI',
    description: 'End-to-end interface design for a SaaS dashboard.',
    tag: 'Design',
    to: '/design',
  },
]

export default function Home() {
  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="min-h-screen flex items-center border-b border-border-primary">
        <Container>
          <div className="flex flex-col gap-sp-24 max-w-[800px] pt-[120px]">
            <span className="type-body-sm text-text-highlight uppercase tracking-widest">
              Product Designer & Illustrator
            </span>
            <h1 className="type-h1 text-text-base">
              Crafting experiences that feel as good as they look.
            </h1>
            <p className="type-body-lg text-text-highlight max-w-[55ch]">
              I design thoughtful digital products and expressive illustrations
              rooted in a strong visual system.
            </p>
            <div className="flex flex-wrap items-center gap-sp-16 pt-sp-8">
              <Button as={Link} to="/design" size="md" variant="primary">
                View Design Work
              </Button>
              <Button as={Link} to="/about" size="md" variant="ghost">
                About Me
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Featured work ─────────────────────────────────────────────────── */}
      <Section id="featured">
        <Container>
          <Section.Header
            eyebrow="Selected Work"
            title="Featured Projects"
            description="A curated selection of design and illustration projects."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-sp-24">
            {FEATURED_PROJECTS.map((project) => (
              <Card key={project.id}>
                <Card.Image alt={project.title} />
                <div className="flex flex-col gap-sp-8">
                  <Card.Tag>{project.tag}</Card.Tag>
                  <Card.Title>{project.title}</Card.Title>
                  <Card.Body>{project.description}</Card.Body>
                </div>
                <Card.Footer>
                  <Button as={Link} to={project.to} size="sm" variant="ghost">
                    View Project →
                  </Button>
                </Card.Footer>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* ── Design system showcase ─────────────────────────────────────────── */}
      <Section id="design-system" className="border-t border-border-primary">
        <Container>
          <Section.Header
            eyebrow="Design System"
            title="Token Showcase"
            description="Colour, typography and spacing tokens from the Figma design system, live in the UI."
          />

          {/* Colour swatches */}
          <div className="flex flex-col gap-sp-32">
            <div>
              <p className="type-body-sm text-text-highlight mb-sp-16 uppercase tracking-widest">
                Colour Tokens
              </p>
              <div className="flex flex-wrap gap-sp-16">
                {[
                  { label: 'white/100', bg: 'bg-white-100', text: '#E1E1E1' },
                  { label: 'blue/100', bg: 'bg-blue-100', text: '#131946' },
                  { label: 'blue/200', bg: 'bg-blue-200', text: '#BBC6CE' },
                  { label: 'black/100', bg: 'bg-black-100', text: '#161616' },
                  { label: 'black/200', bg: 'bg-black-200', text: '#0A0809' },
                ].map(({ label, bg, text }) => (
                  <div key={label} className="flex flex-col gap-sp-8">
                    <div
                      className={`w-[80px] h-[80px] rounded-rd-8 border border-border-primary ${bg}`}
                    />
                    <span className="type-body-sm text-text-highlight">{label}</span>
                    <span className="type-body-sm text-text-highlight opacity-60">{text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Typography scale */}
            <div>
              <p className="type-body-sm text-text-highlight mb-sp-16 uppercase tracking-widest">
                Typography Scale
              </p>
              <div className="flex flex-col gap-sp-16 border-l border-border-primary pl-sp-24">
                <p className="type-h1 text-text-base">H1 — Dela Gothic / 40px</p>
                <p className="type-h2 text-text-base">H2 — Dela Gothic / 32px</p>
                <p className="type-h3 text-text-base">H3 — Dela Gothic / 28px</p>
                <p className="type-body-lg text-text-highlight">Body LG — Roboto / 24px</p>
                <p className="type-body-md text-text-highlight">Body MD — Roboto / 20px</p>
                <p className="type-body-sm text-text-highlight">Body SM — Roboto / 16px</p>
              </div>
            </div>

            {/* Button variants */}
            <div>
              <p className="type-body-sm text-text-highlight mb-sp-16 uppercase tracking-widest">
                Button Variants
              </p>
              <div className="flex flex-wrap gap-sp-16">
                <Button variant="primary">Primary</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="dark">Dark</Button>
                <Button variant="primary" size="sm">Small</Button>
                <Button variant="primary" size="lg">Large</Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}
