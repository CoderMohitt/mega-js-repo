import { useEffect, useState } from 'react'
import { ArrowRight, Clock, Square } from 'lucide-react'

const SESSION_SECONDS = 25 * 60

const pad = (n) => String(n).padStart(2, '0')
const format = (s) => `${pad(Math.floor(s / 60))}:${pad(s % 60)}`

export default function FocusCard() {
  const [running, setRunning] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState(SESSION_SECONDS)

  // Tick once a second while a session is running
  useEffect(() => {
    if (!running) return
    const id = setInterval(() => {
      setSecondsLeft((s) => Math.max(s - 1, 0))
    }, 1000)
    return () => clearInterval(id)
  }, [running])

  // Stop automatically when the timer reaches zero
  const finished = running && secondsLeft === 0
  useEffect(() => {
    if (finished) setRunning(false)
  }, [finished])

  const start = () => {
    setSecondsLeft(SESSION_SECONDS)
    setRunning(true)
  }

  const stop = () => {
    setRunning(false)
    setSecondsLeft(SESSION_SECONDS)
  }

  const done = !running && secondsLeft === 0

  return (
    <section className="rounded-xl border border-tint-line bg-tint p-5">
      <div className="flex items-center gap-2.5 text-brand">
        <Clock className="size-[18px]" strokeWidth={1.8} />
        <p className="text-[10px] font-semibold uppercase tracking-widest">
          Make space to focus
        </p>
      </div>

      <h2 className="mt-4 text-xl font-semibold tracking-tight text-brand">
        {running ? 'Stay with it.' : done ? 'Well done.' : 'One thing at a time.'}
      </h2>
      <p className="mt-2.5 text-[13px] leading-relaxed text-muted">
        {running
          ? 'Just this one thing. Everything else can wait.'
          : done
            ? 'That was a full session of focus. Take a short break.'
            : 'Big things happen through small, focused steps.'}
      </p>

      {running ? (
        <div className="mt-5 flex items-center justify-between rounded-lg border border-tint-line bg-surface px-4 py-3 text-sm text-ink">
          <span
            className="text-lg font-semibold tabular-nums"
            role="timer"
            aria-live="off"
          >
            {format(secondsLeft)}
          </span>
          <button
            type="button"
            onClick={stop}
            className="flex cursor-pointer items-center gap-2 text-[13px] font-medium text-brand transition-colors hover:text-brand-dark"
          >
            <Square className="size-3.5 fill-current" />
            End session
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={start}
          className="mt-5 flex w-full cursor-pointer items-center gap-3 rounded-lg border border-tint-line bg-surface px-4 py-3 text-left text-sm font-medium text-ink transition-colors hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          <ArrowRight className="size-[18px] text-muted" />
          {done ? 'Start another session' : 'Start a focus session'}
        </button>
      )}
    </section>
  )
}