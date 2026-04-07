import Section from '../components/Section'
import Container, { PageColumns } from '../components/Container'

const SKILLS = [
  'Product Design',
  'Design Systems',
  'Figma',
  'Illustration',
  'Service Design',
  'User Research',
  'AI Coding',
  'Tailwind CSS',
  'React',
  'Design Strategy',
  'Cursor',
]

const EXPERIENCE = [
  {
    role: 'Senior Product Designer',
    company: 'Native Instruments',
    period: 'Jul 2025 – Now',
  },
  {
    role: 'Senior UX Designer',
    company: 'Sky',
    period: 'Jun 2024 – Jul 2025',
  },
  {
    role: 'Product Designer',
    company: 'Bauer Media Group',
    period: 'Jan 2023 – Jun 2024',
  },
  {
    role: 'UX/UI Designer',
    company: 'Vidsy',
    period: 'May 2021 – Jan 2023',
  },
  {
    role: 'UX/UI Designer',
    company: 'Green Lemon Company',
    period: 'Apr 2020 – Apr 2021',
  },
]

const EDUCATION = [
  {
    degree: 'MSc in UX Design',
    institution: 'University of Brighton',
    period: '2019 – 2020',
  },
  {
    degree: 'BSc in Design and visual communication',
    institution: 'Polytechnic University of Turin',
    period: '2015 – 2018',
  },
]

const dividerWithinSection = 'my-sp-40 h-px bg-brand-accent opacity-90'
const dividerSectionLine = 'h-px bg-brand-accent opacity-90'

export default function About() {
  return (
    <>
      <section className="pt-[212px]">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 md:items-stretch gap-[44px] pb-[50px]">
            <div className="min-w-0 max-w-[600px]">
              <h2 className="font-heading text-h2 leading-h2 font-regular text-text-base">
                I'm a <span className="text-text-highlight">Senior Product Designer</span> specialised in{' '}
                <span className="text-text-highlight">end-to-end experiences</span> and{' '}
                <span className="text-text-highlight">product strategy</span> for media &amp; creative platforms.
              </h2>

              <div className={dividerWithinSection} />

              <p className="font-heading text-h2 leading-h2 font-regular text-text-base">
                I grew up in the <span className="text-text-highlight">Italian Alps</span>, surrounded by mountains and nature.
                After studying design and later doing an{' '}
                <span className="text-text-highlight">MSc in UX Design</span>, I lived
                in Sweden, Denmark, and eventually settled in the UK.
              </p>

              <div className={dividerWithinSection} />

              <p className="font-heading text-h2 leading-h2 font-regular text-text-base">
                I love designing, and I've recently taught myself{' '}
                <span className="text-text-highlight">AI coding</span>, which is how I built this website.
              </p>
              <p className="font-heading text-h2 leading-h2 font-regular text-text-base mt-sp-24">
                Outside of work, you'll find me drawing, climbing, crocheting, or
                playing the piano.
              </p>
            </div>

            {/* Sticky portrait: stays in view while the bio column scrolls (row height = text column). */}
            <div className="hidden md:block min-w-0">
              <div className="sticky top-[112px] flex justify-end">
                <div className="relative w-full max-w-[400px] max-h-[min(400px,calc(100vh-112px))] aspect-square rounded-rd-8 overflow-hidden shrink-0 bg-surface-bg-highlight">
                  <img
                    src="/Photos/68bcd563-b099-4eb4-8d18-d047178c1253.jpg"
                    alt="Martina Francone"
                    className="absolute inset-0 h-full w-full object-cover object-center scale-[1.08]"
                  />
                </div>
              </div>
            </div>

            <div className="md:hidden flex justify-center col-span-full pt-sp-24 pb-sp-24">
              <div className="relative w-full aspect-square max-w-[400px] rounded-rd-8 overflow-hidden bg-surface-bg-highlight">
                <img
                  src="/Photos/68bcd563-b099-4eb4-8d18-d047178c1253.jpg"
                  alt="Martina Francone"
                  className="absolute inset-0 h-full w-full object-cover object-center scale-[1.08]"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Container>
        <div className={`my-sp-40 ${dividerSectionLine}`} />
      </Container>

      <Container className="pb-[100px]">
        <Section className="!py-0 pt-[60px] !pb-0">
          <div className="flex flex-col gap-[100px]">

            <div>
              <Section.Header eyebrow="Expertise" title="Skills & tools" />
              <div className="flex flex-wrap gap-x-sp-8 gap-y-[24px]">
                {SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="px-sp-16 py-sp-8 rounded-rd-200 border border-border-primary type-body-sm text-text-highlight"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className={`${dividerSectionLine} shrink-0`} />

            <PageColumns>
              <div>
                <Section.Header eyebrow="Career" title="Experience" />
                <ol className="flex flex-col gap-sp-24">
                  {EXPERIENCE.map(({ role, company, period }) => (
                    <li key={`${company}-${period}`} className="flex flex-col gap-sp-8">
                      <p className="type-body-sm text-text-highlight opacity-60">{period}</p>
                      <p className="type-body-md text-text-base">{role}</p>
                      <p className="type-body-sm text-text-highlight">{company}</p>
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <Section.Header eyebrow="Education" title="Education" />
                <ol className="flex flex-col gap-sp-24">
                  {EDUCATION.map(({ degree, institution, period }) => (
                    <li key={institution} className="flex flex-col gap-sp-8">
                      <p className="type-body-sm text-text-highlight opacity-60">{period}</p>
                      <p className="type-body-md text-text-base">{degree}</p>
                      <p className="type-body-sm text-text-highlight">{institution}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </PageColumns>

          </div>
        </Section>
      </Container>
    </>
  )
}
