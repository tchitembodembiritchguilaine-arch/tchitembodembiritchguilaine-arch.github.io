import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import type { Project } from '../../content/types'
import { cx, preloadImages } from '../../lib/utils'
import { prefetchRoute } from '../layout/nav'
import ProjectCover from './ProjectCover'
import { projectImages } from './ProjectCard'

/** Carrousel de projets : défilement horizontal, flèches et points de position. */
export default function ProjectCarousel({ projects }: { projects: Project[] }) {
  const track = useRef<HTMLUListElement>(null)
  const [pages, setPages] = useState(1)
  const [page, setPage] = useState(0)

  // Nombre de « pages » selon la largeur visible, et page courante selon le défilement.
  useEffect(() => {
    const el = track.current
    if (!el) return
    const update = () => {
      // Une page entamée compte (7 projets à 3 par vue → 3 pages) ; la marge absorbe les arrondis.
      const count = Math.max(1, Math.ceil(el.scrollWidth / el.clientWidth - 0.05))
      setPages(count)
      const max = el.scrollWidth - el.clientWidth
      setPage(max <= 0 ? 0 : Math.round((el.scrollLeft / max) * (count - 1)))
    }
    update()
    el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      el.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [projects.length])

  const goTo = (i: number) => {
    const el = track.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollTo({ left: pages > 1 ? (max * i) / (pages - 1) : 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <div>
      <ul
        ref={track}
        className="-mx-1 flex snap-x snap-mandatory gap-5 overflow-x-auto px-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label="Projets"
      >
        {projects.map((p) => {
          const warm = () => {
            prefetchRoute(`/projets/${p.slug}`)
            preloadImages(projectImages(p))
          }
          return (
            <li key={p.slug} className="w-[85%] shrink-0 snap-start sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)]">
              <Link
                to={`/projets/${p.slug}`}
                onMouseEnter={warm}
                onFocus={warm}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-accent"
              >
                <div className="relative overflow-hidden border-b border-line">
                  <ProjectCover project={p} className="aspect-[16/10]" />
                  <span className="absolute top-3 left-3 rounded-md bg-bg/80 px-2 py-1 font-display text-xs font-semibold backdrop-blur">
                    {p.number}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-medium tracking-wide text-accent-ink uppercase">{p.nature}</p>
                  <h3 className="mt-2 font-display text-lg font-semibold tracking-[-0.02em]">{p.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.tagline}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 self-end pt-5 text-sm font-medium text-accent-ink">
                    Voir le projet
                    <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </li>
          )
        })}
      </ul>

      {pages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => goTo(Math.max(0, page - 1))}
            disabled={page === 0}
            aria-label="Projets précédents"
            className="grid size-9 place-items-center rounded-full border border-line-strong transition-colors hover:border-accent disabled:opacity-40"
          >
            <ChevronLeft size={17} />
          </button>
          <div className="flex gap-2">
            {Array.from({ length: pages }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Aller à la page ${i + 1} des projets`}
                aria-current={i === page}
                className={cx('h-2 rounded-full transition-all', i === page ? 'w-6 bg-accent' : 'w-2 bg-line-strong hover:bg-muted')}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => goTo(Math.min(pages - 1, page + 1))}
            disabled={page === pages - 1}
            aria-label="Projets suivants"
            className="grid size-9 place-items-center rounded-full border border-line-strong transition-colors hover:border-accent disabled:opacity-40"
          >
            <ChevronRight size={17} />
          </button>
        </div>
      )}
    </div>
  )
}
