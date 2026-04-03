// Button component — design tokens: Surface.Button + Text.button-text + Sizes
const VARIANTS = {
  primary:
    'bg-surface-button-on text-text-button-text border border-border-primary ' +
    'hover:bg-surface-button-hover active:bg-surface-button-off active:text-text-base',
  ghost:
    'bg-transparent text-text-base border border-border-primary ' +
    'hover:bg-surface-bg-highlight active:bg-surface-button-off',
  dark:
    'bg-surface-button-off text-text-base border border-border-primary ' +
    'hover:bg-surface-bg-highlight-blue active:bg-blue-100',
}

const SIZES = {
  sm: 'px-sp-16 py-sp-8 text-body-sm',
  md: 'px-sp-24 py-sp-16 text-body-md',
  lg: 'px-sp-40 py-sp-24 text-body-lg',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  as: Tag = 'button',
  ...props
}) {
  return (
    <Tag
      className={[
        'inline-flex items-center justify-center gap-8',
        'font-body font-semibold',
        'rounded-rd-200',
        'transition-colors duration-200 cursor-pointer',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white-100',
        VARIANTS[variant] ?? VARIANTS.primary,
        SIZES[size] ?? SIZES.md,
        className,
      ].join(' ')}
      {...props}
    >
      {children}
    </Tag>
  )
}
