import { useEffect, useState } from 'react'
import { ChevronDown, X } from 'lucide-react'
import { LISTS, TODAY } from '../../data/mockData'
import { useTasks } from '../../context/TaskContext'
import Button from '../ui/Button'

const fieldClass =
  'w-full rounded-lg border border-line bg-surface px-4 text-sm text-ink outline-none transition placeholder:text-muted focus:border-brand focus:ring-2 focus:ring-brand/20'

function Field({ label, htmlFor, children }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-[13px] font-medium text-ink">
        {label}
      </label>
      {children}
    </div>
  )
}

function SelectBox({ id, value, onChange, children }) {
  return (
    <div className="relative">
      <select
        id={id}
        value={value}
        onChange={onChange}
        className={`${fieldClass} h-11 cursor-pointer appearance-none pr-9`}
      >
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
    </div>
  )
}

// Mounted only while the modal is open, so the form resets every time.
function TaskForm({ onClose }) {
  const { addTask } = useTasks()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [list, setList] = useState(LISTS[0].id)
  const [dueDate, setDueDate] = useState(TODAY)
  const [priority, setPriority] = useState('medium')
  const [remind, setRemind] = useState(false)

  const canSubmit = title.trim().length > 0

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!canSubmit) return
    addTask({ title, description, list, dueDate: dueDate || TODAY, priority, remind })
    onClose()
  }

  return (
    <form
      onSubmit={handleSubmit}
      role="dialog"
      aria-modal="true"
      aria-labelledby="new-task-heading"
      className="relative w-full max-w-[544px] rounded-2xl bg-surface p-8 shadow-2xl"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-8 top-8 flex size-7 cursor-pointer items-center justify-center rounded-md border border-line text-ink transition-colors hover:bg-canvas"
      >
        <X className="size-3.5" />
      </button>

      <h2 id="new-task-heading" className="text-2xl font-semibold tracking-tight text-ink">
        A little step forward.
      </h2>
      <p className="mt-2 text-sm text-muted">Add a task and give it a place in your day.</p>

      <div className="mt-7 flex flex-col gap-5">
        <Field label="Task name" htmlFor="task-title">
          <input
            id="task-title"
            type="text"
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What would you like to do?"
            className={`${fieldClass} h-12`}
          />
        </Field>

        <Field label="Description" htmlFor="task-description">
          <input
            id="task-description"
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add a little detail (optional)"
            className={`${fieldClass} h-12`}
          />
        </Field>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Field label="List" htmlFor="task-list">
            <SelectBox id="task-list" value={list} onChange={(e) => setList(e.target.value)}>
              {LISTS.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.name}
                </option>
              ))}
            </SelectBox>
          </Field>

          <Field label="Due date" htmlFor="task-date">
            <input
              id="task-date"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className={`${fieldClass} h-11 cursor-pointer`}
            />
          </Field>

          <Field label="Priority" htmlFor="task-priority">
            <SelectBox
              id="task-priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </SelectBox>
          </Field>
        </div>

        <label className="flex cursor-pointer items-center gap-3 rounded-lg bg-sidebar px-4 py-3.5 text-sm text-muted">
          <input
            type="checkbox"
            checked={remind}
            onChange={(e) => setRemind(e.target.checked)}
            className="size-4 cursor-pointer accent-brand"
          />
          Remind me at the due time
        </label>
      </div>

      <div className="mt-6 flex justify-end gap-3">
        <Button size="lg" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" size="lg" disabled={!canSubmit}>
          Create task
        </Button>
      </div>

      <p className="mt-6 text-center text-xs text-muted">
        Return to create <span className="mx-1">·</span> Esc to cancel
      </p>
    </form>
  )
}

export default function NewTaskModal() {
  const { isModalOpen, closeModal } = useTasks()

  // Stop the page behind the modal from scrolling
  useEffect(() => {
    if (!isModalOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [isModalOpen])

  if (!isModalOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-ink/30 p-4 backdrop-blur-[2px]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) closeModal()
      }}
    >
      <TaskForm onClose={closeModal} />
    </div>
  )
}