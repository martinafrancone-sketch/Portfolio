/**
 * Sticky in-page TOC for case studies. Labels are short; targets match section ids.
 */
export default function CaseStudySectionNav({ items }) {
  if (!items?.length) return null

  return (
    <nav
      aria-label="On this page"
      className="hidden xl:block w-[180px] shrink-0 sticky top-[96px] self-start pt-[96px] pb-sp-24 max-h-[calc(100dvh-88px)] overflow-y-auto overflow-x-hidden pr-sp-8 [scrollbar-gutter:stable]"
    >
      <p className="type-body-sm text-text-highlight opacity-60 mb-sp-12 uppercase tracking-wide">
        Sections
      </p>
      <ul className="flex flex-col gap-sp-6 border-l border-border-primary border-opacity-40 pl-sp-16">
        {items.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className="type-body-sm text-text-highlight hover:text-text-base transition-colors duration-200 block py-sp-4 leading-snug"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

/** Horizontal padding matches Container; main column holds sections (no nested Container px). */
export function CaseStudyPageShell({ navItems, children }) {
  return (
    <div className="w-full px-[20px] md:px-[100px]">
      <div className="flex gap-x-sp-32 xl:gap-x-[44px] items-start">
        <CaseStudySectionNav items={navItems} />
        <div className="min-w-0 flex-1 w-full">{children}</div>
      </div>
    </div>
  )
}
