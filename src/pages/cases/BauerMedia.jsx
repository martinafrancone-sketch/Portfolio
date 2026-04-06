import { Link } from 'react-router-dom'
import Button from '../../components/Button'
import {
  CaseStudyContentColumn,
  CaseStudyTitleDivider,
  CaseStudyBigFigure,
} from '../../components/CaseStudyLayout'
import { CaseStudyPageShell } from '../../components/CaseStudySectionNav'

const BAUER_NAV = [
  { id: 'overview', label: 'Overview & impact' },
  { id: 'context', label: 'Context' },
  { id: 'problem', label: 'Problem' },
  { id: 'competitors', label: 'Competitors' },
  { id: 'terminology', label: 'Content terminology' },
  { id: 'user-journey', label: 'User journey' },
  { id: 'first-prototype', label: 'First prototype' },
  { id: 'user-testing', label: 'User testing' },
  { id: 'shipping', label: 'Refining & shipping' },
  { id: 'outcome', label: 'Outcome & impact' },
]

const SCROLL_ANCHOR = 'scroll-mt-[min(148px,22vh)]'

const BAUER_IMG = (filename) => `/images/Bauer%20Media/${encodeURIComponent(filename)}`

const ASSETS = {
  screen1: BAUER_IMG('Screen1.jpg'),
  screen2: BAUER_IMG('Screen2.jpg'),
  screen5: BAUER_IMG('Screen5.jpg'),
  screen6: BAUER_IMG('Screen6.jpg'),
  screen9: BAUER_IMG('Screen9.jpg'),
  screen11: BAUER_IMG('Screen11.jpg'),
  screen12: BAUER_IMG('Screen12.jpg'),
  screen13: BAUER_IMG('Screen13.jpg'),
}

const BODY_MD_STACK =
  'text-text-base flex flex-col gap-sp-24 [&_p]:type-body-md [&_ul]:type-body-md [&_li]:type-body-md'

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

