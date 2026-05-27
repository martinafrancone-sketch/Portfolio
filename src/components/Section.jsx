// Section — vertical rhythm wrapper using spacing tokens
export default function Section({ children, className = '', id, ...props }) {
  return (
    <section
      id={id}
      className={['py-[100px]', className].join(' ')}
      {...props}
    >
      {children}
    </section>
  )
}

// ── Section header ───────────────────────────────────────────────────────────
Section.Header = function SectionHeader({ eyebrow, title, description, className = '' }) {
  return (
    <div className={['mb-[50px] flex flex-col gap-sp-16', className].join(' ')}>
      {eyebrow && (
        <span className="type-body-md font-bold text-text-highlight tracking-widest">
          {eyebrow}
        </span>
      )}
      {title && <h2 className="type-h2 text-text-base">{title}</h2>}
      {description && (
        <p className="type-body-md text-text-highlight max-w-[60ch]">{description}</p>
      )}
    </div>
  )
}
