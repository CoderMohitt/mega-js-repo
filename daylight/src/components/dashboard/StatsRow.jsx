import { useTasks } from '../../context/TaskContext'

function StatCard({ label, children }) {
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <p className="text-[13px] text-muted">{label}</p>
      {children}
    </div>
  )
}

export default function StatsRow() {
  const { stats } = useTasks()

  const priorityNote =
    stats.highPriority > 0
      ? `${stats.highPriority} high priority`
      : 'Nothing urgent'

  const momentumNote =
    stats.completedToday > 0
      ? "You're building momentum"
      : 'Your first win is waiting'

  return (
    <section
      aria-label="Today at a glance"
      className="grid grid-cols-1 gap-4 md:grid-cols-3"
    >
      <StatCard label="Remaining today">
        <p className="mt-3 text-[32px] font-semibold leading-none text-ink">
          {stats.remaining}
        </p>
        <p className="mt-4 text-xs text-muted">{priorityNote}</p>
      </StatCard>

      <StatCard label="Completed today">
        <p className="mt-3 text-[32px] font-semibold leading-none text-ink">
          {stats.completedToday}
        </p>
        <p className="mt-4 text-xs text-muted">{momentumNote}</p>
      </StatCard>

      <StatCard label="Weekly progress">
        <div className="mt-3 flex items-center justify-between gap-4">
          <p className="text-[32px] font-semibold leading-none text-ink">
            {stats.weekPercent}%
          </p>
          <div
            role="progressbar"
            aria-valuenow={stats.weekPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Weekly progress"
            className="h-1.5 w-24 overflow-hidden rounded-full bg-line"
          >
            <div
              className="h-full rounded-full bg-brand transition-[width] duration-500"
              style={{ width: `${stats.weekPercent}%` }}
            />
          </div>
        </div>
        <p className="mt-4 text-xs text-muted">
          {stats.weekDone} of {stats.weekTotal} tasks completed
        </p>
      </StatCard>
    </section>
  )
}