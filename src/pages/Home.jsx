// ── Data ─────────────────────────────────────────────────────────────────────

// Hero: 8 scattered images — top images start at 212px (100px below the ~112px navbar)
const HERO_IMAGES = [
  // Left cluster
  { id: 1, style: { top: '215px',   left: '5%',   width: '115px', height: '155px', transform: 'rotate(-3deg)' } },
  { id: 2, style: { top: '212px',   left: '17%',  width: '140px', height: '185px', transform: 'rotate(2deg)'  } },
  { id: 3, style: { bottom: '90px', left: '4%',   width: '150px', height: '198px', transform: 'rotate(-1deg)' } },
  { id: 4, style: { bottom: '40px', left: '18%',  width: '128px', height: '170px', transform: 'rotate(3deg)'  } },
  // Right cluster
  { id: 5, style: { top: '212px',   right: '18%', width: '125px', height: '165px', transform: 'rotate(-2deg)' } },
  { id: 6, style: { top: '218px',   right: '4%',  width: '138px', height: '182px', transform: 'rotate(3deg)'  } },
  { id: 7, style: { bottom: '80px', right: '18%', width: '125px', height: '168px', transform: 'rotate(1deg)'  } },
  { id: 8, style: { bottom: '35px', right: '4%',  width: '135px', height: '178px', transform: 'rotate(-2deg)' } },
]

// Book-covers section: 4 scattered images (same idea as hero, fewer images)
const ILLUSTRATION_IMAGES = [
  { id: 1, style: { top: '40px',    left: '5%',   width: '170px', height: '225px', transform: 'rotate(-2deg)' } },
  { id: 2, style: { bottom: '55px', left: '10%',  width: '155px', height: '205px', transform: 'rotate(2deg)'  } },
  { id: 3, style: { top: '35px',    right: '5%',  width: '165px', height: '220px', transform: 'rotate(2deg)'  } },
  { id: 4, style: { bottom: '50px', right: '10%', width: '158px', height: '210px', transform: 'rotate(-2deg)' } },
]

const CASE_STUDIES = [
  { id: 1, label: 'Native Instruments' },
  { id: 2, label: 'Sky'                },
  { id: 3, label: 'Bauer Media Group'  },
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
      {/* ── Hero — scattered images around centred H2 ────────────────────────── */}
      {/*
        mb-[100px] → 100px gap to the blue section below.
        Top images start at top-[212px] → 100px below the ~112px sticky navbar.
      */}
      {/*
        pt-[112px] = navbar height, so flex items-center distributes the
        remaining space and centres the text in the visible area below the nav.
      */}
      <section className="relative overflow-hidden min-h-[700px] flex items-center justify-center pt-[112px] mb-[100px]">
        {HERO_IMAGES.map(({ id, style }) => (
          <div
            key={id}
            className="absolute hidden lg:block rounded-rd-4 bg-surface-bg-highlight border border-border-primary"
            style={style}
          />
        ))}

        {/* Text is a normal flex child — centred by parent flex */}
        <div className="relative z-10">
          <h2 className="font-heading text-h2 leading-h2 font-regular text-text-base text-center max-w-[500px]">
            Hi, I'm Martina.
            <br />
            I'm a senior product designer and illustrator, based in London, UK.
          </h2>
        </div>
      </section>

      {/* ── Blue bio + case-study images ─────────────────────────────────────── */}
      {/*
        No items constraint → both columns stretch to equal height.
        bg-blue-100 on the flex-1 div fills the full column height automatically.
        Right column: flex-1 images fill the column without buttons.
      */}
      <section className="flex flex-col md:flex-row">

        {/* Left — blue panel */}
        <div className="flex-1 bg-blue-100 p-[50px]">
          <p className="font-heading text-h2 leading-h2 font-regular text-text-base">
            I specialise in end-to-end journeys and product strategy for media
            and creative platforms — across TV, film, audio &amp; music
            production.
          </p>

          <div className="my-sp-40 h-px bg-text-base opacity-20" />

          <p className="font-heading text-h2 leading-h2 font-regular text-text-base">
            I designed an app that resulted in +100k installs and 4.8★ iOS
            rating.
          </p>

          <div className="my-sp-40 h-px bg-text-base opacity-20" />

          <p className="font-heading text-h2 leading-h2 font-regular text-text-base">
            I am currently in charge of the design and product strategy of a
            platform used by +650,000 users.
          </p>
        </div>

        {/* Right — 3 case-study images, each flex-1 so they fill the column
            to exactly match the blue panel height */}
        <div className="hidden md:flex w-[45%] shrink-0 flex-col gap-sp-16 p-sp-40">
          {CASE_STUDIES.map(({ id, label }) => (
            <div
              key={id}
              className="flex-1 w-full rounded-rd-8 bg-surface-bg-highlight border border-border-primary flex items-center justify-center"
            >
              <span className="type-body-sm text-text-highlight opacity-40">
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* Mobile fallback — stacked below text */}
        <div className="md:hidden flex flex-col gap-sp-16 p-sp-24">
          {CASE_STUDIES.map(({ id, label }) => (
            <div
              key={id}
              className="w-full aspect-video rounded-rd-8 bg-surface-bg-highlight border border-border-primary flex items-center justify-center"
            >
              <span className="type-body-sm text-text-highlight opacity-40">
                {label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Book covers — centred H2 with 4 scattered images ─────────────────── */}
      {/*
        py-[100px] provides the 100px gap above (from blue-section bottom) and below.
        Images are absolutely positioned; text is z-10 and centred.
      */}
      {/* flex items-center centres the text vertically within the image area */}
      <section className="relative overflow-hidden min-h-[520px] py-[100px] px-[100px] border-t border-border-primary border-b flex items-center justify-center">
        {ILLUSTRATION_IMAGES.map(({ id, style }) => (
          <div
            key={id}
            className="absolute hidden lg:block rounded-rd-4 bg-surface-bg-highlight border border-border-primary"
            style={style}
          />
        ))}

        <div className="relative z-10">
          <h2 className="font-heading text-h2 leading-h2 font-regular text-text-base text-center max-w-[500px]">
            I also love to create book covers &amp; narrative illustrations
            inspired by homes, interiors, and spaces.
          </h2>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────────────────────────── */}
      <section className="py-[100px] px-[100px]">
        <h2 className="font-heading text-h2 leading-h2 font-regular text-text-base text-center mb-[50px]">
          What people are saying
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-sp-40">
          {TESTIMONIALS.map(({ id, quote, credit }) => (
            <div key={id} className="flex flex-col gap-sp-16">
              <p className="type-body-sm text-text-base whitespace-pre-line">
                {quote}
              </p>
              <p className="type-body-sm text-text-highlight">— {credit}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
