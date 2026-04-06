import Container from './Container'

export const CASE_STUDY_IMG_BORDER =
  'rounded-rd-8 border border-white-100 box-border'

/** Editorial width; 100px vertical rhythm between major blocks */
export function CaseStudyContentColumn({ children, className = '' }) {
  return (
    <div
      className={['w-full max-w-[1058px] mx-auto flex flex-col gap-[100px]', className].join(' ')}
    >
      {children}
    </div>
  )
}

export function CaseStudyTitleDivider() {
  return <div className="h-px w-full bg-brand-accent opacity-90" />
}

/** Letterboxed contain inside bordered frame */
export function CaseStudyBigFigure({ src, alt }) {
  return (
    <div
      className={[
        'w-full flex items-center justify-center bg-black-100 min-h-0 overflow-hidden',
        CASE_STUDY_IMG_BORDER,
      ].join(' ')}
    >
      <img src={src} alt={alt} className="w-full h-auto max-w-full object-contain" loading="lazy" />
    </div>
  )
}

export function CaseStudySmallFigure({ src, alt }) {
  return (
    <div
      className={[
        'w-full max-w-[512px] mx-auto flex items-center justify-center bg-black-100 min-h-0 overflow-hidden',
        CASE_STUDY_IMG_BORDER,
      ].join(' ')}
    >
      <img src={src} alt={alt} className="w-full h-auto object-contain" loading="lazy" />
    </div>
  )
}

export function CaseStudyArrowCallout({ children }) {
  return (
    <div className="flex gap-sp-16 items-start type-body-md text-text-base">
      <span className="text-text-highlight shrink-0 font-semibold" aria-hidden>
        →
      </span>
      <span className="min-w-0">{children}</span>
    </div>
  )
}

export function CaseStudyWhyImageRow({ src, alt, callouts }) {
  return (
    <div className="flex flex-col xl:flex-row gap-y-[100px] xl:gap-y-0 xl:gap-x-[44px] items-start w-full">
      <div className="w-full min-w-0 xl:flex-1">
        <CaseStudyBigFigure src={src} alt={alt} />
      </div>
      <ul className="flex flex-col gap-sp-16 list-none pl-0 w-full xl:w-[300px] xl:shrink-0 xl:pt-sp-8">
        {callouts.map((text) => (
          <li key={text} className="flex gap-sp-16 items-start type-body-md text-text-base">
            <span className="text-text-highlight shrink-0 font-semibold" aria-hidden>
              →
            </span>
            <span>{text}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export { Container }
