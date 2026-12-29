import {
  CalendarCheck,
  CalendarDays,
  Check,
  ChevronDown,
  Inbox,
  Plus,
  Settings,
  SquareCheck,
} from 'lucide-react'
import { LISTS } from '../../data/mockData'
import { useTasks } from '../../context/TaskContext'

const NAV = [
  { id: 'inbox', label: 'Inbox', icon: Inbox },
  { id: 'today', label: 'Today', icon: CalendarCheck },
  { id: 'upcoming', label: 'Upcoming', icon: CalendarDays },
  { id: 'completed', label: 'Completed', icon: Check },
]

// Full class names so Tailwind can detect them
const DOT = {
  work: 'bg-dot-work',
  personal: 'bg-dot-personal',
  learning: 'bg-dot-learning',
}

function NavButton({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      className={`flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[15px] transition-colors ${
        active
          ? 'bg-tint-line font-semibold text-brand'
          : 'text-muted hover:bg-tint hover:text-ink'
      }`}
    >
      {children}
    </button>
  )
}

export default function Sidebar() {
  const { view, setView, setTab, counts } = useTasks()

  const go = (next) => {
    setView(next)
    setTab('all')
  }

  return (
    <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col overflow-y-auto bg-sidebar px-5 py-7 lg:flex">
      {/* Logo */}
      <div className="flex items-center gap-3 px-1">
        <span className="flex size-9 items-center justify-center rounded-lg bg-brand text-white">
          <SquareCheck className="size-5" strokeWidth={2.2} />
        </span>
        <span className="text-[26px] font-semibold tracking-tight text-ink">
          daylight
        </span>
      </div>

      {/* Workspace switcher (display only) */}
      <button
        type="button"
        className="mt-7 flex w-full cursor-pointer items-center justify-between rounded-lg border border-line bg-surface px-3 py-2.5 text-sm text-ink"
      >
        Personal workspace
        <ChevronDown className="size-4 text-muted" />
      </button>

      {/* Main views */}
      <nav className="mt-8 flex flex-col gap-1" aria-label="Views">
        {NAV.map(({ id, label, icon: Icon }) => (
          <NavButton key={id} active={view === id} onClick={() => go(id)}>
            <Icon className="size-5 shrink-0" strokeWidth={1.8} />
            <span className="flex-1">{label}</span>
            <span className="text-xs font-medium">{counts[id]}</span>
          </NavButton>
        ))}
      </nav>

      {/* My lists */}
      <div className="mt-9 flex items-center justify-between px-3">
        <h2 className="text-[11px] font-semibold uppercase tracking-widest text-muted">
          My lists
        </h2>
        <button
          type="button"
          aria-label="Add list"
          className="cursor-pointer text-muted transition-colors hover:text-ink"
        >
          <Plus className="size-4" />
        </button>
      </div>

      <div className="mt-3 flex flex-col gap-1">
        {LISTS.map((list) => (
          <NavButton
            key={list.id}
            active={view === `list:${list.id}`}
            onClick={() => go(`list:${list.id}`)}
          >
            <span className={`size-2 shrink-0 rounded-full ${DOT[list.id]}`} />
            <span className="flex-1 text-sm">{list.name}</span>
            <span className="text-xs">{counts.byList[list.id] ?? 0}</span>
          </NavButton>
        ))}
      </div>

      {/* Encouragement card */}
      <div className="mt-8 rounded-xl border border-tint-line bg-tint p-4">
        <p className="text-[15px] font-semibold leading-snug text-brand">
          A little progress, every day.
        </p>
        <p className="mt-2 text-[13px] leading-relaxed text-muted">
          Make room for what matters. One task at a time.
        </p>
      </div>

      {/* Footer pushed to the bottom */}
      <div className="mt-auto pt-8">
        <button
          type="button"
          className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] text-muted transition-colors hover:bg-tint hover:text-ink"
        >
          <Settings className="size-5" strokeWidth={1.8} />
          Settings
        </button>

        <div className="mt-5 px-3">
          <p className="text-sm font-semibold text-ink">Alex Morgan</p>
          <p className="mt-0.5 text-xs text-muted">Personal account</p>
        </div>
      </div>
    </aside>
  )
}