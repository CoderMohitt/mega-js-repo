// The design is set on Monday, 24 August 2026, so the app treats this as "today".
// To use the real date instead, swap this for:
//   new Date().toISOString().slice(0, 10)
export const TODAY = '2026-08-24'

export const LISTS = [
  { id: 'work', name: 'Work' },
  { id: 'personal', name: 'Personal' },
  { id: 'learning', name: 'Learning' },
]

// priority: 'high' | 'medium' | 'low'
// time is stored as 24h "HH:MM" so it sorts and formats easily
export const INITIAL_TASKS = [
  {
    id: 't1',
    title: 'Prepare homepage explorations',
    description: 'Review directions before the design sync',
    list: 'work',
    dueDate: TODAY,
    dueTime: '10:00',
    priority: 'high',
    completed: false,
    completedAt: null,
  },
  {
    id: 't2',
    title: 'Send proposal to Olivia',
    description: 'Attach the updated scope and timeline',
    list: 'work',
    dueDate: TODAY,
    dueTime: '11:30',
    priority: 'high',
    completed: false,
    completedAt: null,
  },
  {
    id: 't3',
    title: 'Read 20 pages',
    description: 'Atomic Habits · Chapter 4',
    list: 'learning',
    dueDate: TODAY,
    dueTime: '12:00',
    priority: 'low',
    completed: false,
    completedAt: null,
  },
  {
    id: 't4',
    title: 'Plan meals for the week',
    description: 'Keep it simple, keep it seasonal',
    list: 'personal',
    dueDate: TODAY,
    dueTime: '16:00',
    priority: 'medium',
    completed: false,
    completedAt: null,
  },
  {
    id: 't5',
    title: 'Review design feedback',
    description: 'Consolidate notes from the team',
    list: 'work',
    dueDate: TODAY,
    dueTime: '17:00',
    priority: 'medium',
    completed: false,
    completedAt: null,
  },
  {
    id: 't6',
    title: 'Take an evening walk',
    description: 'A little fresh air to end the day',
    list: 'personal',
    dueDate: TODAY,
    dueTime: '18:30',
    priority: 'low',
    completed: false,
    completedAt: null,
  },
  {
    id: 't7',
    title: 'Clear the inbox',
    description: 'A fresh start for the week',
    list: 'work',
    dueDate: TODAY,
    dueTime: '08:00',
    priority: 'low',
    completed: true,
    completedAt: '08:15',
  },
  {
    id: 't8',
    title: 'Sketch ideas for the homepage',
    description: 'Three directions ready to explore',
    list: 'work',
    dueDate: TODAY,
    dueTime: '08:30',
    priority: 'low',
    completed: true,
    completedAt: '08:40',
  },
  {
    id: 't9',
    title: 'Water the plants',
    description: 'A little care goes a long way',
    list: 'personal',
    dueDate: TODAY,
    dueTime: '09:00',
    priority: 'low',
    completed: true,
    completedAt: '09:00',
  },
]

// Tasks from the rest of the week that aren't shown on this screen.
// Used so the weekly progress card reads 17 of 25 (68%) like the design,
// and keeps changing as you add or complete tasks.
export const WEEK_BASELINE = { completed: 14, total: 16 }

export const QUOTE = {
  text: 'You don’t have to see the whole staircase. Just take the first step.',
  label: 'A little reminder for today',
}