import Container from '../components/Container'
import Section from '../components/Section'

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
    degree: 'Design & Visual Communication',
    institution: 'Polytechnic University of Turin',
    period: '2015 – 2018',
  },
]

export default function About() {
  return (
    <>
      {/* ── Bio — full-bleed two-column: blue scrollable left, sticky image right ── */}
      <section className="flex flex-col md:flex-row md:items-start">

        {/* Left — transparent outer provides 100px gap below navbar;
                  inner blue panel wraps text with 50px padding all around */}
        <div className="flex-1 pt-[212px]">
          <div className="bg-blue-100 p-[50px]">
            {/* Paragraph 1 — main statement */}
            <h2 className="font-heading text-h2 leading-h2 font-regular text-text-base">
              I'm a senior product designer specialised in end-to-end experiences
              and product strategy for media &amp; creative platforms.
            </h2>

            {/* Divider */}
            <div className="my-sp-40 h-px bg-text-base opacity-20" />

            {/* Paragraph 2 */}
            <p className="font-heading text-h2 leading-h2 font-regular text-text-base">
              I grew up in the Italian Alps, surrounded by mountains and nature.
              After studying design and later doing an MSc in UX Design, I lived
              in Sweden, Denmark, and eventually settled in the UK.
            </p>

            {/* Divider */}
            <div className="my-sp-40 h-px bg-text-base opacity-20" />

            {/* Paragraph 3 */}
            <p className="font-heading text-h2 leading-h2 font-regular text-text-base">
              I love designing, and I've recently taught myself to code and
              experiment with AI coding.
            </p>
            <p className="font-heading text-h2 leading-h2 font-regular text-text-base mt-sp-24">
              Outside of work, you'll find me drawing, climbing, crocheting, or
              playing the piano.
            </p>
          </div>
        </div>

        {/* Right — sticky image, top-aligned with the blue panel */}
        <div className="hidden md:flex md:sticky md:top-0 w-[45%] shrink-0 items-start justify-center pt-[212px] pr-sp-40">
          <div className="w-full aspect-square max-w-[400px] rounded-rd-8 bg-surface-bg-highlight border border-border-primary flex items-center justify-center">
            <span className="type-h1 text-text-highlight opacity-30">MF</span>
          </div>
        </div>

        {/* Mobile image — shown below text, not sticky */}
        <div className="md:hidden w-full flex items-center justify-center p-sp-24">
          <div className="w-full aspect-square max-w-[400px] rounded-rd-8 bg-surface-bg-highlight border border-border-primary flex items-center justify-center">
            <span className="type-h1 text-text-highlight opacity-30">MF</span>
          </div>
        </div>
      </section>

      {/* ── Skills / Experience / Education — 100px gap between each ─────────── */}
      <section className="py-[100px]">
        <Container>
          <div className="flex flex-col gap-[100px]">

            {/* Skills & tools */}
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

            {/* Experience */}
            <div>
              <Section.Header eyebrow="Career" title="Experience" />
              <ol className="flex flex-col">
                {EXPERIENCE.map(({ role, company, period }) => (
                  <li key={`${company}-${period}`} className="py-sp-24 flex flex-col md:flex-row gap-sp-16 md:gap-sp-40">
                    <div className="md:w-[200px] shrink-0">
                      <p className="type-body-sm text-text-highlight opacity-60">{period}</p>
                    </div>
                    <div className="flex flex-col gap-sp-8">
                      <h3 className="type-h3 text-text-base">{role}</h3>
                      <p className="type-body-sm text-text-highlight">{company}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Education */}
            <div>
              <Section.Header eyebrow="Education" title="Education" />
              <ol className="flex flex-col">
                {EDUCATION.map(({ degree, institution, period }) => (
                  <li key={institution} className="py-sp-24 flex flex-col md:flex-row gap-sp-16 md:gap-sp-40">
                    <div className="md:w-[200px] shrink-0">
                      <p className="type-body-sm text-text-highlight opacity-60">{period}</p>
                    </div>
                    <div className="flex flex-col gap-sp-8">
                      <h3 className="type-h3 text-text-base">{degree}</h3>
                      <p className="type-body-sm text-text-highlight">{institution}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

          </div>
        </Container>
      </section>
    </>
  )
}
