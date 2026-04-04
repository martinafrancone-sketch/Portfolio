import { Link } from 'react-router-dom'
import Button from '../../components/Button'
import Container from '../../components/Container'

// ── Meta ─────────────────────────────────────────────────────────────────────
const META = [
  { label: 'Company',  value: 'Sky' },
  { label: 'Role',     value: 'Senior UX Designer' },
  { label: 'Timeline', value: 'Jun 2024 – Jul 2025' },
  { label: 'Type',     value: 'End-to-end UX, Research, Systems design' },
]

const METRICS = [
  { value: '+200',  label: 'Employees impacted' },
  { value: '62%',  label: 'Reduction in publishing steps' },
  { value: '23→9', label: 'Steps to publish a campaign' },
]

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery & research',
    body: 'I ran a series of contextual enquiries and shadowing sessions with advertising professionals across Sky\'s UK markets. Through 30+ interviews spanning 3 business units, I identified the core pain points in the existing publishing workflow.',
  },
  {
    step: '02',
    title: 'Mapping the "as-is"',
    body: 'I documented the end-to-end ad publishing process in detail, counting 23 discrete steps spread across 4 different tools. This map became the shared artefact that aligned all stakeholders on the severity of the problem.',
  },
  {
    step: '03',
    title: 'Ideation & co-design',
    body: 'I facilitated co-design workshops with advertising professionals, product managers, and engineers to generate and prioritise solution concepts. We explored wizard-based flows, contextual shortcuts, and smart automation patterns.',
  },
  {
    step: '04',
    title: 'Prototyping & testing',
    body: 'I built interactive prototypes in Figma and ran 3 rounds of moderated usability testing. Each round fed directly into design iterations, with particular focus on error prevention and workflow efficiency.',
  },
  {
    step: '05',
    title: 'Handoff & adoption',
    body: 'I created a comprehensive design specification and worked closely with the engineering team throughout development. I also developed onboarding materials and ran demo sessions to drive adoption across all 200+ users.',
  },
]

const DELIVERABLES = [
  'End-to-end UX redesign of the ad publishing platform',
  'Streamlined wizard-based publishing flow (23 → 9 steps)',
  'Unified asset library with smart auto-fill',
  'Real-time validation system to prevent publishing errors',
  'Component library additions to the internal design system',
  'Onboarding documentation and walkthrough guides',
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

export default function Sky() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────────────── */}
      <section className="pt-[212px] pb-[100px] px-[100px]">
        <Container>
          <div className="flex flex-col gap-sp-24 max-w-[800px]">
            <p className="type-body-sm text-text-highlight">Sky · Senior UX Designer · Jun 2024 – Jul 2025</p>
            <h2 className="font-heading text-h2 leading-h2 font-regular text-text-base">
              This is how I improved the ad publishing process for +200 Sky employees
            </h2>
          </div>
        </Container>
      </section>

      {/* ── Full-width case study image ───────────────────────────────────────── */}
      <div className="w-full overflow-hidden">
        <img
          src="/images/case-study-sky.png"
          alt="Sky case study — ad publishing platform redesign"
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
                At Sky, I joined the Advertising Technology team as Senior UX Designer. My mandate was to
                redesign the internal ad publishing platform — a tool used daily by 200+ advertising
                professionals across Sky's UK and European markets.
              </p>
              <p className="type-body-md text-text-base">
                The platform sat at the heart of Sky's commercial operations, handling everything from
                campaign creation to final asset publishing. Despite its importance, the tool had never
                received a dedicated UX investment, leaving teams relying on workarounds and tribal knowledge
                to get their jobs done.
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
                The existing publishing workflow was fragmented across multiple disconnected tools, requiring an
                average of 23 manual steps to publish a single ad campaign. This caused significant delays,
                publishing errors, and deep frustration across the advertising team.
              </p>
              <p className="type-body-md text-text-base">
                Beyond the step count, the platform lacked meaningful validation, meaning errors were only
                discovered post-publication — resulting in costly re-runs and damaged relationships with
                commercial partners.
              </p>
              <div className="mt-sp-16 p-sp-40 bg-surface-bg-highlight rounded-rd-8 border border-border-primary">
                <p className="type-body-md text-text-highlight italic">
                  "We spend more time fighting the tool than doing actual creative work."
                </p>
                <p className="type-body-sm text-text-highlight mt-sp-16">— Senior Advertising Manager, Sky</p>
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

      {/* ── Image grid placeholder ────────────────────────────────────────────── */}
      <section className="py-[100px] border-b border-border-primary">
        <Container>
          <SectionLabel>Design work</SectionLabel>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-sp-24">
            {[
              'Publishing workflow — before',
              'Publishing workflow — after',
              'Asset library & smart auto-fill',
              'Real-time validation system',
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
            <Button as={Link} to="/design/bauer-media" variant="deselected">
              ← Bauer Media Group
            </Button>
            <Button as={Link} to="/design" variant="deselected">
              All case studies
            </Button>
            <Button as={Link} to="/design/native-instruments" variant="deselected">
              Native Instruments →
            </Button>
          </div>
        </Container>
      </section>
    </>
  )
}
