import Button from '../components/Button'
import Container from '../components/Container'
import Section from '../components/Section'

const SKILLS = [
  'Product Design',
  'Design Systems',
  'Figma',
  'Illustration',
  'Prototyping',
  'User Research',
  'Tailwind CSS',
  'React',
]

const EXPERIENCE = [
  {
    role: 'Senior Product Designer',
    company: 'Studio Name',
    period: '2022 – Present',
    description:
      'Leading design on core product, establishing design system foundations, and collaborating with engineering.',
  },
  {
    role: 'Product Designer',
    company: 'Agency Name',
    period: '2020 – 2022',
    description:
      'End-to-end design for client projects spanning fintech, e-commerce, and health-tech.',
  },
  {
    role: 'Junior Designer',
    company: 'Studio Name',
    period: '2018 – 2020',
    description:
      'Visual design, brand identity work, and illustration for print and digital media.',
  },
]

export default function About() {
  return (
    <>
      {/* Bio section */}
      <section className="pt-[120px] border-b border-border-primary py-80">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-sp-40 items-start">
            {/* Text */}
            <div className="flex flex-col gap-sp-24">
              <span className="type-body-sm text-text-highlight uppercase tracking-widest">
                About
              </span>
              <h1 className="type-h1 text-text-base">
                Hi, I'm Martina.
              </h1>
              <p className="type-body-lg text-text-highlight">
                I'm a product designer and illustrator based in Milan, Italy. I
                create thoughtful digital products and expressive visual work
                grounded in strong systems thinking.
              </p>
              <p className="type-body-md text-text-highlight">
                I care deeply about craft — from pixel-perfect interfaces to
                hand-drawn illustration. My work lives at the intersection of
                logic and aesthetics.
              </p>
              <div className="flex flex-wrap gap-sp-16 pt-sp-8">
                <Button
                  as="a"
                  href="mailto:hello@martinafrancone.com"
                  variant="primary"
                  size="md"
                >
                  Get in Touch
                </Button>
                <Button
                  as="a"
                  href="/cv.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="ghost"
                  size="md"
                >
                  Download CV
                </Button>
              </div>
            </div>

            {/* Avatar placeholder */}
            <div className="w-full aspect-square max-w-[400px] rounded-rd-8 bg-surface-bg-highlight border border-border-primary flex items-center justify-center">
              <span className="type-h1 text-text-highlight opacity-30">MF</span>
            </div>
          </div>
        </Container>
      </section>

      {/* Skills */}
      <Section className="border-b border-border-primary">
        <Container>
          <Section.Header eyebrow="Expertise" title="Skills & Tools" />
          <div className="flex flex-wrap gap-sp-8">
            {SKILLS.map((skill) => (
              <span
                key={skill}
                className="px-sp-16 py-sp-8 rounded-rd-200 border border-border-primary type-body-sm text-text-highlight"
              >
                {skill}
              </span>
            ))}
          </div>
        </Container>
      </Section>

      {/* Experience */}
      <Section>
        <Container>
          <Section.Header eyebrow="Career" title="Experience" />
          <ol className="flex flex-col divide-y divide-border-primary border-y border-border-primary">
            {EXPERIENCE.map(({ role, company, period, description }) => (
              <li key={role} className="py-sp-32 flex flex-col md:flex-row gap-sp-16 md:gap-sp-40">
                <div className="md:w-[200px] shrink-0">
                  <p className="type-body-sm text-text-highlight opacity-60">{period}</p>
                </div>
                <div className="flex flex-col gap-sp-8">
                  <h3 className="type-h3 text-text-base">{role}</h3>
                  <p className="type-body-sm text-text-highlight">{company}</p>
                  <p className="type-body-sm text-text-highlight opacity-80">{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </Section>
    </>
  )
}
