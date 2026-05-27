import { Link } from 'react-router-dom'
import PageBio, { Mark } from '../components/PageBio'
import Section from '../components/Section'
import Container, { PageColumns } from '../components/Container'
import { illustrationSections } from '../data/illustration'

const SELECTED_CLIENTS =
  'Armani | Sony Pictures Italy | United Nations | Second Home | Mondadori | Torino Graphic Days'

// Most recent first
const EXHIBITIONS = [
  'Green Alley Studios — London, UK 2025 | St.art Gallery — London, UK 2024 | Book launch & solo exhibition — London, UK 2024 | Solo exhibition at Second Home — London, UK 2022 | Dog & Bone Gallery — Brighton, UK 2021 | Torino Graphic Days — Turin, Italy 2018 | Cinematica Festival — Ancona, Italy 2018 | Torino Graphic Days — Turin, Italy 2017 | Be Alternative Festival — Cosenza, Italy 2017 | Astoria — Turin, Italy 2017',
]

export default function Illustration() {
  return (
    <>
      {/* ── Centred bio statement ──────────────────────────────────────────── */}
      <PageBio>
        I've been a <Mark>freelance illustrator</Mark> for the past{' '}
        <Mark>10+</Mark> years, creating{' '}
        <Mark>book covers</Mark> &amp;{' '}
        <Mark>narrative illustrations</Mark> inspired by homes, interiors, and
        spaces. I'm drawn to quiet details, using illustration to tell stories.
      </PageBio>

      {/* ── Illustration sections ──────────────────────────────────────────── */}
      <Container>
        <Section>
          <div className="flex flex-col gap-[100px]">
            {illustrationSections.map((section) => (
              <div key={section.id} className={section.id === 2 ? 'mb-[100px]' : ''}>
                {/* 50px between section title and content below */}
                <h2 className="type-h2 text-text-base mb-[100px] text-center">{section.title}</h2>

                {/* Left-aligned image grid — starts flush with the section title */}
                <div className="flex flex-wrap justify-center gap-x-[44px] gap-y-[50px]">
                  {section.images.map((img) => {
                    const inner = (
                      <>
                        <div
                          className="rounded-rd-4 overflow-hidden bg-surface-bg-highlight shrink-0"
                          style={{ width: '247px', height: '353px' }}
                        >
                          {img.src ? (
                            <img
                              src={img.src}
                              alt={img.alt}
                              className="w-full h-full object-cover"
                            />
                          ) : null}
                        </div>
                        {img.caption && (
                          <p className={`type-body-sm text-text-highlight${img.to ? ' underline' : ''}`}>
                            {img.caption}
                          </p>
                        )}
                      </>
                    )
                    return img.to ? (
                      <Link
                        key={img.id}
                        to={img.to}
                        className="flex flex-col gap-sp-8 group"
                        style={{ width: '247px' }}
                      >
                        {inner}
                      </Link>
                    ) : (
                      <div key={img.id} className="flex flex-col gap-sp-8" style={{ width: '247px' }}>
                        {inner}
                      </div>
                    )
                  })}
                </div>

                {/* Selected clients + Exhibitions — shown only after section 1 */}
                {section.id === 1 && (
                  <div className="mt-[150px] mb-[100px]">
                    <PageColumns>
                    {/* Selected clients */}
                    <div className="flex flex-col gap-[50px]">
                      <h3 className="type-h3 text-text-base">Selected clients</h3>
                      <p className="type-body-sm text-text-highlight">{SELECTED_CLIENTS}</p>
                    </div>

                    {/* Exhibitions */}
                    <div className="flex flex-col gap-[50px]">
                      <h3 className="type-h3 text-text-base">Exhibitions</h3>
                      <ul className="flex flex-col gap-sp-8">
                        {EXHIBITIONS.map((entry) => (
                          <li key={entry} className="type-body-sm text-text-highlight">
                            {entry}
                          </li>
                        ))}
                      </ul>
                    </div>
                    </PageColumns>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Section>
      </Container>
    </>
  )
}
