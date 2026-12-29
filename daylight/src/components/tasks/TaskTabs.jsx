import { useTasks } from '../../context/TaskContext'

const TABS = [
  { id: 'all', label: 'All tasks' },
  { id: 'active', label: 'Active' },
  { id: 'completed', label: 'Completed' },
]

export default function TaskTabs() {
  const { tab, setTab, tabCounts } = useTasks()

  return (
    <div role="tablist" aria-label="Task filter" className="flex gap-6">
      {TABS.map(({ id, label }) => {
        const selected = tab === id
        return (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => setTab(id)}
            className={`-mb-px cursor-pointer border-b-2 pb-3 text-sm transition-colors ${
              selected
                ? 'border-brand font-semibold text-brand'
                : 'border-transparent text-muted hover:text-ink'
            }`}
          >
            {label}
            <span className="ml-1.5 text-[13px]">{tabCounts[id]}</span>
          </button>
        )
      })}
    </div>
  )
}