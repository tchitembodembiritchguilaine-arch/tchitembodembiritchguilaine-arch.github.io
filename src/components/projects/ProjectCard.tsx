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
  aspect = 'aspect-[4/3]',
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
      className={cx('group block', className)}
    >
      <article>
        <div className="relative overflow-hidden rounded-[1.25rem] border border-line">
          <ProjectCover project={project} className={aspect} />
          <span className="absolute top-4 right-4 grid size-11 translate-y-1 place-items-center rounded-full bg-bg text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100">
            <ArrowUpRight size={18} />
          </span>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.8125rem] text-muted">
          <span>{project.categoryLabel}</span>
          <span className="size-1 rounded-full bg-line-strong" aria-hidden="true" />
          <span className="text-accent">{project.nature}</span>
        </div>
        <h3 className="mt-2 font-display text-2xl font-medium tracking-[-0.03em] transition-colors group-hover:text-accent md:text-[1.75rem]">
          {project.title}
        </h3>
        <p className="mt-2 max-w-md leading-relaxed text-muted">{project.tagline}</p>
      </article>
    </Link>
  )
}
