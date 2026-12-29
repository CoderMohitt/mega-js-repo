import { TODAY } from '../../data/mockData'
import { formatLongDate } from '../../utils/calendar'
import { useTasks } from '../../context/TaskContext'

export default function Greeting() {
  const { stats } = useTasks()
  const { remaining } = stats

  const message =
    remaining === 0
      ? "You're all caught up. Enjoy the quiet."
      : `You have ${remaining} ${remaining === 1 ? 'task' : 'tasks'} on your list today. Let’s make a little progress.`

  return (
    <section>
      <p className="text-xs font-medium uppercase tracking-widest text-muted">
        {formatLongDate(TODAY)}
      </p>
      <h1 className="mt-3 text-[32px] font-semibold leading-tight tracking-tight text-ink">
        A little focus. A lot of possibility.
      </h1>
      <p className="mt-3 text-sm text-muted">{message}</p>
    </section>
  )
}