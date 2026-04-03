// PageBio — full-width centered statement used at the top of Design and Illustration pages.
// Pass children as JSX so callers can wrap individual words in <Mark> for highlight colour.

export function Mark({ children }) {
  return <span className="text-text-highlight">{children}</span>
}

export default function PageBio({ children, className = '' }) {
  return (
    <section
      className={[
        // 100px padding all sides; top adds navbar clearance (~80px) on top of the 100px
        'px-sp-24 md:px-[100px]',
        'pb-[100px]',
        'pt-[180px] md:pt-[200px]',
        className,
      ].join(' ')}
    >
      <h2 className="font-heading text-h2 leading-h2 font-bold text-text-base text-center max-w-[760px] mx-auto">
        {children}
      </h2>
    </section>
  )
}
