// Container — constrained width wrapper using spacing tokens
export default function Container({ children, className = '', ...props }) {
  return (
    <div
      className={['mx-auto w-full max-w-[1200px] px-sp-24 md:px-sp-40', className].join(' ')}
      {...props}
    >
      {children}
    </div>
  )
}
