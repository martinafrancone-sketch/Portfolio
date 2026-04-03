import Button from './Button'
import Card from './Card'

// ProductCard — horizontal layout with image on the left and text on the right.
// Used in the Design page Work tab.
export default function ProductCard({ title, description, tags = [], year, className = '' }) {
  return (
    <article
      className={[
        'flex flex-col md:flex-row gap-sp-24 md:gap-sp-40',
        'py-sp-40',
        'group',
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
        {/* Tags + year */}
        <div className="flex items-center flex-wrap gap-sp-8">
          {tags.map((tag) => (
            <Card.Tag key={tag}>{tag}</Card.Tag>
          ))}
          {year && (
            <span className="ml-auto type-body-sm text-text-highlight opacity-60">{year}</span>
          )}
        </div>

        {/* Title */}
        <h3 className="type-h3 text-text-base">{title}</h3>

        {/* Description */}
        <p className="type-body-md text-text-highlight">{description}</p>

        {/* CTA */}
        <div className="mt-sp-8">
          <Button size="sm" variant="ghost">
            View Case Study →
          </Button>
        </div>
      </div>
    </article>
  )
}
