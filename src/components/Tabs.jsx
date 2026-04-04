import Button from './Button'

// Tabs — segmented radio-style control using Button selected/deselected states
export default function Tabs({ tabs, active, onChange }) {
  return (
    <div role="tablist" className="inline-flex items-center gap-[24px]">
      {tabs.map((tab) => (
        <Button
          key={tab.id}
          role="tab"
          aria-selected={tab.id === active}
          variant={tab.id === active ? 'selected' : 'deselected'}
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
        </Button>
      ))}
    </div>
  )
}
