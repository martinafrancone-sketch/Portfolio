import { Link } from 'react-router-dom'
import Button from './Button'

// ProductCard — horizontal layout with image on the left and text on the right.
export default function ProductCard({
  title,
  company,
  year,
  to,
  image,
  logo,
  imageContain = false,
  /** When imageContain, background behind letterboxed image (e.g. match PNG matte colour). */
  containBackgroundClass,
  /** Extra classes on the <img> when imageContain (e.g. scale) so the art fills the frame. */
  containImageClassName = '',
  className = '',
}) {
  const containBg = containBackgroundClass ?? 'bg-surface-bg-highlight'
  return (
    <article
      className={[
        'flex flex-col md:flex-row gap-sp-24 md:gap-sp-40',
        'py-sp-40',
        className,
      ].join(' ')}
    >
      {/* Image with optional company logo overlay */}
      <div
        className={`relative w-full shrink-0 rounded-rd-8 overflow-hidden border border-border-primary md:w-[591px] md:h-[397px] aspect-video md:aspect-auto ${imageContain ? `${containBg} flex items-center justify-center p-sp-24` : 'bg-surface-bg-highlight'}`}
      >
        {image
          ? (
              <img
                src={image}
                alt={title}
                className={
                  imageContain
                    ? ['max-w-full max-h-full object-contain origin-center', containImageClassName].filter(Boolean).join(' ')
                    : 'w-full h-full object-cover'
                }
              />
            )
          : <div className="w-full h-full flex items-center justify-center">
              <span className="type-body-sm text-text-highlight opacity-40">Image</span>
            </div>
        }
        {logo && (
          <img
            src={logo}
            alt=""
            className="absolute top-sp-8 left-sp-8 object-contain rounded-[40px]"
            style={{ width: '199px', height: '134px' }}
          />
        )}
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
