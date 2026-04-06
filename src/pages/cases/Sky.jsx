import { Link } from 'react-router-dom'
import Button from '../../components/Button'
import {
  CaseStudyContentColumn,
  CaseStudyTitleDivider,
  CaseStudyBigFigure,
} from '../../components/CaseStudyLayout'
import { CaseStudyPageShell } from '../../components/CaseStudySectionNav'

const SKY_NAV = [
  { id: 'overview', label: 'Overview & impact' },
  { id: 'problem', label: 'Problem' },
  { id: 'users', label: 'Users' },
  { id: 'brainstorm', label: 'Brainstorming' },
  { id: 'lifecycle', label: 'Asset lifecycle' },
  { id: 'flows', label: 'User flows' },
  { id: 'design-system', label: 'Design system' },
  { id: 'user-testing', label: 'User testing' },
  { id: 'final-designs', label: 'Final designs' },
  { id: 'impact', label: 'Validation & impact' },
]

const SCROLL_ANCHOR = 'scroll-mt-[min(148px,22vh)]'

const SKY_IMG = (n) => `/images/Sky/${encodeURIComponent(`${n}.jpg`)}`

/** Body text: nested <p>/<li> override @layer base (body-sm) so copy uses body-md. */
const BODY_MD_STACK =
  'text-text-base flex flex-col gap-sp-24 [&_p]:type-body-md [&_ul]:type-body-md [&_li]:type-body-md'

const AWM_FEATURES = [
  { title: 'A homepage with navigation and global search', image: SKY_IMG(14) },
  { title: 'Management view with filtering and bulk actions', image: SKY_IMG(15) },
  { title: 'Advanced search and filtering', image: SKY_IMG(16) },
  { title: 'Tools for managing Clearcast and Sky compliance codes', image: SKY_IMG(17) },
  { title: 'Asset page showing status, compliance, and approvals', image: SKY_IMG(18) },
  { title: 'Workflow with step-by-step statuses and retry actions', image: SKY_IMG(19) },
]

function SectionIntro({ title, children }) {
  return (
    <div className="flex flex-col gap-sp-24">
      <div className="flex flex-col gap-sp-16">
        <h2 className="type-h2 text-text-base">{title}</h2>
        <CaseStudyTitleDivider />
      </div>
      {children}
    </div>
  )
}

