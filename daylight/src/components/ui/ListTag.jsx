import { LISTS } from '../../data/mockData'

// Full class names are written out (not built dynamically)
// so Tailwind can detect and generate them.
const STYLES = {
  work: 'bg-work text-work-ink',
  personal: 'bg-personal text-personal-ink',
  learning: 'bg-learning text-learning-ink',
}

export default function ListTag({ list }) {
  const name = LISTS.find((l) => l.id === list)?.name ?? list

  return (
    <span
      className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium leading-none ${STYLES[list] ?? STYLES.work}`}
    >
      {name}
    </span>
  )
}