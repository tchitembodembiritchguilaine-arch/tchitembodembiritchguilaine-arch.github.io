import { useContent } from '../../content/ContentProvider'
import { cx, isSet, SHOW_PLACEHOLDERS } from '../../lib/utils'
import SmartImage from './SmartImage'
import Todo from './Todo'

/**
 * Portrait professionnel. Tant qu'aucune photo n'est renseignée (site.json → identity.photo),
 * un monogramme typographique la remplace.
 */
export default function Portrait({ className }: { className?: string }) {
  const { identity } = useContent().site
  return (
    <figure className={cx('relative overflow-hidden rounded-[1.75rem] border border-line bg-surface-2', className)}>
      {isSet(identity.photo) ? (
        <SmartImage src={identity.photo} alt={identity.photoAlt} priority className="size-full object-cover" />
      ) : (
        <div className="relative flex size-full flex-col justify-between p-6 md:p-8" role="img" aria-label={identity.photoAlt}>
          <svg aria-hidden="true" className="absolute inset-0 size-full text-line-strong" preserveAspectRatio="none">
            <defs>
              <pattern id="portrait-grid" width="32" height="32" patternUnits="userSpaceOnUse">
                <path d="M32 0H0V32" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#portrait-grid)" opacity="0.6" />
          </svg>
          <div className="relative flex items-start justify-between text-xs text-muted">
            <span>Brazzaville</span>
            <span>4°16′S 15°15′E</span>
          </div>
          <div className="relative">
            <span className="block font-display text-[clamp(6rem,16vw,11rem)] leading-[0.8] font-semibold tracking-[-0.08em]">
              {identity.initials[0]}
              <span className="serif-accent font-normal">{identity.initials.slice(1)}</span>
            </span>
            {SHOW_PLACEHOLDERS && (
              <span className="mt-4 block">
                <Todo>photo → public/images/profil/ + site.json</Todo>
              </span>
            )}
          </div>
        </div>
      )}
      <figcaption className="sr-only">{identity.photoAlt}</figcaption>
    </figure>
  )
}
