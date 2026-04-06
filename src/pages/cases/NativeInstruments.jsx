import { Link } from 'react-router-dom'
import Button from '../../components/Button'
import {
  CaseStudyContentColumn,
  CaseStudyTitleDivider,
  CaseStudyBigFigure,
  CaseStudySmallFigure,
  CaseStudyArrowCallout,
  CaseStudyWhyImageRow,
} from '../../components/CaseStudyLayout'
import { CaseStudyPageShell } from '../../components/CaseStudySectionNav'

const NI_NAV = [
  { id: 'overview', label: 'Overview & impact' },
  { id: 'what-is-na', label: 'Context' },
  { id: 'why-change', label: 'Problem' },
  { id: 'understanding', label: 'Current structure' },
  { id: 'hearing', label: 'User testing' },
  { id: 'shaping', label: 'Information architecture' },
  { id: 'validating', label: 'Validation' },
  { id: 'final-results', label: 'Result & outcome' },
]

const SCROLL_ANCHOR = 'scroll-mt-[min(148px,22vh)]'

const NI_IMG = (filename) =>
  `/images/Native%20Instruments/${encodeURIComponent(filename)}`

/** Order matches case study top → bottom (hero, what is NA, why ×2, …) */
const ASSETS = {
  hero: NI_IMG('1 2.png'),
  whatIsNa: NI_IMG('1b.png'),
  whyOne: NI_IMG('1b.png'),
  whyTwo: NI_IMG('1c.png'),
  understanding: NI_IMG('5.jpg'),
  hearing1: NI_IMG('11.png'),
  hearing2: NI_IMG('12.png'),
  hearing3: NI_IMG('16.png'),
  hearing4: NI_IMG('13.png'),
  shaping1: NI_IMG('22.jpg'),
  shaping2: NI_IMG('22b.jpg'),
  validate1: NI_IMG('23.png'),
  validate2: NI_IMG('24.png'),
  validate3: NI_IMG('25.jpg'),
  validate4: NI_IMG('26.png'),
  final1: NI_IMG('29.png'),
  final2: NI_IMG('30.png'),
  final3: NI_IMG('34.png'),
}

const WHY_CALLOUTS_A = [
  'Lack of advanced search and filtering',
  'Lack of products hierarchy & categorisation',
  'Lack of personalisation',
]

const WHY_CALLOUTS_B = [
  'Redundant tabs',
  'Confusing terminology',
  'Features & information are hidden',
]

const HEARING_INSIGHTS = [
  'Users recognised the homepage as a place where to discover unowned products',
  'They would want the ability to quickly access and manage their products, as well as discover new ones, from the homepage',
  'The most important actions were defined as installing and uninstalling a product, checking updates, browsing products in their bundles, finding product offers',
  'Users wanted search and settings to be always accessible',
  'They recognised discover as the place to find unowned products',
]

const VALIDATION_ROWS = [
  {
    title: 'Adding a new product’s serial',
    image: ASSETS.validate1,
    callouts: [
      'Apart from the “account icon”, the others were misinterpreted',
      'Support was quickly found under “account”',
      'Quick actions were noticed immediately and used for the task. After removing them, users were still able to find “add serial” in the library',
    ],
  },
  {
    title: 'Finding a new product for mastering',
    image: ASSETS.validate2,
    callouts: [
      '“Discover” was instinctively used when looking for new products',
      'The filters caused confusion. In particular, the different visual style and size caused users to miss either the top level or the sub-categories',
    ],
  },
  {
    title: 'Adding a product to the wishlist, and finding the wishlist from the homepage',
    image: ASSETS.validate3,
    callouts: [
      'The wishlist button was quickly found in the PDP',
      'The wishlist was found under “account”, but some users expected to find it under “library” as well',
    ],
  },
  {
    title: 'Finding new product updates',
    image: ASSETS.validate4,
    callouts: ['“Updates” were not found under the filters'],
  },
]

