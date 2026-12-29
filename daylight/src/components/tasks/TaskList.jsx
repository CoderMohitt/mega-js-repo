import { ChevronDown, ListFilter, Plus } from 'lucide-react'
import { useTasks } from '../../context/TaskContext'
import Button from '../ui/Button'
import TaskTabs from './TaskTabs'
import TaskItem from './TaskItem'
import CompletedBanner from './CompletedBanner'

export default function TaskList() {
  const { visibleTasks, tab, search, openModal } = useTasks()

  const isCompletedTab = tab === 'completed'
  const isEmpty = visibleTasks.length === 0

  const emptyMessage = search.trim()
    ? 'No tasks match your search.'
    : isCompletedTab
      ? 'Nothing completed yet. Your first win is waiting.'
      : 'Nothing here yet. Add a task to get started.'

  return (
    <section aria-labelledby="tasks-heading">
      {/* Heading + filter buttons */}
      <div className="flex items-center justify-between gap-4">
        <h2
          id="tasks-heading"
          className="text-xl font-semibold tracking-tight text-ink"
        >
          Your tasks
        </h2>
        <div className="flex items-center gap-3">
          <Button>
            <ListFilter className="size-4" />
            Filter
          </Button>
          <Button>
            <ChevronDown className="size-4" />
            Due date
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-6 border-b border-line">
        <TaskTabs />
      </div>

      {/* Task card */}
      <div className="mt-5 overflow-hidden rounded-xl border border-line bg-surface">
        {isEmpty ? (
          <p className="px-5 py-10 text-center text-sm text-muted">
            {emptyMessage}
          </p>
        ) : (
          <ul className="divide-y divide-line">
            {visibleTasks.map((task) => (
              <TaskItem key={task.id} task={task} />
            ))}
          </ul>
        )}
      </div>

      {/* Bottom of the list */}
      {isCompletedTab ? (
        !isEmpty && <CompletedBanner />
      ) : (
        <button
          type="button"
          onClick={openModal}
          className="mt-4 flex cursor-pointer items-center gap-3 rounded-lg px-5 py-2 text-sm text-brand transition-colors hover:bg-tint"
        >
          <Plus className="size-[18px]" />
          <span className="font-medium">Add a task</span>
          <span className="text-xs text-muted">Press N to create</span>
        </button>
      )}
    </section>
  )
}