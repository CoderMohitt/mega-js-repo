import { Check } from 'lucide-react'

export default function Checkbox({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={`mt-0.5 flex size-[18px] shrink-0 cursor-pointer items-center justify-center rounded-[5px] border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
        checked
          ? 'border-brand bg-brand text-white'
          : 'border-[#c9cfc6] bg-surface hover:border-brand'
      }`}
    >
      {checked && <Check className="size-3" strokeWidth={3} />}
    </button>
  )
}