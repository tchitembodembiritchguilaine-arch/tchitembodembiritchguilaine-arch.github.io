import { motion } from 'motion/react'
import { cx } from '../../lib/utils'

interface Filter {
  id: string
  label: string
  count?: number
}

export default function FilterBar({
  filters,
  active,
  onChange,
  label,
  layoutId = 'filter-pill',
}: {
  filters: Filter[]
  active: string
  onChange: (id: string) => void
  label: string
  layoutId?: string
}) {
  return (
    <div role="group" aria-label={label} className="-mx-1 flex flex-wrap gap-2">
      {filters.map((f) => {
        const isActive = f.id === active
        return (
          <button
            key={f.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(f.id)}
            className={cx(
              'relative rounded-full border px-4 py-2 text-sm transition-colors duration-300',
              isActive ? 'border-ink text-bg' : 'border-line-strong text-muted hover:border-ink hover:text-ink',
            )}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                className="absolute inset-0 -z-0 rounded-full bg-ink"
                transition={{ type: 'spring', stiffness: 400, damping: 34 }}
              />
            )}
            <span className="relative z-10">
              {f.label}
              {typeof f.count === 'number' && <span className="ml-1.5 tabular-nums opacity-60">{f.count}</span>}
            </span>
          </button>
        )
      })}
    </div>
  )
}
