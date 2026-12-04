import { useContent } from '../../content/ContentProvider'
import { cx, isSet, SHOW_PLACEHOLDERS } from '../../lib/utils'
import Todo from './Todo'

const TONES = {
  available: { dot: 'bg-emerald-500', ring: 'bg-emerald-500/40', fallback: 'Disponible pour de nouvelles opportunités' },
  limited: { dot: 'bg-amber-500', ring: 'bg-amber-500/40', fallback: 'Disponibilité limitée' },
  unavailable: { dot: 'bg-zinc-400', ring: '', fallback: 'Indisponible pour le moment' },
} as const

/** Indicateur de disponibilité, configuré dans site.json → availability. */
export default function Availability({ className }: { className?: string }) {
  const { status, label } = useContent().site.availability
  if (!status) return SHOW_PLACEHOLDERS ? <Todo>disponibilité → site.json</Todo> : null
  const tone = TONES[status]
  return (
    <span className={cx('inline-flex items-center gap-2.5 rounded-full border border-line-strong px-3.5 py-1.5 text-[0.8125rem]', className)}>
      <span className="relative flex size-2">
        {tone.ring && <span className={cx('absolute inline-flex size-full animate-ping rounded-full', tone.ring)} />}
        <span className={cx('relative inline-flex size-2 rounded-full', tone.dot)} />
      </span>
      {isSet(label) ? label : tone.fallback}
    </span>
  )
}
