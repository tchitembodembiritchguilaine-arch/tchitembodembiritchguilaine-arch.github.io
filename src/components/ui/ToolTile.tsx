import type { StackItem } from '../../content/types'
import { cx } from '../../lib/utils'

/** Tuile d'outil : abréviation sur la couleur de l'outil (Ps, Ai, Cv…). */
export default function ToolTile({ tool, size = 'md', className }: { tool: StackItem; size?: 'sm' | 'md'; className?: string }) {
  return (
    <span
      title={tool.name}
      aria-label={tool.name}
      role="img"
      className={cx(
        'grid shrink-0 place-items-center rounded-lg font-display font-bold tracking-tight ring-1 ring-white/10',
        size === 'sm' ? 'size-9 text-[0.8rem]' : 'size-10 text-sm',
        className,
      )}
      style={{ background: tool.bg, color: tool.fg }}
    >
      {tool.short}
    </span>
  )
}