export default function BauerMedia() {
  return (
    <CaseStudyPageShell navItems={BAUER_NAV}>
      <section id="overview" className={`pt-[212px] pb-[60px] ${SCROLL_ANCHOR}`}>
        <div className="w-full">
          <div className="flex flex-col items-center text-center gap-[44px]">
            <h2 className="font-heading text-h2 leading-h2 font-regular text-text-base max-w-[900px]">
              Introducing personalisation in Rayo
            </h2>
            <p className="type-body-md text-text-base">Bauer Media</p>
          </div>

          <CaseStudyContentColumn className="mt-[44px] gap-sp-24">
            <CaseStudyBigFigure src={ASSETS.screen1} alt="Rayo — personalised audio experience" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-sp-16 md:gap-sp-8 items-start w-full">
              <p className="type-body-md text-text-base md:text-left text-center">Company: Bauer Media</p>
              <p className="type-body-md text-text-base text-center">Role: Product Designer</p>
              <p className="type-body-md text-text-base md:text-right text-center">
                Timeframe: Jan – Apr 2024
              </p>
            </div>
          </CaseStudyContentColumn>

          <div className="w-full max-w-[1058px] mx-auto text-center py-[100px]">
            <h3 className="type-h3 text-text-base">
              This is how I designed an app that resulted in +100k installs and 4.8★ iOS rating
            </h3>
          </div>
        </div>
      </section>

      <section id="context" className={`pb-[100px] ${SCROLL_ANCHOR}`}>
        <div className="w-full">
          <CaseStudyContentColumn className="rounded-rd-8 bg-black-100 p-sp-40">
            <SectionIntro title="From radio to audio entertainment">
              <div className={BODY_MD_STACK}>
                <p>
                  Bauer Media was evolving from a traditional radio company into a broader audio entertainment
                  provider. Rayo became the new personalised web and mobile listening experience, designed to
                  bring the personality of radio into a modern audio ecosystem.
                </p>
                <p>
                  I was part of the founding design team that created Rayo. This case study focuses on the
                  library and personalisation experience.
                </p>
              </div>
            </SectionIntro>
          </CaseStudyContentColumn>
        </div>
      </section>

      <section id="problem" className={`py-[100px] border-t border-border-primary ${SCROLL_ANCHOR}`}>
        <div className="w-full">
          <CaseStudyContentColumn>
            <SectionIntro title="Lack of personalisation">
              <div className={BODY_MD_STACK}>
                <p>During discovery, we identified 2 key issues:</p>
                <div className="rounded-rd-8 border border-border-primary p-sp-40 my-[44px]">
                  <ul className="type-body-md text-text-base flex flex-col gap-sp-12 list-disc pl-sp-24 marker:text-text-highlight">
                    <li>Limited personalisation options</li>
                    <li>Unclear library content terminology</li>
                  </ul>
                </div>
                <p>
                  This led to a clear goal: design a personalised and customisable experience that felt
                  intuitive and flexible.
                </p>
              </div>
            </SectionIntro>
          </CaseStudyContentColumn>
        </div>
      </section>

      <section id="competitors" className={`py-[100px] border-t border-border-primary ${SCROLL_ANCHOR}`}>
        <div className="w-full">
          <CaseStudyContentColumn>
            <SectionIntro title="Learning from similar products">
              <p className="type-body-md text-text-base">
                We reviewed how comparable audio and streaming services handled favouriting, personalisation,
                and library management to identify best practices and opportunities to differentiate Rayo.
              </p>
            </SectionIntro>
            <CaseStudyBigFigure src={ASSETS.screen2} alt="Competitive review — audio and streaming patterns" />
          </CaseStudyContentColumn>
        </div>
      </section>

      <section id="terminology" className={`py-[100px] border-t border-border-primary ${SCROLL_ANCHOR}`}>
        <div className="w-full">
          <CaseStudyContentColumn>
            <SectionIntro title="Making content easier to understand">
              <p className="type-body-md text-text-base">
                I mapped the existing site structure and key user tasks to visualise how content and actions
                were organised, and where friction was.
              </p>
            </SectionIntro>
            <CaseStudyBigFigure src={ASSETS.screen5} alt="Site structure and task mapping" />
            <div className={BODY_MD_STACK}>
              <p>
                Based on research, competitor analysis, and workshops, we defined clearer terminology so users
                could intuitively understand how to interact with content:
              </p>
              <ul className="type-body-md text-text-base flex flex-col gap-sp-12 list-disc pl-sp-24 marker:text-text-highlight">
                <li>Favourite a radio station</li>
                <li>Follow a radio show</li>
                <li>Follow a podcast show</li>
                <li>Save a radio episode</li>
                <li>Save a podcast episode</li>
              </ul>
            </div>
          </CaseStudyContentColumn>
        </div>
      </section>

      <section id="user-journey" className={`py-[100px] border-t border-border-primary ${SCROLL_ANCHOR}`}>
        <div className="w-full">
          <CaseStudyContentColumn>
            <SectionIntro title="Structuring the library experience">
              <p className="type-body-md text-text-base">
                We designed a new site map and user journey to clearly organise saved content, include
                personalised recommendations, and allow users to manage preferences with minimal effort.
              </p>
            </SectionIntro>
            <CaseStudyBigFigure src={ASSETS.screen6} alt="Library structure and journey" />
          </CaseStudyContentColumn>
        </div>
      </section>

      <section id="first-prototype" className={`py-[100px] border-t border-border-primary ${SCROLL_ANCHOR}`}>
        <div className="w-full">
          <CaseStudyContentColumn>
            <SectionIntro title="Exploring the first solution">
              <p className="type-body-md text-text-base">
                The initial prototype introduced a simple way for users to receive personalised content and
                edit their preferences directly from the library and for you experiences.
              </p>
            </SectionIntro>
            <CaseStudyBigFigure src={ASSETS.screen9} alt="Early prototype — library and For you" />
          </CaseStudyContentColumn>
        </div>
      </section>

      <section id="user-testing" className={`py-[100px] border-t border-border-primary ${SCROLL_ANCHOR}`}>
        <div className="w-full">
          <CaseStudyContentColumn>
            <SectionIntro title="What users told us">
              <div className={BODY_MD_STACK}>
                <p className="type-body-md text-text-base">
                  <span className="underline underline-offset-4 decoration-border-primary">Research details:</span>
                </p>
                <p className="type-body-md text-text-base">
                  13 interviews with Bauer Media listeners (mainstream, specialist, and local), ages 25–64,
                  UK-based, with podcast and music streaming habits.
                </p>
                <p className="type-body-md text-text-base">
                  <span className="underline underline-offset-4 decoration-border-primary">Main findings:</span>
                </p>
                <div className="rounded-rd-8 border border-border-primary p-sp-40 my-[44px]">
                  <ul className="type-body-md text-text-base flex flex-col gap-sp-12 list-disc pl-sp-24 marker:text-text-highlight">
                    <li>Overall response was very positive</li>
                    <li>Users preferred a more visual and colourful interface</li>
                    <li>Fast access to favourite stations was critical</li>
                    <li>The navigation was still clunky</li>
                    <li>Familiar stations helped users explore new content</li>
                    <li>Episode and show pages were hard to differentiate</li>
                  </ul>
                </div>
              </div>
            </SectionIntro>
          </CaseStudyContentColumn>
        </div>
      </section>

      <section id="shipping" className={`py-[100px] border-t border-border-primary ${SCROLL_ANCHOR}`}>
        <div className="w-full">
          <CaseStudyContentColumn>
            <div className="flex flex-col gap-sp-16">
              <h2 className="type-h2 text-text-base">Refining and shipping the experience</h2>
              <CaseStudyTitleDivider />
            </div>

            <div className="flex flex-col gap-[100px] w-full">
              <div className="flex flex-col gap-sp-24 w-full">
                <h3 className="type-h3 text-text-base">Station favouriting</h3>
                <ul className="type-body-md text-text-base flex flex-col gap-sp-12 list-disc pl-sp-24 marker:text-text-highlight">
                  <li>Updated CTA to edit stations</li>
                  <li>Introduced a more visual my stations layout</li>
                  <li>Added search and A–Z sorting</li>
                  <li>Included an intermediate selected state for unsaved favourites</li>
                </ul>
                <CaseStudyBigFigure src={ASSETS.screen11} alt="Station favouriting refinements" />
              </div>

              <div className="flex flex-col gap-sp-24 w-full">
                <h3 className="type-h3 text-text-base">Episode and show cards</h3>
                <ul className="type-body-md text-text-base flex flex-col gap-sp-12 list-disc pl-sp-24 marker:text-text-highlight">
                  <li>Added a library tooltip on the for you page</li>
                  <li>Improved content hierarchy on episode pages</li>
                </ul>
                <CaseStudyBigFigure src={ASSETS.screen12} alt="Episode and show card updates" />
              </div>

              <div className="flex flex-col gap-sp-24 w-full">
                <h3 className="type-h3 text-text-base">Library landing page</h3>
                <ul className="type-body-md text-text-base flex flex-col gap-sp-12 list-disc pl-sp-24 marker:text-text-highlight">
                  <li>Clarified hierarchy between radio shows and podcasts</li>
                  <li>Added recently updated and expiring soon modules</li>
                  <li>Improved filtering</li>
                  <li>Introduced swipe-to-remove, unfollow, and multi-select actions</li>
                </ul>
                <CaseStudyBigFigure src={ASSETS.screen13} alt="Library landing page" />
              </div>
            </div>
          </CaseStudyContentColumn>
        </div>
      </section>

      <section id="outcome" className={`py-[100px] border-t border-border-primary ${SCROLL_ANCHOR}`}>
        <div className="w-full">
          <CaseStudyContentColumn>
            <div className="flex flex-col gap-sp-24">
              <div className="flex flex-col gap-sp-16">
                <h2 className="type-h2 text-text-base">Outcome &amp; impact</h2>
                <CaseStudyTitleDivider />
              </div>
              <p className="type-body-md text-text-base">
                This project introduced meaningful personalisation to Rayo&apos;s library and favouriting
                experience. The new approach improved content discoverability, made customisation easier, and
                increased user satisfaction — supporting Bauer Media&apos;s shift toward a modern,
                personalised audio entertainment platform.
              </p>
            </div>
            <div className="flex flex-row flex-wrap items-baseline justify-center sm:justify-start gap-x-[60px] gap-y-sp-8 w-full type-h3 text-text-base">
              <p className="type-h3 text-text-base whitespace-nowrap">+100k installs</p>
              <p className="type-h3 text-text-base whitespace-nowrap">4.8★ iOS rating</p>
            </div>
            <CaseStudyBigFigure src={ASSETS.screen1} alt="Rayo — outcome" />
          </CaseStudyContentColumn>
        </div>
      </section>

      <section className="py-[100px]">
        <div className="w-full">
          <div className="max-w-[1058px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-sp-24">
            <Button as={Link} to="/design/native-instruments" variant="deselected">
              ← Native Instruments
            </Button>
            <Button as={Link} to="/design/sky" variant="deselected">
              Sky →
            </Button>
          </div>
        </div>
      </section>
    </CaseStudyPageShell>
  )
}
