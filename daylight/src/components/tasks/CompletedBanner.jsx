import { useTasks } from '../../context/TaskContext'

const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten']

export default function CompletedBanner() {
  const { visibleTasks } = useTasks()
  const count = visibleTasks.length

  // "three" for small numbers, plain digits after ten
  const amount = WORDS[count] ?? count
  const step = count === 1 ? 'step' : 'steps'

  return (
    <div className="mt-3 rounded-xl border border-tint-line bg-tint px-6 py-5">
      <p className="text-base font-semibold text-brand">
        That’s {amount} {step} forward.
      </p>
      <p className="mt-1.5 text-[13px] text-muted">
        Every small win counts. Keep the momentum going.
      </p>
    </div>
  )
}