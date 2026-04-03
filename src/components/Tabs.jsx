// Tabs — segmented radio-style control using button-on / button-off design tokens.
// The active tab uses the primary (light) surface; inactive uses the dark surface.

export default function Tabs({ tabs, active, onChange }) {
  return (
    <div
      role="tablist"
      className="inline-flex border border-border-primary rounded-rd-200 overflow-hidden"
    >
      {tabs.map((tab) => {
        const isActive = tab.id === active
        return (
          <button
            key={tab.id}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={[
              'px-sp-24 py-sp-16',
              'font-body text-body-md font-semibold',
              'transition-colors duration-200 cursor-pointer',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white-100',
              isActive
                ? 'bg-surface-button-on text-text-button-text'
                : 'bg-surface-button-off text-text-base hover:bg-surface-bg-highlight',
            ].join(' ')}
          >
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}
