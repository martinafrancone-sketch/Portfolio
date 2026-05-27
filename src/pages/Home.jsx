import { Link } from 'react-router-dom'
import Container from '../components/Container'

// ── Data ─────────────────────────────────────────────────────────────────────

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
      <section className="relative mb-0 overflow-hidden">
        <Container className="relative z-10 flex min-h-0 justify-center pointer-events-none pt-[calc(112px+100px)] pb-[100px]">
          <div className="pointer-events-auto mx-auto w-full max-w-[min(100%,520px)] text-center">
            <h2 className="type-body-md font-bold text-text-base whitespace-pre-line">
              Hi, I'm Martina.
              {'\n'}
              I'm a{' '}
              <Link to="/design" className="underline text-text-highlight">
                Senior Product Designer
              </Link>{' '}
              and
              {'\n'}
              <Link to="/illustration" className="underline text-text-highlight">
                Illustrator
              </Link>{' '}
              based in London, UK.
            </h2>
          </div>
        </Container>
      </section>

      {/* ── Image under hero text ───────────────────────────────────────────── */}
      <section className="pb-[100px]">
        <Container className="flex justify-center">
          <div className="w-full max-w-[860px] rounded-rd-8 overflow-hidden bg-surface-bg-highlight">
            <img
              src="/Photos/IMG_3345.jpeg"
              alt="Martina Francone"
              className="w-full h-auto object-cover"
            />
          </div>
        </Container>
      </section>

      {/* ── Art statement ───────────────────────────────────────────────────── */}
      <section>
        <Container>
          <p className="type-body-md text-text-base text-center max-w-[860px] mx-auto whitespace-pre-line">
            {"As an artist, my work combines folk surrealism,\neveryday life, and the quiet poetry of the natural world."}
          </p>
        </Container>
      </section>

      <div className="py-[100px]">
        <Container>
          <div className="h-px w-full bg-brand-accent" aria-hidden />
        </Container>
      </div>

      {/* ── Artist image + designer statement ───────────────────────────────── */}
      <section className="pb-[100px]">
        <Container>
          <p className="type-body-md text-text-base text-center max-w-[860px] mx-auto whitespace-pre-line">
            As a designer, I specialise in user journeys and product strategy{'\n'}
            for media and creative platforms.{'\n'}
            I'm currently designing music production creative tools at{' '}
            <a
              href="https://www.native-instruments.com/en/"
              target="_blank"
              rel="noreferrer"
              className="underline text-text-highlight"
            >
              Native Instruments
            </a>
            .
          </p>
        </Container>
      </section>

    </>
  )
}
