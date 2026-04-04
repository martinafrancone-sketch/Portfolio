/**
 * Site-wide horizontal gutter: full viewport width with consistent left/right inset.
 * Use to wrap page sections so copy and grids align across routes.
 *
 * Mobile: 20px — md+: 100px (matches design intent on narrow viewports).
 */
export default function Container({ children, className = '', as: Tag = 'div', ...props }) {
  return (
    <Tag
      className={['w-full max-w-none px-[20px] md:px-[100px]', className].filter(Boolean).join(' ')}
      {...props}
    >
      {children}
    </Tag>
  )
}

/**
 * Responsive column layout: single column on small screens, N columns on md+ with 44px gutters.
 */
export function PageColumns({ children, columns = 2, className = '' }) {
  const mdCols =
    columns === 3 ? 'md:grid-cols-3' : columns === 2 ? 'md:grid-cols-2' : ''
  return (
    <div
      className={['grid grid-cols-1 gap-[44px]', mdCols, className].filter(Boolean).join(' ')}
    >
      {children}
    </div>
  )
}
