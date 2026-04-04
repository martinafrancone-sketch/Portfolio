import { Link } from 'react-router-dom'
import Button from '../../components/Button'
import Container from '../../components/Container'

// ── Meta ─────────────────────────────────────────────────────────────────────
const META = [
  { label: 'Company',  value: 'Native Instruments' },
  { label: 'Role',     value: 'Senior Product Designer' },
  { label: 'Timeline', value: 'Jul 2025 – Present' },
  { label: 'Type',     value: 'Information architecture, Product strategy, UX design' },
]

const METRICS = [
  { value: '+650k', label: 'Platform users' },
  { value: '40%',   label: 'Improvement in navigation task success' },
  { value: '200+',  label: 'Platform pages audited' },
]

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'IA audit & heuristic review',
    body: 'I began with a comprehensive information architecture audit of the existing platform — mapping 200+ pages, cataloguing all navigation patterns, and running a heuristic evaluation against Nielsen\'s 10 usability principles. This uncovered significant structural inconsistencies inherited from years of incremental product additions.',
  },
  {
    step: '02',
    title: 'User research & mental model mapping',
    body: 'I ran qualitative interviews with 30 users across three distinct segments: beginners discovering music production for the first time, intermediate users building their setups, and professional producers using NI tools daily in live and studio contexts. Each segment had fundamentally different mental models of the platform.',
  },
  {
    step: '03',
    title: 'Card sorting & taxonomy validation',
    body: 'I designed and ran both open and closed card sorting sessions with 45 participants. The results challenged many assumptions baked into the existing navigation — most notably, users organised content around their workflow and use case, not NI\'s product taxonomy.',
  },
  {
    step: '04',
    title: 'Tree testing the new structure',
    body: 'Using the insights from card sorting, I proposed a new IA structured around user goals and workflows. I validated this with tree testing (Optimal Workshop), measuring task success rates and directness scores across 12 representative tasks for each user segment.',
  },
  {
    step: '05',
    title: 'Homepage concept design',
    body: 'With a validated IA in place, I developed a new homepage concept designed to serve all three user segments from a single entry point. The design uses progressive disclosure and personalisation signals to surface the right content at the right time, without fragmenting the experience.',
  },
  {
    step: '06',
    title: 'Stakeholder alignment & roadmap',
    body: 'I presented the new IA and homepage concept to a cross-functional leadership group spanning product, engineering, marketing, and brand. The proposal is now shaping the platform\'s Q3/Q4 2025 development roadmap.',
  },
]

const DELIVERABLES = [
  'Full IA audit report with annotated findings',
  'Card sorting study (45 participants, 3 user segments)',
  'Tree testing validation report',
  'Restructured platform IA — new navigation taxonomy',
  'Homepage UX concept — wireframes and high-fidelity prototype',
  'User mental model maps across 3 segments',
  'Presentation for cross-functional leadership alignment',
]

// ── Component ─────────────────────────────────────────────────────────────────

function SectionLabel({ children }) {
  return (
    <p className="type-body-sm text-text-highlight tracking-widest mb-[50px]">
      {children}
    </p>
  )
}

function Divider() {
  return <div className="h-px bg-border-primary opacity-40 my-sp-40" />
}

