// Card — uses Surface + Border + Spacing tokens
export default function Card({
  children,
  className = '',
  hover = true,
  ...props
}) {
  return (
    <article
      className={[
        'bg-surface-bg-highlight',
        'border border-border-primary',
        'rounded-rd-8',
        'p-sp-24',
        'flex flex-col gap-sp-16',
        hover && 'transition-colors duration-200 hover:bg-surface-bg-highlight-blue',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </article>
  )
}

// ── Card sub-components ──────────────────────────────────────────────────────

Card.Image = function CardImage({ src, alt = '', className = '' }) {
  return (
    <div className={['w-full aspect-video overflow-hidden rounded-rd-4', className].join(' ')}>
      {src ? (
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
      ) : (
        <div className="w-full h-full bg-surface-bg-base flex items-center justify-center">
          <span className="text-text-highlight text-body-sm">No image</span>
        </div>
      )}
    </div>
  )
}

Card.Tag = function CardTag({ children, className = '' }) {
  return (
    <span
      className={[
        'inline-block px-sp-8 py-sp-4',
        'rounded-rd-200',
        'border border-border-primary',
        'text-text-highlight font-body text-body-sm',
        className,
      ].join(' ')}
    >
      {children}
    </span>
  )
}

Card.Title = function CardTitle({ children, className = '' }) {
  return (
    <h3 className={['type-h3 text-text-base', className].join(' ')}>{children}</h3>
  )
}

Card.Body = function CardBody({ children, className = '' }) {
  return (
    <p className={['type-body-sm text-text-highlight', className].join(' ')}>{children}</p>
  )
}

Card.Footer = function CardFooter({ children, className = '' }) {
  return (
    <div className={['flex items-center gap-sp-8 mt-auto', className].join(' ')}>
      {children}
    </div>
  )
}
