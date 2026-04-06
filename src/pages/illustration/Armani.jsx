import { Link } from 'react-router-dom'
import Container from '../../components/Container'

const BASE = '/Illustrations'

const IMAGES = [
  { id: 1, src: `${BASE}/IMG_2246.jpg`, alt: 'Emporio Armani 2025 — 1' },
  { id: 2, src: `${BASE}/IMG_2244.jpg`, alt: 'Emporio Armani 2025 — 2' },
  { id: 3, src: `${BASE}/IMG_2245.jpg`, alt: 'Emporio Armani 2025 — 3' },
  { id: 4, src: `${BASE}/IMG_2249.jpg`, alt: 'Emporio Armani 2025 — 4' },
]

export default function Armani() {
  return (
    <div className="pt-[112px]">
      <Container>
        <div className="py-[100px] flex flex-col gap-[50px]">

          {/* Back link */}
          <Link
            to="/illustration"
            className="type-body-sm text-text-highlight hover:text-text-base transition-colors"
          >
            ← Illustration
          </Link>

          {/* Mobile: one image per row, scroll vertically; desktop: centred wrap */}
          <div className="flex flex-col items-center gap-y-[50px] md:flex-row md:flex-wrap md:justify-center md:gap-x-[44px] md:gap-y-[50px]">
            {IMAGES.map((img) => (
              <div
                key={img.id}
                className="h-[353px] w-full max-w-[247px] shrink-0 overflow-hidden rounded-rd-4 bg-surface-bg-highlight md:w-[247px]"
              >
                {img.src && (
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="size-full object-cover"
                  />
                )}
              </div>
            ))}
          </div>

          {/* Description */}
          <div className="flex flex-col gap-sp-8">
            <h3 className="type-h3 text-text-base">Emporio Armani 2025</h3>
            <p className="type-body-md text-text-highlight">Milan design week branding</p>
          </div>

        </div>
      </Container>
    </div>
  )
}
