/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { INITIAL_TASKS, TODAY, WEEK_BASELINE } from '../data/mockData'

const STORAGE_KEY = 'daylight.tasks'

const TaskContext = createContext(null)

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) return JSON.parse(saved)
  } catch {
    // storage unavailable or corrupted: fall back to the starter tasks
  }
  return INITIAL_TASKS
}

const nowTime = () => {
  const d = new Date()
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}

// Active tasks first (by date, then time), completed tasks after.
function sortTasks(a, b) {
  if (a.completed !== b.completed) return a.completed ? 1 : -1
  return `${a.dueDate} ${a.dueTime}`.localeCompare(`${b.dueDate} ${b.dueTime}`)
}

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState(loadTasks)
  const [view, setView] = useState('today') // inbox | today | upcoming | completed | list:<id>
  const [tab, setTab] = useState('all') // all | active | completed
  const [search, setSearch] = useState('')
  const [isModalOpen, setModalOpen] = useState(false)

  // Persist on every change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    } catch {
      // ignore quota / private-mode errors
    }
  }, [tasks])

  const openModal = useCallback(() => setModalOpen(true), [])
  const closeModal = useCallback(() => setModalOpen(false), [])

  // Keyboard shortcuts: N opens the modal, Esc closes it
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setModalOpen(false)
        return
      }
      const el = document.activeElement
      const typing =
        el && (['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName) || el.isContentEditable)
      if (!typing && !e.metaKey && !e.ctrlKey && !e.altKey && e.key.toLowerCase() === 'n') {
        e.preventDefault()
        setModalOpen(true)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  // ---- actions ----
  const addTask = useCallback((data) => {
    const task = {
      id: crypto.randomUUID(),
      title: data.title.trim(),
      description: data.description?.trim() ?? '',
      list: data.list ?? 'work',
      dueDate: data.dueDate ?? TODAY,
      dueTime: data.dueTime ?? '09:00',
      priority: data.priority ?? 'medium',
      remind: Boolean(data.remind),
      completed: false,
      completedAt: null,
      completedDate: null,
    }
    setTasks((prev) => [task, ...prev])
  }, [])

  const toggleTask = useCallback((id) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id !== id
          ? t
          : t.completed
            ? { ...t, completed: false, completedAt: null, completedDate: null }
            : { ...t, completed: true, completedAt: nowTime(), completedDate: TODAY },
      ),
    )
  }, [])

  const updateTask = useCallback((id, changes) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...changes } : t)))
  }, [])

  const deleteTask = useCallback((id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }, [])

  // ---- derived data ----
  const counts = useMemo(() => {
    const active = tasks.filter((t) => !t.completed)
    const byList = {}
    tasks.forEach((t) => {
      byList[t.list] = (byList[t.list] ?? 0) + 1
    })
    return {
      inbox: active.length,
      today: active.filter((t) => t.dueDate <= TODAY).length,
      upcoming: active.filter((t) => t.dueDate > TODAY).length,
      completed: tasks.filter((t) => t.completed).length,
      byList,
    }
  }, [tasks])

  // Tasks for the current sidebar view + search (before the tab filter)
  const viewTasks = useMemo(() => {
    const q = search.trim().toLowerCase()
    return tasks
      .filter((t) => {
        if (view === 'today') return t.dueDate === TODAY
        if (view === 'upcoming') return !t.completed && t.dueDate > TODAY
        if (view === 'completed') return t.completed
        if (view.startsWith('list:')) return t.list === view.slice(5)
        return true // inbox
      })
      .filter(
        (t) =>
          !q ||
          t.title.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q),
      )
      .sort(sortTasks)
  }, [tasks, view, search])

  const tabCounts = useMemo(
    () => ({
      all: viewTasks.length,
      active: viewTasks.filter((t) => !t.completed).length,
      completed: viewTasks.filter((t) => t.completed).length,
    }),
    [viewTasks],
  )

  const visibleTasks = useMemo(() => {
    if (tab === 'active') return viewTasks.filter((t) => !t.completed)
    if (tab === 'completed') return viewTasks.filter((t) => t.completed)
    return viewTasks
  }, [viewTasks, tab])

  const stats = useMemo(() => {
    const todayTasks = tasks.filter((t) => t.dueDate === TODAY)
    const remaining = todayTasks.filter((t) => !t.completed)
    const completedToday = tasks.filter(
      (t) => t.completed && (t.completedDate ?? t.dueDate) === TODAY,
    ).length
    const weekTotal = WEEK_BASELINE.total + tasks.length
    const weekDone = WEEK_BASELINE.completed + tasks.filter((t) => t.completed).length
    return {
      remaining: remaining.length,
      highPriority: remaining.filter((t) => t.priority === 'high').length,
      completedToday,
      weekDone,
      weekTotal,
      weekPercent: weekTotal ? Math.round((weekDone / weekTotal) * 100) : 0,
    }
  }, [tasks])

  const value = {
    // state
    tasks,
    view,
    tab,
    search,
    isModalOpen,
    // setters / actions
    setView,
    setTab,
    setSearch,
    openModal,
    closeModal,
    addTask,
    toggleTask,
    updateTask,
    deleteTask,
    // derived
    counts,
    tabCounts,
    visibleTasks,
    stats,
  }

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>
}

export function useTasks() {
  const ctx = useContext(TaskContext)
  if (!ctx) throw new Error('useTasks must be used inside <TaskProvider>')
  return ctx
}