const FINAL_BULLETS = [
  [
    'The “homepage” becomes a personalised space for recommendations',
    'Flexible modules adapt to different user types and preferences',
    'Navigation is simplified into 3 core areas: “home, library, discover”',
    'A “quick actions” module allow fast access to key features',
    'Search and top-right actions make information easier to find',
    'Icons with labels reduce the cognitive load',
  ],
  [
    'The “library” becomes the central place for managing owned products',
    'Previously hidden features, like “updates” and “wishlist”, are visible as library sub-categories',
  ],
  [
    '“Discover” focuses on exploring unowned or uninstalled products, with “top picks for you” and “browse” supporting different discovery styles',
    'The design of the filters is simplified to be consistent, cohesive, and easy to navigate',
  ],
]

export default function NativeInstruments() {
  return (
    <CaseStudyPageShell navItems={NI_NAV}>
      {/* ── Hero ───────────────────────────────────────────────────────────── */}
      <section id="overview" className={`pt-[212px] pb-[60px] ${SCROLL_ANCHOR}`}>
        <div className="w-full">
          <div className="flex flex-col items-center text-center gap-[44px]">
            <h2 className="font-heading text-h2 leading-h2 font-regular text-text-base max-w-[900px]">
              Native Access homepage &amp; IA concept
            </h2>
            <p className="type-body-md text-text-base">Native Instruments</p>
          </div>

          <CaseStudyContentColumn className="mt-[44px] gap-sp-24">
            <CaseStudyBigFigure
              src={ASSETS.hero}
              alt="Native Access — homepage and information architecture concept"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-sp-16 md:gap-sp-8 items-start w-full">
              <p className="type-body-md text-text-base md:text-left text-center">
                Company: Native Instruments
              </p>
              <p className="type-body-md text-text-base text-center">Role: Senior Product Designer</p>
              <p className="type-body-md text-text-base md:text-right text-center">
                Timeframe: Nov 2025 – Jan 2026
              </p>
            </div>
          </CaseStudyContentColumn>

          <div className="w-full max-w-[1058px] mx-auto text-center py-[100px]">
            <h2 className="font-heading text-h2 leading-h2 font-regular text-text-base max-w-[900px] mx-auto">
              This is how I redesigned a platform used by +650,000 users
            </h2>
          </div>
        </div>
      </section>

      {/* ── What is Native Access? ──────────────────────────────────────────── */}
      <section id="what-is-na" className={`pb-[100px] ${SCROLL_ANCHOR}`}>
        <div className="w-full">
          <CaseStudyContentColumn className="rounded-rd-8 bg-black-100 p-sp-40">
            <div className="flex flex-col gap-sp-24">
              <div className="flex flex-col gap-sp-16">
                <h2 className="type-h2 text-text-base">What is Native Access?</h2>
                <CaseStudyTitleDivider />
              </div>
              <p className="type-body-md text-text-base">
                Native Instruments is a leading company creating software and hardware for music production,
                audio engineering, and DJing. Native Access (NA) is the installer app used by customers to
                install, update, and manage their products.
              </p>
            </div>
            <CaseStudyBigFigure src={ASSETS.whatIsNa} alt="Native Access product context" />
          </CaseStudyContentColumn>
        </div>
      </section>

      {/* ── Why this needed to change ───────────────────────────────────────── */}
      <section id="why-change" className={`py-[100px] border-t border-border-primary ${SCROLL_ANCHOR}`}>
        <div className="w-full">
          <CaseStudyContentColumn className="!gap-[44px]">
            <div className="flex flex-col gap-sp-24">
              <div className="flex flex-col gap-sp-16">
                <h2 className="type-h2 text-text-base">Why this needed to change</h2>
                <CaseStudyTitleDivider />
              </div>
              <ul className="type-body-md text-text-base flex flex-col gap-sp-16 list-disc pl-sp-24 marker:text-text-highlight">
                <li>
                  From a user perspective, information was hard to find due to the amount of content and
                  confusing terminology.
                </li>
                <li>
                  From a business perspective, Native Access lacked product discovery, limiting
                  opportunities to increase sales while managing an ever-growing product library.
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-[100px] w-full">
              <CaseStudyWhyImageRow src={ASSETS.whyOne} alt="Current Native Access experience" callouts={WHY_CALLOUTS_A} />
              <CaseStudyWhyImageRow src={ASSETS.whyTwo} alt="Native Access UI pain points" callouts={WHY_CALLOUTS_B} />
            </div>

            <div className="rounded-rd-8 border border-border-primary p-sp-40">
              <p className="type-body-md text-text-base">
                The vision was to move Native Access beyond being “just an installer” by redesigning the
                homepage and information architecture to support engagement, revenue generation, and
                easier product management and discovery.
              </p>
            </div>
          </CaseStudyContentColumn>
        </div>
      </section>

      {/* ── Understanding the current structure ─────────────────────────────── */}
      <section id="understanding" className={`py-[100px] border-t border-border-primary ${SCROLL_ANCHOR}`}>
        <div className="w-full">
          <CaseStudyContentColumn>
            <div className="flex flex-col gap-sp-24">
              <div className="flex flex-col gap-sp-16">
                <h2 className="type-h2 text-text-base">Understanding the current structure</h2>
                <CaseStudyTitleDivider />
              </div>
              <p className="type-body-md text-text-base">
                I mapped the existing site structure and key user tasks to visualise how content and
                actions were organised, and where friction was.
              </p>
            </div>
            <CaseStudyBigFigure src={ASSETS.understanding} alt="Existing site structure mapping" />
          </CaseStudyContentColumn>
        </div>
      </section>

      {/* ── Hearing it from users ─────────────────────────────────────────────── */}
      <section id="hearing" className={`py-[100px] border-t border-border-primary ${SCROLL_ANCHOR}`}>
        <div className="w-full">
          <CaseStudyContentColumn className="!gap-[44px]">
            <div className="flex flex-col gap-sp-24">
              <div className="flex flex-col gap-sp-16">
                <h2 className="type-h2 text-text-base">Hearing it from users</h2>
                <CaseStudyTitleDivider />
              </div>
              <p className="type-body-md text-text-base">
                I conducted initial user interviews using a card-sorting exercise, asking users to assign
                actions to different pages or areas. Follow-up questions helped clarify expectations and
                mental models for each section of the app.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-[100px] gap-y-[100px] w-full max-w-[1124px] mx-auto">
              {[ASSETS.hearing1, ASSETS.hearing2, ASSETS.hearing3, ASSETS.hearing4].map((src, i) => (
                <CaseStudySmallFigure key={src} src={src} alt={`User testing session ${i + 1}`} />
              ))}
            </div>

            <div className="rounded-rd-8 border border-border-primary p-sp-40">
              <ul className="type-body-md text-text-base flex flex-col gap-sp-16 list-disc pl-sp-24 marker:text-text-highlight">
                {HEARING_INSIGHTS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </CaseStudyContentColumn>
        </div>
      </section>

      {/* ── Information architecture ───────────────────────────────────────── */}
      <section id="shaping" className={`py-[100px] border-t border-border-primary ${SCROLL_ANCHOR}`}>
        <div className="w-full">
          <CaseStudyContentColumn>
            <div className="flex flex-col gap-sp-24">
              <div className="flex flex-col gap-sp-16">
                <h2 className="type-h2 text-text-base">Information architecture</h2>
                <CaseStudyTitleDivider />
              </div>
              <p className="type-body-md text-text-base">
                I conducted initial user interviews using a card-sorting exercise, asking users to assign
                actions to different pages or areas. Follow-up questions helped clarify expectations and
                mental models for each section of the app.
              </p>
            </div>
            <div className="flex flex-col gap-[100px]">
              <CaseStudyBigFigure src={ASSETS.shaping2} alt="Structure exploration 2" />
              <CaseStudyBigFigure src={ASSETS.shaping1} alt="Structure exploration 1" />
            </div>
          </CaseStudyContentColumn>
        </div>
      </section>

      {/* ── Validating the direction ────────────────────────────────────────── */}
      <section id="validating" className={`py-[100px] border-t border-border-primary ${SCROLL_ANCHOR}`}>
        <div className="w-full">
          <CaseStudyContentColumn>
            <div className="flex flex-col gap-sp-24">
              <div className="flex flex-col gap-sp-16">
                <h2 className="type-h2 text-text-base">Validating the direction</h2>
                <CaseStudyTitleDivider />
              </div>
              <p className="type-body-md text-text-base">
                I tested the selected design through a final round of user interviews using an interactive
                prototype. The direction was chosen in collaboration with stakeholders, product managers,
                and engineers, incorporating continuous feedback throughout.
              </p>
            </div>

            <div className="flex flex-col gap-[100px] w-full">
              {VALIDATION_ROWS.map((row) => (
                <div key={row.title} className="flex flex-col gap-sp-24 w-full">
                  <h3 className="type-h3 text-text-base">{row.title}</h3>
                  <div className="flex flex-col xl:flex-row gap-y-[100px] xl:gap-y-0 xl:gap-x-[44px] items-start w-full">
                    <div className="w-full min-w-0 xl:flex-1">
                      <CaseStudyBigFigure src={row.image} alt="" />
                    </div>
                    <div className="flex flex-col gap-sp-16 w-full xl:w-[300px] xl:shrink-0 xl:pt-sp-8">
                      {row.callouts.map((c) => (
                        <CaseStudyArrowCallout key={c}>{c}</CaseStudyArrowCallout>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CaseStudyContentColumn>
        </div>
      </section>

      {/* ── Final results ───────────────────────────────────────────────────── */}
      <section id="final-results" className={`py-[100px] border-t border-border-primary ${SCROLL_ANCHOR}`}>
        <div className="w-full">
          <CaseStudyContentColumn>
            <div className="flex flex-col gap-sp-16">
              <h2 className="type-h2 text-text-base">Final results</h2>
              <CaseStudyTitleDivider />
            </div>
            <div className="flex flex-col gap-[100px]">
              {[ASSETS.final1, ASSETS.final2, ASSETS.final3].map((src, idx) => (
                <div
                  key={src}
                  className="flex flex-col xl:flex-row gap-y-[100px] xl:gap-y-0 xl:gap-x-[44px] items-start w-full"
                >
                  <div className="w-full min-w-0 xl:flex-1">
                    <CaseStudyBigFigure src={src} alt={`Final concept ${idx + 1}`} />
                  </div>
                  <ul className="type-body-md text-text-base flex flex-col gap-sp-12 list-disc pl-sp-24 marker:text-text-highlight w-full xl:w-[300px] xl:shrink-0 xl:pt-sp-8">
                    {FINAL_BULLETS[idx].map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </CaseStudyContentColumn>
        </div>
      </section>

      {/* ── Outcome & next steps ────────────────────────────────────────────── */}
      <section id="outcome" className={`py-[100px] border-t border-border-primary ${SCROLL_ANCHOR}`}>
        <div className="w-full">
          <CaseStudyContentColumn>
            <div className="flex flex-col gap-sp-24">
              <div className="flex flex-col gap-sp-16">
                <h2 className="type-h2 text-text-base">Outcome &amp; next steps</h2>
                <CaseStudyTitleDivider />
              </div>
              <p className="type-body-md text-text-base">
                While the concept has not yet been implemented, it was tested multiple times with users and
                validated through task completion, clarity, and confidence, by consistently showing faster,
                more intuitive journeys.
              </p>
            </div>
            <h3 className="type-h3 text-text-base">
              The new information architecture means clearer and faster navigation for +650,000 users
            </h3>
          </CaseStudyContentColumn>
        </div>
      </section>

      <section className="py-[100px]">
        <div className="w-full">
          <div className="max-w-[1058px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-sp-24">
            <Button as={Link} to="/design/sky" variant="deselected">
              ← Sky
            </Button>
            <Button as={Link} to="/design/bauer-media" variant="deselected">
              Bauer Media →
            </Button>
          </div>
        </div>
      </section>
    </CaseStudyPageShell>
  )
}
