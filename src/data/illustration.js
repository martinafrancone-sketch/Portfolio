const makeImages = (section, count) =>
  Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    alt: `${section} — ${i + 1}`,
  }))

export const illustrationSections = [
  {
    id: 1,
    title: 'Selected client work',
    images: makeImages('Selected client work', 4),
  },
  {
    id: 2,
    title: 'Book covers',
    images: makeImages('Book covers', 12),
  },
  {
    id: 3,
    title: 'Personal illustration',
    images: makeImages('Personal illustration', 12),
  },
  {
    id: 4,
    title: 'Sketches',
    images: makeImages('Sketches', 12),
  },
]
