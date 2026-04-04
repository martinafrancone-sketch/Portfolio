import { Link } from 'react-router-dom'
import Button from '../../components/Button'
import Container from '../../components/Container'

// ── Meta ─────────────────────────────────────────────────────────────────────
const META = [
  { label: 'Company',  value: 'Bauer Media Group' },
  { label: 'Role',     value: 'Product Designer' },
  { label: 'Timeline', value: 'Jan 2023 – Jun 2024' },
  { label: 'Type',     value: 'Product design, Research, Design system, iOS & Android' },
]

const METRICS = [
  { value: '+100k', label: 'App installs' },
  { value: '4.8★',  label: 'iOS App Store rating' },
  { value: '68%',   label: 'Day-30 retention rate' },
]

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'User research & audience definition',
    body: 'I led qualitative research with existing Bauer Media audience members and lapsed listeners across two target age brackets. Through diary studies, interviews, and surveys, I built a clear picture of listening habits, discovery behaviours, and unmet needs.',
  },
  {
    step: '02',
    title: 'Competitive landscape & opportunity mapping',
    body: 'I conducted a comprehensive competitor analysis spanning streaming platforms, music discovery apps, and genre-focused communities. This surfaced a clear opportunity: a deeply curated, community-rooted experience that the big platforms were missing.',
  },
  {
    step: '03',
    title: 'Concept development',
    body: 'Working alongside the Product Manager and editorial team, I developed three distinct product directions. Through stakeholder workshops and lightweight concept testing with target users, we aligned on a direction that married Bauer\'s editorial authority with personalised discovery.',
  },
  {
    step: '04',
    title: 'Design system & visual language',
    body: 'I built the product\'s design system from scratch — establishing colour, typography, component libraries, and interaction patterns. This enabled rapid iteration during design and a consistent handoff to the iOS and Android engineering teams.',
  },
  {
    step: '05',
    title: 'Usability testing & iteration',
    body: 'I ran four rounds of moderated usability testing throughout design — from paper prototypes to high-fidelity interactive builds. Key iterations focused on onboarding flow, the music discovery experience, and the relationship between editorial content and algorithmic recommendations.',
  },
  {
    step: '06',
    title: 'Launch & post-launch iteration',
    body: 'I worked closely with engineering through to App Store submission, defining edge cases and refining interactions. Post-launch, I analysed app analytics and user feedback to prioritise the v1.1 and v1.2 feature roadmap.',
  },
]

const DELIVERABLES = [
  'Full product design for iOS and Android (UX & UI)',
  'End-to-end design system — components, tokens, patterns',
  'Personalised music discovery flow',
  'Artist deep-dives and editorial content integration',
  'Podcast and live radio streaming experience',
  'Onboarding and first-time user experience',
  'Post-launch analytics review and iteration roadmap',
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

export default function BauerMedia() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────────────── */}
      <section className="pt-[212px] pb-[100px] px-[100px]">
        <Container>
          <div className="flex flex-col gap-sp-24 max-w-[800px]">
            <p className="type-body-sm text-text-highlight">Bauer Media Group · Product Designer · Jan 2023 – Jun 2024</p>
            <h2 className="font-heading text-h2 leading-h2 font-regular text-text-base">
              This is how I designed an app that resulted in +100k installs and 4.8★ iOS rating
            </h2>
          </div>
        </Container>
      </section>

      {/* ── Full-width case study image ───────────────────────────────────────── */}
      <div className="w-full overflow-hidden">
        <img
          src="/images/case-study-bauer.png"
          alt="Bauer Media Group case study — music app design"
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
                At Bauer Media Group, I was the lead Product Designer for a greenfield mobile app project —
                building a premium digital experience for one of Bauer's iconic music brands from concept
                to App Store launch.
              </p>
              <p className="type-body-md text-text-base">
                Bauer's existing digital touchpoints were fragmented and losing audience share to
                streaming-native competitors. The brief was clear: design a mobile product that could
                re-engage existing fans while attracting a new generation of music lovers who had grown up
                on Spotify and Apple Music.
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
                The challenge was multi-layered. We needed to compete with apps with significantly larger
                engineering and design teams, while honouring Bauer's distinct editorial identity. We
                also had to solve a genuine product problem: how do you create a discovery experience that
                feels personal without the listening history data that established platforms rely on?
              </p>
              <p className="type-body-md text-text-base">
                Additionally, the project required building a complete design system from scratch —
                enabling a small engineering team to build consistently across iOS and Android with a
                tight timeline.
              </p>
              <div className="mt-sp-16 p-sp-40 bg-surface-bg-highlight rounded-rd-8 border border-border-primary">
                <p className="type-body-md text-text-highlight italic">
                  "We needed something that felt like it was made by people who actually love music —
                  not just an algorithm."
                </p>
                <p className="type-body-sm text-text-highlight mt-sp-16">— Head of Digital, Bauer Media Group</p>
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
              'Onboarding & first-time user experience',
              'Music discovery feed',
              'Artist deep-dives',
              'Live radio & podcast player',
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
            <Button as={Link} to="/design/native-instruments" variant="deselected">
              ← Native Instruments
            </Button>
            <Button as={Link} to="/design" variant="deselected">
              All case studies
            </Button>
            <Button as={Link} to="/design/sky" variant="deselected">
              Sky →
            </Button>
          </div>
        </Container>
      </section>
    </>
  )
}
