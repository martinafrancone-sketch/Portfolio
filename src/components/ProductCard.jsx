import { Link } from 'react-router-dom'
import Button from './Button'

// ProductCard — horizontal layout with image on the left and text on the right.
export default function ProductCard({ title, company, year, to, className = '' }) {
  return (
    <article
      className={[
        'flex flex-col md:flex-row gap-sp-24 md:gap-sp-40',
        'py-sp-40',
        className,
      ].join(' ')}
    >
      {/* Image — 45% width on desktop, full width on mobile */}
      <div className="w-full md:w-[45%] shrink-0 aspect-video rounded-rd-8 overflow-hidden bg-surface-bg-highlight border border-border-primary">
        <div className="w-full h-full flex items-center justify-center">
          <span className="type-body-sm text-text-highlight opacity-40">Image</span>
        </div>
      </div>

      {/* Text content */}
      <div className="flex flex-col justify-center gap-sp-16">
        {year && (
          <span className="type-body-sm text-text-highlight opacity-60">{year}</span>
        )}
        <h3 className="type-h3 text-text-base">{title}</h3>
        {company && (
          <p className="type-body-md text-text-highlight">{company}</p>
        )}
        {to && (
          <div className="mt-sp-8">
            <Button as={Link} to={to} variant="deselected">
              View case study →
            </Button>
          </div>
        )}
      </div>
    </article>
  )
}
