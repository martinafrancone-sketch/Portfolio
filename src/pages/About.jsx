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
    degree: 'BSc in Design and visual communication',
    institution: 'Polytechnic University of Turin',
    period: '2015 – 2018',
  },
]

// In-section copy: thin, low-contrast rule. Between major sections: thicker rule.
const dividerWithinSection = 'my-sp-40 h-px bg-text-base opacity-[0.12]'
const dividerSectionLine = 'h-[2px] bg-text-base opacity-30'

export default function About() {
  return (
    <>
      {/* ── Bio — same horizontal inset as below (md: 100px); copy column narrower for longer measure ── */}
      <section className="flex flex-col md:flex-row md:items-start px-[20px] md:px-[100px] pt-[212px]">

        <div className="flex-1 min-w-0 max-w-[600px] pb-[50px] pt-0">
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

        {/* Right — sticky image, top-aligned with the blue panel */}
        <div className="hidden md:flex md:sticky md:top-0 flex-1 min-w-0 items-start justify-end pt-0 md:pl-sp-40">
          <div className="w-full aspect-square max-w-[400px] rounded-rd-8 overflow-hidden shrink-0">
            <img
              src="/Photos/68bcd563-b099-4eb4-8d18-d047178c1253.jpg"
              alt="Martina Francone"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Mobile image — shown below text, not sticky */}
        <div className="md:hidden w-full flex items-center justify-center pt-sp-24 pb-sp-24">
          <div className="w-full aspect-square max-w-[400px] rounded-rd-8 overflow-hidden">
            <img
              src="/Photos/68bcd563-b099-4eb4-8d18-d047178c1253.jpg"
              alt="Martina Francone"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <div className="px-[20px] md:px-[100px]">
        <div className="mx-auto w-full max-w-[1200px]">
          <div className={`my-sp-40 ${dividerSectionLine}`} />
        </div>
      </div>

      {/* ── Skills / Experience / Education — 100px gap between each ─────────── */}
      <section className="pt-[60px] pb-[100px] px-[20px] md:px-[100px]">
        <div className="mx-auto w-full max-w-[1200px]">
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

            <div className={`${dividerSectionLine} shrink-0`} />

            {/* Experience + Education — side by side on md+ */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-[100px]">

              {/* Experience */}
              <div>
                <Section.Header eyebrow="Career" title="Experience" />
                <ol className="flex flex-col gap-sp-24">
                  {EXPERIENCE.map(({ role, company, period }) => (
                    <li key={`${company}-${period}`} className="flex flex-col gap-sp-8">
                      <p className="type-body-sm text-text-highlight opacity-60">{period}</p>
                      <h3 className="type-h3 text-text-base">{role}</h3>
                      <p className="type-body-sm text-text-highlight">{company}</p>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Education */}
              <div>
                <Section.Header eyebrow="Education" title="Education" />
                <ol className="flex flex-col gap-sp-24">
                  {EDUCATION.map(({ degree, institution, period }) => (
                    <li key={institution} className="flex flex-col gap-sp-8">
                      <p className="type-body-sm text-text-highlight opacity-60">{period}</p>
                      <h3 className="type-h3 text-text-base">{degree}</h3>
                      <p className="type-body-sm text-text-highlight">{institution}</p>
                    </li>
                  ))}
                </ol>
              </div>

            </div>

          </div>
        </div>
      </section>
    </>
  )
}
