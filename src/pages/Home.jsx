import { Link } from 'react-router-dom'
import Container, { PageColumns } from '../components/Container'

// ── Data ─────────────────────────────────────────────────────────────────────

/**
 * Hero images — distributed around the centred text block.
 * The section min-height is calc(100svh - 112px). Images are spread so
 * roughly equal numbers sit above, beside, and below the headline.
 *
 * Left side  (3 images): top-left, mid-left, bottom-left
 * Right side (3 images): top-right, mid-right, bottom-right
 * Flanking   (2 images): one centred-high, one centred-low
 *
 * All positions use %, vh-relative values, or pixel offsets that avoid
 * the central ~340 px wide safe-zone reserved for the headline.
 */
// Hero images — distributed around the centred text block.
// All top-positioned images use calc(112px + offset) so they are
// guaranteed to clear the fixed navbar (112px tall) at any viewport height.
const HERO_IMAGES = [
  // Far left — upper
  { id: 1, src: '/Photos/DSC05133.jpg',      style: { top: 'calc(112px + 24px)', left: '3%',   width: '115px', height: '155px', transform: 'rotate(-3deg)'  } },
  // Far left — lower
  { id: 3, src: '/Photos/IMG_2979.JPG',      style: { bottom: '14%',             left: '2%',   width: '150px', height: '198px', transform: 'rotate(-1deg)'  } },
  // Inner left — vertically centred beside headline
  { id: 2, src: '/Photos/IMG_7646.jpg',      style: { top: '50%',                left: '14%',  width: '130px', height: '172px', transform: 'translateY(-50%) rotate(2deg)' } },
  // Inner left — lower cluster
  { id: 4, src: '/Photos/f604af80-7174-4c84-9985-aede365e134d.JPG', style: { bottom: '10%', left: '17%', width: '120px', height: '160px', transform: 'rotate(3deg)' } },
  // Far right — upper
  { id: 6, src: '/Photos/portfolio-photo.jpg', style: { top: 'calc(112px + 20px)', right: '2%',  width: '138px', height: '182px', transform: 'rotate(3deg)'   } },
  // Far right — lower
  { id: 8, src: '/Photos/IMG_5138.JPG',        style: { bottom: '10%',             right: '2%',  width: '135px', height: '178px', transform: 'rotate(-2deg)'  } },
  // Inner right — vertically centred beside headline
  { id: 5, src: '/Illustrations/IMG_5223.jpg', style: { top: '50%',                right: '14%', width: '125px', height: '165px', transform: 'translateY(-50%) rotate(-2deg)' } },
  // Inner right — top-adjacent
  { id: 7, src: '/Photos/IMG_6637.jpeg',        style: { top: 'calc(112px + 12px)', right: '17%', width: '118px', height: '158px', transform: 'rotate(1deg)'   } },
]

// Book-covers section: 4 scattered images (same idea as hero, fewer images)
const ILLUSTRATION_IMAGES = [
  { id: 1, src: '/Illustrations/Untitled - 28 June 2023 19.00.58.jpg',      style: { top: '40px',    left: '5%',   width: '170px', height: '225px', transform: 'rotate(-2deg)' } },
  { id: 2, src: '/Illustrations/Untitled (26) copy (2).jpg',                style: { bottom: '55px', left: '10%',  width: '155px', height: '205px', transform: 'rotate(2deg)'  } },
  { id: 3, src: '/Illustrations/Untitled - 13 September 2024 07.41.36.jpg', style: { top: '35px',    right: '5%',  width: '165px', height: '220px', transform: 'rotate(2deg)'  } },
  { id: 4, src: '/Illustrations/Untitled_Artwork.jpg',                       style: { bottom: '50px', right: '10%', width: '158px', height: '210px', transform: 'rotate(-2deg)' } },
]

const CASE_STUDIES = [
  { id: 1, label: 'Native Instruments', src: '/images/1.png',       logo: '/images/Native Instruments.png' },
  { id: 2, label: 'Sky',                src: '/images/1.jpg',       logo: '/images/Sky.png'                },
  { id: 3, label: 'Bauer Media Group',  src: '/images/Screen1.jpg', logo: '/images/BauerMedia.png'         },
]

const TESTIMONIALS = [
  {
    id: 1,
    quote:
      '"Martina is a very talented and hard working Product designer.\n\nI also admire her personal drawing practice, and advise you to look through her wonderful drawings."',
    credit: 'Kathy Kavan, Bauer Media',
  },
  {
    id: 2,
    quote:
      '"Martina is an excellent Senior UX designer. She is always able to offer a collaborative solution with the many stakeholders she has worked with from product leads to developers.\n\nShe is detailed in her research and presents her findings and design artefacts clearly and effectively to all levels of seniority. I can highly recommend Martina and know she will go on to do great things in the future."',
    credit: 'Aimee Parkes, Sky',
  },
  {
    id: 3,
    quote:
      '"Martina\'s work is world-class.\n\nShe has brought Green Lemon Company into line with all the latest trends in CX/UX as well as contribute significantly to our accessibility and usability programmes."',
    credit: 'Matt Thompsett, Green Lemon Company',
  },
]

