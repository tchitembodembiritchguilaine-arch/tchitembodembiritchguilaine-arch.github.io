import type { Project } from '../../content/types'
import { cx, isSet } from '../../lib/utils'
import SmartImage from '../ui/SmartImage'

// Couvertures graphiques générées : elles servent d'habillage tant qu'aucune image
// n'est fournie (projects.json → "cover"). Ce ne sont pas des réalisations.
const PALETTES = {
  docs: { bg: '#0D1124', fg: '#F3F4FB', accent: '#8B7DFF', muted: '#1E2546' },
  bloom: { bg: '#3B2DB4', fg: '#FFFFFF', accent: '#C7C1FF', muted: '#5847E8' },
  loop: { bg: '#1E1B4B', fg: '#F3F4FB', accent: '#8B7DFF', muted: '#2C3563' },
  grid: { bg: '#151B35', fg: '#F3F4FB', accent: '#7366FF', muted: '#232B52' },
  plain: { bg: '#11162C', fg: '#F3F4FB', accent: '#7366FF', muted: '#1E2546' },
} as const

function Motif({ style }: { style: keyof typeof PALETTES }) {
  const p = PALETTES[style]
  switch (style) {
    case 'docs':
      return (
        <g>
          {[0, 1, 2].map((i) => (
            <rect
              key={i}
              x={210 + i * 26}
              y={60 + i * 22}
              width="120"
              height="160"
              rx="10"
              fill={i === 2 ? p.fg : p.bg}
              stroke={i === 2 ? 'none' : p.fg}
              strokeOpacity={0.5}
            />
          ))}
          <g transform="translate(262 110)">
            {[0, 1, 2, 3].map((l) => (
              <rect key={l} x="16" y={l * 16} width={l === 0 ? 50 : 80} height="5" rx="2.5" fill={l === 0 ? p.bg : p.muted} />
            ))}
            <circle cx="56" cy="92" r="20" fill={p.accent} />
            <rect x="48" y="86" width="16" height="13" rx="2" fill={p.bg} />
            <path d="M51 86v-4a5 5 0 0 1 10 0v4" stroke={p.bg} strokeWidth="2.5" fill="none" />
          </g>
        </g>
      )
    case 'bloom':
      return (
        <g transform="translate(290 150)">
          {Array.from({ length: 8 }).map((_, i) => (
            <ellipse
              key={i}
              rx="34"
              ry="92"
              fill="none"
              stroke={p.accent}
              strokeOpacity={0.55}
              transform={`rotate(${i * 22.5})`}
            />
          ))}
          <circle r="22" fill={p.accent} />
        </g>
      )
    case 'loop':
      return (
        <g transform="translate(290 150)" fill="none" stroke={p.accent} strokeWidth="2">
          <circle r="95" strokeOpacity={0.25} />
          <circle r="64" strokeOpacity={0.45} />
          <path d="M 0 -95 A 95 95 0 0 1 82 47" strokeWidth="6" strokeLinecap="round" />
          <path d="M 82 47 l -2 -20 m 2 20 l 18 -8" strokeWidth="6" strokeLinecap="round" />
          <path d="M -82 47 A 95 95 0 0 1 -30 -90" strokeWidth="6" strokeLinecap="round" strokeOpacity={0.5} />
          <circle r="16" fill={p.accent} stroke="none" />
        </g>
      )
    case 'grid':
      return (
        <g transform="translate(196 54)">
          {[
            [0, 0, 70, 96],
            [80, 0, 110, 60],
            [80, 70, 52, 122],
            [142, 70, 48, 58],
            [0, 106, 70, 86],
            [142, 138, 48, 54],
          ].map(([x, y, w, h], i) => (
            <rect
              key={i}
              x={x}
              y={y}
              width={w}
              height={h}
              rx="6"
              fill={i === 1 ? p.accent : i === 4 ? p.fg : p.muted}
              stroke={p.fg}
              strokeOpacity={i === 1 || i === 4 ? 0 : 0.15}
            />
          ))}
        </g>
      )
    default:
      return null
  }
}

export default function ProjectCover({
  project,
  className,
  size = 'card',
  priority,
}: {
  project: Project
  className?: string
  size?: 'card' | 'hero'
  priority?: boolean
}) {
  if (isSet(project.cover)) {
    return (
      <div className={cx('overflow-hidden bg-surface-2', className)}>
        <SmartImage
          src={project.cover}
          alt=""
          priority={priority}
          style={project.coverPosition ? { objectPosition: project.coverPosition } : undefined}
          className="size-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
        />
      </div>
    )
  }

  const style = project.coverStyle in PALETTES ? project.coverStyle : 'plain'
  const p = PALETTES[style]
  return (
    <div className={cx('relative overflow-hidden', className)} style={{ background: p.bg, color: p.fg }} aria-hidden="true">
      <svg
        viewBox="0 0 400 300"
        preserveAspectRatio={size === 'hero' ? 'xMaxYMid slice' : 'xMidYMid slice'}
        className="absolute inset-0 size-full transition-transform duration-[1.2s] ease-[var(--ease-out-soft)] group-hover:scale-[1.05]"
      >
        <Motif style={style} />
      </svg>
      <span className="absolute top-5 left-5 font-display text-sm font-medium tabular-nums opacity-70 md:top-6 md:left-6">
        {project.number}
      </span>
    </div>
  )
}
