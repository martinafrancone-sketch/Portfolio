// PageBio — full-width centered statement used at the top of Design and Illustration pages.
// Pass children as JSX so callers can wrap individual words in <Mark> for highlight colour.

import Container from './Container'

export function Mark({ children }) {
  return <span className="text-text-highlight">{children}</span>
}

export default function PageBio({ children, className = '' }) {
  return (
    <section
      className={[
        'pb-[100px]',
        'pt-[220px]',
        className,
      ].join(' ')}
    >
      <Container>
        <h2 className="font-heading text-h2 leading-h2 font-regular text-text-base text-center max-w-[760px] mx-auto">
          {children}
        </h2>
      </Container>
    </section>
  )
}
