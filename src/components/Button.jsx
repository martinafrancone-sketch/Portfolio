// Button — design tokens: Surface.Button + Text + Sizes
// Figma-exported states: selected, deselected, link-selected, link-deselected
// Regular buttons: flexible width via padding, fixed height 44px, rd-8
// Link buttons:    text-only, no background, underline controls active state

// Base for filled buttons (selected / deselected)
export const BUTTON_BASE =
  'inline-flex items-center justify-center ' +
  'h-[44px] px-sp-16 ' +
  'font-body text-body-md font-semibold ' +
  'rounded-rd-8 ' +
  'transition-colors duration-200 cursor-pointer ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white-100'

// Base for link-style buttons (link-selected / link-deselected)
export const LINK_BUTTON_BASE =
  'inline-flex items-center justify-center ' +
  'font-body text-body-md font-semibold ' +
  'transition-colors duration-200 cursor-pointer ' +
  'focus-visible:outline-none'

export const BUTTON_VARIANTS = {
  // Filled states
  selected:
    'bg-surface-button-on text-text-button-text ' +
    'hover:bg-surface-button-hover hover:text-text-button-text',
  deselected:
    'bg-surface-button-off text-text-base ' +
    'hover:bg-surface-button-hover hover:text-text-button-text',
  // Link states — white text, no background, underline signals active
  'link-selected':
    'bg-transparent text-text-base underline underline-offset-4',
  'link-deselected':
    'bg-transparent text-text-base no-underline hover:text-text-highlight',
}

const LINK_VARIANTS = new Set(['link-selected', 'link-deselected'])

export default function Button({
  children,
  variant = 'deselected',
  className = '',
  as: Tag = 'button',
  ...props
}) {
  const isLink = LINK_VARIANTS.has(variant)
  return (
    <Tag
      className={[
        isLink ? LINK_BUTTON_BASE : BUTTON_BASE,
        BUTTON_VARIANTS[variant] ?? BUTTON_VARIANTS.deselected,
        className,
      ].join(' ')}
      {...props}
    >
      {children}
    </Tag>
  )
}