export default function Sky() {
  return (
    <CaseStudyPageShell navItems={SKY_NAV}>
      <section id="overview" className={`pt-[212px] pb-[60px] ${SCROLL_ANCHOR}`}>
        <div className="w-full">
          <div className="flex flex-col items-center text-center gap-[44px]">
            <h2 className="font-heading text-h2 leading-h2 font-regular text-text-base max-w-[900px]">
              Improving the ad publishing process
            </h2>
            <p className="type-body-md text-text-base">Sky</p>
          </div>

          <CaseStudyContentColumn className="mt-[44px] gap-sp-24">
            <CaseStudyBigFigure src={SKY_IMG(1)} alt="Sky AdTech — ad workflow management" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-sp-16 md:gap-sp-8 items-start w-full">
              <p className="type-body-md text-text-base md:text-left text-center">Company: Sky</p>
              <p className="type-body-md text-text-base text-center">Role: Senior UX Designer</p>
              <p className="type-body-md text-text-base md:text-right text-center">
                Timeframe: Jun 2024 – Jan 2025
              </p>
            </div>
          </CaseStudyContentColumn>

          <div className="w-full max-w-[1058px] mx-auto text-center pt-[100px]">
            <h3 className="type-h3 text-text-base">
              The final result is used daily by +200 Sky employees
            </h3>
          </div>
        </div>
      </section>

      <section id="problem" className={`py-[100px] border-t border-border-primary ${SCROLL_ANCHOR}`}>
        <div className="w-full">
          <CaseStudyContentColumn>
            <SectionIntro title="Why it needed to change">
              <div className={BODY_MD_STACK}>
                <p>
                  The AdTech team supports Sky Media, which manages advertising across Sky&apos;s TV, VOD, and
                  digital platforms. Before AWM, publishing an ad required navigating multiple outdated systems
                  and manual steps.
                </p>
                <p>
                  Each asset—commercials, promos, or sponsorships—had to be processed in different renditions
                  depending on platform and compliance requirements. AWM consolidated and automated these
                  workflows, reducing manual work and enabling centralised asset management across all Sky
                  channels.
                </p>
              </div>
            </SectionIntro>
            <CaseStudyBigFigure src={SKY_IMG(3)} alt="Problem space — fragmented ad publishing" />
          </CaseStudyContentColumn>
        </div>
      </section>

      <section id="users" className={`py-[100px] border-t border-border-primary ${SCROLL_ANCHOR}`}>
        <div className="w-full">
          <CaseStudyContentColumn>
            <SectionIntro title="Getting to know the users">
              <div className={BODY_MD_STACK}>
                <p>Two core user groups shaped the platform:</p>
                <ul className="flex flex-col gap-sp-12 list-disc pl-sp-24 marker:text-text-highlight">
                  <li>Commercial operations (CommOps), managing assets day to day</li>
                  <li>Support team, monitoring workflows and resolving issues</li>
                </ul>
                <p>
                  I worked closely with both to understand their needs, pain points, and success criteria.
                </p>
              </div>
            </SectionIntro>
            <div className="flex flex-col gap-[100px] w-full">
              <CaseStudyBigFigure src={SKY_IMG(4)} alt="User research — CommOps and support" />
              <CaseStudyBigFigure src={SKY_IMG(5)} alt="Stakeholder collaboration" />
            </div>
          </CaseStudyContentColumn>
        </div>
      </section>

      <section id="brainstorm" className={`py-[100px] border-t border-border-primary ${SCROLL_ANCHOR}`}>
        <div className="w-full">
          <CaseStudyContentColumn>
            <SectionIntro title="Brainstorming solutions" />
            <CaseStudyBigFigure src={SKY_IMG(6)} alt="Brainstorming and ideation" />
          </CaseStudyContentColumn>
        </div>
      </section>

      <section id="lifecycle" className={`py-[100px] border-t border-border-primary ${SCROLL_ANCHOR}`}>
        <div className="w-full">
          <CaseStudyContentColumn>
            <SectionIntro title="Defining the asset lifecycle">
              <div className={BODY_MD_STACK}>
                <p>
                  Through research with AdTech and Sky Media stakeholders, we defined a clear asset lifecycle
                  and AWM&apos;s role within it:
                </p>
                <ul className="flex flex-col gap-sp-12 list-disc pl-sp-24 marker:text-text-highlight">
                  <li>Upload – receiving assets from agencies</li>
                  <li>Quality control – technical, audio, visual, and virus checks</li>
                  <li>Renditions – generating platform-specific versions</li>
                  <li>Clearcast clearance – regulatory approval for UK ads</li>
                  <li>Completed – assets ready for broadcast</li>
                  <li>Troubleshooting – resolving errors during processing</li>
                </ul>
                <p>
                  AWM integrated seamlessly with existing internal and external tools while acting as the single
                  source of truth.
                </p>
              </div>
            </SectionIntro>
            <CaseStudyBigFigure src={SKY_IMG(7)} alt="Asset lifecycle definition" />
          </CaseStudyContentColumn>
        </div>
      </section>

      <section id="flows" className={`py-[100px] border-t border-border-primary ${SCROLL_ANCHOR}`}>
        <div className="w-full">
          <CaseStudyContentColumn>
            <SectionIntro title="User flows">
              <div className={BODY_MD_STACK}>
                <p>
                  We created detailed end-to-end user flows covering all systems involved in the asset
                  lifecycle.
                </p>
                <p>These were then simplified into two focused flows:</p>
                <ul className="flex flex-col gap-sp-12 list-disc pl-sp-24 marker:text-text-highlight">
                  <li>CommOps, centred on asset management and compliance</li>
                  <li>Support, focused on identifying and resolving workflow issues</li>
                </ul>
                <p>This helped clarify responsibilities and reduce cognitive load for each role.</p>
              </div>
            </SectionIntro>
            <div className="flex flex-col gap-[100px] w-full">
              <CaseStudyBigFigure src={SKY_IMG(8)} alt="User flows — mapping" />
              <CaseStudyBigFigure src={SKY_IMG(9)} alt="Simplified CommOps flow" />
              <CaseStudyBigFigure src={SKY_IMG(10)} alt="Simplified support flow" />
            </div>
          </CaseStudyContentColumn>
        </div>
      </section>

      <section id="design-system" className={`py-[100px] border-t border-border-primary ${SCROLL_ANCHOR}`}>
        <div className="w-full">
          <CaseStudyContentColumn>
            <SectionIntro title="Establishing a design system">
              <div className={BODY_MD_STACK}>
                <p>
                  When I joined Sky, there was no shared design documentation. I introduced Figma as a
                  collaborative tool and created a design system to bring consistency across AdTech products.
                </p>
                <p>
                  The system aligned with existing Sky patterns, reused engineer libraries where possible, and
                  focused on clarity and scalability. This improved collaboration and consistency.
                </p>
              </div>
            </SectionIntro>
            <div className="flex flex-col gap-[100px] w-full">
              <CaseStudyBigFigure src={SKY_IMG(11)} alt="Design system — foundations" />
              <CaseStudyBigFigure src={SKY_IMG(12)} alt="Design system — components" />
            </div>
          </CaseStudyContentColumn>
        </div>
      </section>

      <section id="user-testing" className={`py-[100px] border-t border-border-primary ${SCROLL_ANCHOR}`}>
        <div className="w-full">
          <CaseStudyContentColumn>
            <SectionIntro title="User testing">
              <p className="type-body-md text-text-base">
                I had weekly testing sessions with Sky&apos;s internal teams, which provided continuous
                feedback, enabling iterative improvements.
              </p>
            </SectionIntro>
            <CaseStudyBigFigure src={SKY_IMG(13)} alt="User testing sessions" />
          </CaseStudyContentColumn>
        </div>
      </section>

      <section id="final-designs" className={`py-[100px] border-t border-border-primary ${SCROLL_ANCHOR}`}>
        <div className="w-full">
          <CaseStudyContentColumn>
            <SectionIntro title="Designing the AWM experience">
              <p className="type-body-md text-text-base">
                I designed the full AWM interface for both user groups, including:
              </p>
            </SectionIntro>
            <div className="flex flex-col gap-[100px] w-full">
              {AWM_FEATURES.map(({ title, image }) => (
                <div key={title} className="flex flex-col gap-sp-24 w-full">
                  <h3 className="type-h3 text-text-base">{title}</h3>
                  <CaseStudyBigFigure src={image} alt={title} />
                </div>
              ))}
            </div>
          </CaseStudyContentColumn>
        </div>
      </section>

      <section id="impact" className={`py-[100px] border-t border-border-primary ${SCROLL_ANCHOR}`}>
        <div className="w-full">
          <CaseStudyContentColumn>
            <SectionIntro title="Testing, validation, and impact">
              <div className={BODY_MD_STACK}>
                <p>
                  Weekly testing with internal teams provided continuous feedback throughout design and
                  development. I worked closely with engineers to ensure accurate implementation.
                </p>
                <p>Testing and internal surveys confirmed that AWM:</p>
                <ul className="flex flex-col gap-sp-12 list-disc pl-sp-24 marker:text-text-highlight">
                  <li>Replaced multiple legacy tools</li>
                  <li>Significantly reduced manual work</li>
                  <li>Saved teams substantial time</li>
                  <li>Increased clarity, control, and user satisfaction</li>
                </ul>
                <p>AWM established a scalable foundation for future AdTech workflows at Sky.</p>
              </div>
            </SectionIntro>
            <h3 className="type-h3 text-text-base">AWM is now used by +200 Sky employees</h3>
          </CaseStudyContentColumn>
        </div>
      </section>

      <section className="py-[100px]">
        <div className="w-full">
          <div className="max-w-[1058px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-sp-24">
            <Button as={Link} to="/design/bauer-media" variant="deselected">
              ← Bauer Media Group
            </Button>
            <Button as={Link} to="/design/native-instruments" variant="deselected">
              Native Instruments →
            </Button>
          </div>
        </div>
      </section>
    </CaseStudyPageShell>
  )
}
