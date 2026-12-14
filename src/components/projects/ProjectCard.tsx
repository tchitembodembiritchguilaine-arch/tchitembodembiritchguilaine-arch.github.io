import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../../content/types'
import { cx, preloadImages } from '../../lib/utils'
import { prefetchRoute } from '../layout/nav'
import ProjectCover from './ProjectCover'

/** Images du projet à précharger au survol de la carte. */
export function projectImages(p: Project): string[] {
  return [
    p.cover,
    // Pour une vidéo, seul le poster est préchargé (jamais le fichier vidéo).
    ...p.sections.flatMap((s) => (s.media ?? []).map((m) => (/\.(mp4|webm)$/i.test(m.src) ? (m.poster ?? '') : m.src))),
    ...(p.gallery ?? []).slice(0, 6).map((g) => g.src),
  ].filter(Boolean)
}

export default function ProjectCard({
  project,
  className,
  aspect = 'aspect-[16/10]',
}: {
  project: Project
  className?: string
  aspect?: string
}) {
  const warm = () => {
    prefetchRoute(`/projets/${project.slug}`)
    preloadImages(projectImages(project))
  }
  return (
    <Link
      to={`/projets/${project.slug}`}
      onMouseEnter={warm}
      onFocus={warm}
      onTouchStart={warm}
      className={cx(
        'group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-accent',
        className,
      )}
    >
      <article className="flex flex-1 flex-col">
        <div className="relative overflow-hidden border-b border-line">
          <ProjectCover project={project} className={aspect} />
          <span className="absolute top-3 left-3 rounded-md bg-bg/80 px-2 py-1 font-display text-xs font-semibold backdrop-blur">
            {project.number}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
            <span>{project.categoryLabel}</span>
            <span className="size-1 rounded-full bg-line-strong" aria-hidden="true" />
            <span className="font-medium text-accent-ink">{project.nature}</span>
          </div>
          <h3 className="mt-2 font-display text-xl font-semibold tracking-[-0.02em] md:text-2xl">{project.title}</h3>
          <p className="mt-2 leading-relaxed text-muted">{project.tagline}</p>
          <span className="mt-auto inline-flex items-center gap-1.5 self-end pt-5 text-sm font-medium text-accent-ink">
            Voir le projet
            <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </article>
    </Link>
  )
}
