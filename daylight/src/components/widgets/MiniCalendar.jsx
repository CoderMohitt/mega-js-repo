import { useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { TODAY } from '../../data/mockData'
import {
  getMonthGrid,
  monthLabel,
  parseKey,
  shiftMonth,
} from '../../utils/calendar'
import { useTasks } from '../../context/TaskContext'

const WEEKDAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

export default function MiniCalendar() {
  const { tasks } = useTasks()

  const start = parseKey(TODAY)
  const [{ year, month }, setCursor] = useState({
    year: start.year,
    month: start.month,
  })

  const cells = useMemo(() => getMonthGrid(year, month, TODAY), [year, month])

  // Days that still have unfinished tasks get a small dot
  const busyDays = useMemo(
    () => new Set(tasks.filter((t) => !t.completed).map((t) => t.dueDate)),
    [tasks],
  )

  const go = (delta) => setCursor((c) => shiftMonth(c.year, c.month, delta))

  return (
    <section
      aria-label="Calendar"
      className="rounded-xl border border-line bg-surface p-5"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-[15px] font-semibold text-ink">
          {monthLabel(year, month)}
        </h2>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous month"
            className="flex size-7 cursor-pointer items-center justify-center rounded-md text-muted transition-colors hover:bg-tint hover:text-ink"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next month"
            className="flex size-7 cursor-pointer items-center justify-center rounded-md text-muted transition-colors hover:bg-tint hover:text-ink"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-7 gap-y-1 text-center">
        {WEEKDAYS.map((d, i) => (
          <span key={i} className="pb-2 text-[11px] font-medium text-muted">
            {d}
          </span>
        ))}

        {cells.map((cell) => (
          <div key={cell.key} className="flex justify-center">
            <span
              aria-current={cell.isToday ? 'date' : undefined}
              className={`relative flex size-7 items-center justify-center rounded-md text-xs ${
                cell.isToday
                  ? 'bg-brand font-semibold text-white'
                  : cell.inMonth
                    ? 'text-ink'
                    : 'text-[#b4bab2]'
              }`}
            >
              {cell.day}
              {busyDays.has(cell.key) && !cell.isToday && (
                <span className="absolute bottom-0.5 size-1 rounded-full bg-brand" />
              )}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}