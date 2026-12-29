import { useEffect, useRef, useState } from 'react'
import { Flag, MoreHorizontal, Trash2 } from 'lucide-react'
import { formatTime } from '../../utils/calendar'
import { useTasks } from '../../context/TaskContext'
import Checkbox from '../ui/Checkbox'
import ListTag from '../ui/ListTag'
import Button from '../ui/Button'

// Full class names so Tailwind can detect them
const FLAG_COLOR = {
  high: 'text-flag',
  medium: 'text-[#c0693a]',
  low: 'text-[#a9afa6]',
}

export default function TaskItem({ task }) {
  const { toggleTask, deleteTask } = useTasks()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)

  // Close the menu on outside click or Esc
  useEffect(() => {
    if (!menuOpen) return
    const onPointerDown = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false)
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  const { completed } = task

  return (
    <li className="flex items-start gap-4 px-5 py-4">
      <Checkbox
        checked={completed}
        onChange={() => toggleTask(task.id)}
        label={completed ? `Mark "${task.title}" as not done` : `Mark "${task.title}" as done`}
      />

      <div className="min-w-0 flex-1">
        <p
          className={`truncate text-[15px] font-medium leading-snug ${
            completed ? 'text-muted line-through' : 'text-ink'
          }`}
        >
          {task.title}
        </p>
        {task.description && (
          <p className="mt-1 truncate text-xs text-muted">{task.description}</p>
        )}
        <div className="mt-2.5 flex items-center gap-3">
          <ListTag list={task.list} />
          <span className="text-xs text-muted">
            {completed
              ? `Completed at ${formatTime(task.completedAt)}`
              : formatTime(task.dueTime)}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-1">
        {!completed && (
          <Flag
            className={`size-4 ${FLAG_COLOR[task.priority] ?? FLAG_COLOR.low}`}
            aria-label={`${task.priority} priority`}
            role="img"
          />
        )}

        <div ref={menuRef} className="relative">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Task options"
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <MoreHorizontal className="size-[18px]" />
          </Button>

          {menuOpen && (
            <div
              role="menu"
              className="absolute right-0 top-9 z-20 w-36 overflow-hidden rounded-lg border border-line bg-surface p-1 shadow-lg"
            >
              <button
                type="button"
                role="menuitem"
                onClick={() => deleteTask(task.id)}
                className="flex w-full cursor-pointer items-center gap-2 rounded-md px-3 py-2 text-left text-sm text-flag transition-colors hover:bg-canvas"
              >
                <Trash2 className="size-4" />
                Delete
              </button>
            </div>
          )}
        </div>
      </div>
    </li>
  )
}