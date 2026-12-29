const VARIANTS = {
  // solid green: "New task", "Create task"
  primary: 'bg-brand text-white hover:bg-brand-dark',
  // white with a border: "Filter", "Due date", "Cancel"
  secondary: 'border border-line bg-surface text-ink hover:bg-canvas',
  // no background: icon buttons like the "..." menu
  ghost: 'text-muted hover:bg-tint hover:text-ink',
}

const SIZES = {
  md: 'h-10 px-4 text-sm',
  lg: 'h-11 px-5 text-sm',
  icon: 'size-8 justify-center',
}

export default function Button({
  variant = 'secondary',
  size = 'md',
  className = '',
  children,
  ...props
}) {
  return (
    <button
      type="button"
      className={`inline-flex cursor-pointer items-center gap-2 rounded-lg font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-50 ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}