// ── Page ─────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <>
      {/* ── Hero — 8 images scattered around centred headline ───────────────── */}
      {/*
        Section height = 100svh minus the fixed navbar (112px).
        Images are absolute within this frame; headline is flex-centred.
        Below the section: 100px gap → divider → 100px gap → bio.
      */}
      <section className="relative mb-0 overflow-hidden lg:min-h-[calc(100svh-112px)] lg:mb-0">

        {/* Desktop — scattered image collage */}
        <div className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block">
          {HERO_IMAGES.map(({ id, src, style }) => (
            <div
              key={id}
              className="absolute rounded-rd-4 bg-surface-bg-highlight border border-border-primary overflow-hidden"
              style={style}
            >
              {src && <img src={src} alt="" className="w-full h-full object-cover" />}
            </div>
          ))}
        </div>

        {/* Headline — mobile: normal flow with top padding; desktop: true vertical+horizontal centre */}
        <Container className="relative z-10 flex min-h-0 justify-center pointer-events-none pt-[calc(112px+100px)] pb-[100px] lg:absolute lg:inset-0 lg:min-h-0 lg:w-full lg:pt-0 lg:pb-0 lg:flex lg:items-center lg:justify-center">
          <div className="pointer-events-auto mx-auto w-full max-w-[min(100%,520px)] text-center">
            <h2 className="type-h2 text-text-base">
              Hi, I'm Martina.
              <br />
              I'm a{' '}
              <Link to="/design" className="underline text-text-highlight">Senior Product Designer</Link>
              {' '}and{' '}
              <Link to="/illustration" className="underline text-text-highlight">Illustrator</Link>
              , based in London, UK.
            </h2>
          </div>
        </Container>

        {/* Mobile — three photos below headline */}
        <div className="relative z-10 flex flex-nowrap justify-center gap-x-sp-12 px-sp-16 pb-0 lg:hidden">
          {[1, 3, 6].map((id) => {
            const item = HERO_IMAGES.find((h) => h.id === id)
            if (!item?.src) return null
            const rotations = { 1: '-rotate-3', 3: '-rotate-1', 6: 'rotate-3' }
            return (
              <div
                key={id}
                className={`shrink-0 w-[30%] max-w-[108px] aspect-[3/4] overflow-hidden rounded-rd-4 border border-border-primary bg-surface-bg-highlight shadow-lg ${rotations[id] ?? ''}`}
              >
                <img src={item.src} alt="" className="size-full object-cover" />
              </div>
            )
          })}
        </div>
      </section>

      {/* ── Divider: 100px above + 100px below ──────────────────────────────── */}
      <div className="py-[100px] lg:py-[100px]">
        <Container>
          <div className="h-px w-full bg-brand-accent" aria-hidden />
        </Container>
      </div>

      {/* ── Bio statements — centred H2, 100px side padding ─────────────────── */}
      <section className="pb-[100px] mb-[100px]">
        <Container>
          <div className="mx-auto flex max-w-[860px] flex-col items-stretch gap-sp-40 text-center text-brand-accent">
            <p className="type-h2">
              I specialise in end-to-end journeys and product strategy for media and creative platforms —
              across TV, film, audio &amp; music production.
            </p>

            <div className="h-px w-full shrink-0 bg-brand-accent opacity-90" />

            <p className="type-h2">
              I designed an app that resulted in +100k installs and 4.8★ iOS rating.
            </p>

            <div className="h-px w-full shrink-0 bg-brand-accent opacity-90" />

            <p className="type-h2">
              I am currently in charge of the design and product strategy of a platform used by +650,000
              users.
            </p>
          </div>
        </Container>
      </section>

      {/* ── Book covers — centred H2 with 4 scattered images ─────────────────── */}
      {/*
        py-[100px] provides the 100px gap above (from blue-section bottom) and below.
        Images are absolutely positioned; text is z-10 and centred.
      */}
      {/* flex items-center centres the text vertically within the image area */}
      <section className="relative overflow-hidden min-h-[520px] py-[100px] border-t border-brand-accent border-b flex items-center justify-center">
        {ILLUSTRATION_IMAGES.map(({ id, src, style }) => (
          <div
            key={id}
            className="absolute hidden lg:block rounded-rd-4 bg-surface-bg-highlight border border-border-primary overflow-hidden"
            style={style}
          >
            {src && <img src={src} alt="" className="w-full h-full object-cover" />}
          </div>
        ))}

        <Container className="relative z-10 flex justify-center pointer-events-none">
          <div className="pointer-events-auto">
            <h2 className="font-heading text-h2 leading-h2 font-regular text-text-base text-center max-w-[500px]">
              I also love to create{' '}
              <span className="text-text-highlight">book covers</span> &amp;{' '}
              <span className="text-text-highlight">narrative illustrations</span>{' '}
              inspired by homes, interiors, and spaces.
            </h2>
          </div>
        </Container>
      </section>

      {/* ── Testimonials ─────────────────────────────────────────────────────── */}
      <section className="py-[100px]">
        <Container>
          <h2 className="font-heading text-h2 leading-h2 font-regular text-text-base text-center mb-[50px]">
            What people are saying
          </h2>

          <PageColumns columns={3}>
            {TESTIMONIALS.map(({ id, quote, credit }) => (
              <div key={id} className="flex flex-col gap-sp-16">
                <p className="type-body-sm text-text-base whitespace-pre-line">
                  {quote}
                </p>
                <p className="type-body-sm text-text-highlight">— {credit}</p>
              </div>
            ))}
          </PageColumns>
        </Container>
      </section>
    </>
  )
}
