import PageBio, { Mark } from '../components/PageBio'
import Section from '../components/Section'
import Container from '../components/Container'
import { illustrationSections } from '../data/illustration'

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
      <Section>
        <Container>
          <div className="flex flex-col gap-[100px]">
            {illustrationSections.map((section) => (
              <div key={section.id}>
                <h2 className="type-h2 text-text-base mb-sp-24">{section.title}</h2>
                <div className="flex flex-wrap justify-center gap-x-[24px] gap-y-[50px]">
                  {section.images.map((img) => (
                    <div
                      key={img.id}
                      className="shrink-0 rounded-rd-4 overflow-hidden bg-surface-bg-highlight"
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
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </>
  )
}
