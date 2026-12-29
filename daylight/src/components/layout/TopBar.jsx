import { useEffect, useRef } from 'react'
import { ChevronRight, Plus, Search } from 'lucide-react'
import { LISTS } from '../../data/mockData'
import { useTasks } from '../../context/TaskContext'
import Button from '../ui/Button'

const VIEW_LABELS = {
  inbox: 'Inbox',
  today: 'Today',
  upcoming: 'Upcoming',
  completed: 'Completed',
}

function getViewLabel(view) {
  if (view.startsWith('list:')) {
    const id = view.slice(5)
    return LISTS.find((l) => l.id === id)?.name ?? id
  }
  return VIEW_LABELS[view] ?? 'Today'
}

const isMac =
  typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform)

export default function TopBar() {
  const { view, search, setSearch, openModal } = useTasks()
  const searchRef = useRef(null)

  // Cmd/Ctrl + K focuses the search box
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        searchRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <header className="flex items-center justify-between gap-4">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm">
        <span className="text-muted">My workspace</span>
        <ChevronRight className="size-4 text-muted" />
        <span className="font-medium text-ink">{getViewLabel(view)}</span>
      </nav>

      <div className="flex items-center gap-5">
        {/* Search */}
        <label className="relative hidden w-64 sm:block">
          <span className="sr-only">Search your tasks</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 size-[18px] -translate-y-1/2 text-muted" />
          <input
            ref={searchRef}
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') e.currentTarget.blur()
            }}
            placeholder="Search your tasks"
            className="h-10 w-full rounded-lg bg-sidebar pl-10 pr-14 text-sm text-ink outline-none transition placeholder:text-muted focus:bg-surface focus:ring-2 focus:ring-brand/30"
          />
          <kbd className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 font-sans text-[11px] text-muted">
            {isMac ? '⌘ K' : 'Ctrl K'}
          </kbd>
        </label>

        <Button variant="primary" size="lg" onClick={openModal}>
          <Plus className="size-[18px]" />
          New task
        </Button>
      </div>
    </header>
  )
}