const pad = (n) => String(n).padStart(2, '0')

// Build a "YYYY-MM-DD" key from parts (month is 0-indexed).
// Built by hand, not with toISOString(), so time zones can't shift the date.
export const toKey = (year, month, day) =>
  `${year}-${pad(month + 1)}-${pad(day)}`

export const parseKey = (key) => {
  const [year, month, day] = key.split('-').map(Number)
  return { year, month: month - 1, day }
}

// Always returns 42 cells (6 weeks, Monday first) so the calendar
// card keeps the same height from month to month, like the design.
export function getMonthGrid(year, month, todayKey) {
  const firstOfMonth = new Date(year, month, 1)
  const offset = (firstOfMonth.getDay() + 6) % 7 // Mon = 0 ... Sun = 6

  return Array.from({ length: 42 }, (_, i) => {
    const date = new Date(year, month, 1 - offset + i)
    const key = toKey(date.getFullYear(), date.getMonth(), date.getDate())
    return {
      key,
      day: date.getDate(),
      inMonth: date.getMonth() === month,
      isToday: key === todayKey,
    }
  })
}

// Move forward/back by whole months, rolling the year over correctly.
export function shiftMonth(year, month, delta) {
  const date = new Date(year, month + delta, 1)
  return { year: date.getFullYear(), month: date.getMonth() }
}

// "August 2026"
export const monthLabel = (year, month) =>
  new Date(year, month, 1).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  })

// "Monday, August 24" (the design shows it uppercase, which we do with CSS)
export function formatLongDate(key) {
  const { year, month, day } = parseKey(key)
  return new Date(year, month, day).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })
}

// "Aug 24, 2026", used for the due date in the new task modal
export function formatShortDate(key) {
  const { year, month, day } = parseKey(key)
  return new Date(year, month, day).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

// "16:00" -> "4:00 PM"
export function formatTime(time) {
  if (!time) return ''
  const [h, m] = time.split(':').map(Number)
  const suffix = h >= 12 ? 'PM' : 'AM'
  const hour = h % 12 || 12
  return `${hour}:${pad(m)} ${suffix}`
}