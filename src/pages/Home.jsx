import { Link } from 'react-router-dom'
import Container from '../components/Container'
import Button from '../components/Button'

export default function Home() {
  return (
    <>
      <section className="relative mb-0 overflow-hidden">
        <Container className="relative z-10 flex min-h-0 justify-center pointer-events-none pt-[calc(112px+100px)] pb-[100px]">
          <div className="pointer-events-auto mx-auto w-full max-w-[min(100%,520px)] text-center">
            <h2 className="type-body-md text-text-base whitespace-pre-line">
              Hi, I'm Martina.
              {'\n'}
              I'm a Senior Product Designer and Illustrator based in London, UK.
            </h2>
          </div>
        </Container>
      </section>

      <section className="pb-[100px]">
        <Container>
          <div className="flex flex-col items-center gap-sp-24 text-center max-w-[860px] mx-auto">
            <p className="type-body-md text-text-base">
              I design end-to-end experiences for creative software, specialising in complex user
              journeys, product strategy, and the systems that connect products together.
            </p>
            <p className="type-body-md text-text-base">
              Most recently, I've been designing music production tools and virtual instruments at
              Native Instruments.
            </p>
            <Button as={Link} to="/design" variant="deselected">
              View work
            </Button>
          </div>
        </Container>
      </section>
    </>
  )
}