export default function NativeInstruments() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────────────── */}
      <section className="pt-[212px] pb-[100px] px-[100px]">
        <Container>
          <div className="flex flex-col gap-sp-24 max-w-[800px]">
            <p className="type-body-sm text-text-highlight">Native Instruments · Senior Product Designer · Jul 2025 – Present</p>
            <h2 className="font-heading text-h2 leading-h2 font-regular text-text-base">
              This is how I redesigned a platform used by +650,000 users
            </h2>
          </div>
        </Container>
      </section>

      {/* ── Full-width case study image ───────────────────────────────────────── */}
      <div className="w-full overflow-hidden">
        <img
          src="/images/case-study-ni.png"
          alt="Native Instruments case study — platform IA and homepage redesign"
          className="w-full h-auto object-cover"
        />
      </div>

      {/* ── Meta strip ───────────────────────────────────────────────────────── */}
      <section className="py-[100px] border-b border-border-primary">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-sp-40">
            {META.map(({ label, value }) => (
              <div key={label} className="flex flex-col gap-sp-8">
                <p className="type-body-sm text-text-highlight">{label}</p>
                <p className="type-body-md text-text-base">{value}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Metrics ──────────────────────────────────────────────────────────── */}
      <section className="py-[100px] border-b border-border-primary">
        <Container>
          <SectionLabel>Impact</SectionLabel>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-sp-40">
            {METRICS.map(({ value, label }) => (
              <div key={label} className="flex flex-col gap-sp-8">
                <p className="font-heading text-h2 leading-h2 font-regular text-text-highlight">{value}</p>
                <p className="type-body-sm text-text-base">{label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Overview ─────────────────────────────────────────────────────────── */}
      <section className="py-[100px] border-b border-border-primary">
        <Container>
          <div className="flex flex-col md:flex-row gap-sp-40 md:gap-[80px]">
            <div className="md:w-[30%] shrink-0">
              <SectionLabel>Overview</SectionLabel>
            </div>
            <div className="flex flex-col gap-sp-24">
              <p className="type-body-md text-text-base">
                At Native Instruments, I joined as Senior Product Designer with responsibility for
                the IA redesign and new homepage concept for NI's flagship platform — the central hub
                used by 650,000+ music producers, DJs, and sound designers worldwide.
              </p>
              <p className="type-body-md text-text-base">
                Native Instruments has grown from a pioneering software company into a complex ecosystem
                of hardware, software, and online services. That growth created navigational complexity
                that was increasingly at odds with the expectations of both new and experienced users.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Challenge ────────────────────────────────────────────────────────── */}
      <section className="py-[100px] border-b border-border-primary">
        <Container>
          <div className="flex flex-col md:flex-row gap-sp-40 md:gap-[80px]">
            <div className="md:w-[30%] shrink-0">
              <SectionLabel>The challenge</SectionLabel>
            </div>
            <div className="flex flex-col gap-sp-24">
              <p className="type-body-md text-text-base">
                The existing platform IA had grown organically over years, resulting in a fragmented
                structure that reflected NI's internal product taxonomy rather than users' mental models.
                Navigation comprehension was particularly poor for new users, who struggled to map
                between the hardware they owned and the software they needed.
              </p>
              <p className="type-body-md text-text-base">
                The challenge was to create a structure that could serve three fundamentally different
                user segments — from curious beginners to seasoned professionals with deeply established
                workflows — without creating three separate experiences.
              </p>
              <div className="mt-sp-16 p-sp-40 bg-surface-bg-highlight rounded-rd-8 border border-border-primary">
                <p className="type-body-md text-text-highlight italic">
                  "I know what I need, but I can never find where to get it."
                </p>
                <p className="type-body-sm text-text-highlight mt-sp-16">— Professional producer, card sorting participant</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Process ──────────────────────────────────────────────────────────── */}
      <section className="py-[100px] border-b border-border-primary">
        <Container>
          <SectionLabel>My process</SectionLabel>
          <div className="flex flex-col gap-sp-40">
            {PROCESS_STEPS.map(({ step, title, body }, idx) => (
              <div key={step}>
                {idx > 0 && <Divider />}
                <div className="flex flex-col md:flex-row gap-sp-24 md:gap-sp-40">
                  <div className="md:w-[120px] shrink-0">
                    <p className="font-heading text-h3 leading-h3 font-regular text-text-highlight opacity-40">
                      {step}
                    </p>
                  </div>
                  <div className="flex flex-col gap-sp-16">
                    <h3 className="type-h3 text-text-base">{title}</h3>
                    <p className="type-body-md text-text-highlight">{body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Image grid ───────────────────────────────────────────────────────── */}
      <section className="py-[100px] border-b border-border-primary">
        <Container>
          <SectionLabel>Design work</SectionLabel>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-sp-24">
            {[
              'IA audit — existing structure',
              'New IA — restructured taxonomy',
              'Homepage concept — wireframe',
              'Homepage concept — high fidelity',
            ].map((label) => (
              <div
                key={label}
                className="aspect-video rounded-rd-8 bg-surface-bg-highlight border border-border-primary flex items-center justify-center"
              >
                <span className="type-body-sm text-text-highlight opacity-40">{label}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Deliverables ─────────────────────────────────────────────────────── */}
      <section className="py-[100px] border-b border-border-primary">
        <Container>
          <div className="flex flex-col md:flex-row gap-sp-40 md:gap-[80px]">
            <div className="md:w-[30%] shrink-0">
              <SectionLabel>Key deliverables</SectionLabel>
            </div>
            <ul className="flex flex-col gap-sp-16">
              {DELIVERABLES.map((item) => (
                <li key={item} className="flex items-start gap-sp-16">
                  <span className="type-body-sm text-text-highlight mt-1 shrink-0">—</span>
                  <p className="type-body-md text-text-base">{item}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* ── Navigation ───────────────────────────────────────────────────────── */}
      <section className="py-[100px]">
        <Container>
          <div className="flex flex-col md:flex-row items-center justify-between gap-sp-24">
            <Button as={Link} to="/design/sky" variant="deselected">
              ← Sky
            </Button>
            <Button as={Link} to="/design" variant="deselected">
              All case studies
            </Button>
            <Button as={Link} to="/design/bauer-media" variant="deselected">
              Bauer Media →
            </Button>
          </div>
        </Container>
      </section>
    </>
  )
}
