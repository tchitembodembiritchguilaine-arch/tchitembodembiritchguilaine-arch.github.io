import { Link, useParams } from 'react-router'
import { motion } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { useContent } from '../content/ContentProvider'
import { usePageMeta } from '../hooks/usePageMeta'
import Page from '../components/ui/Page'
import Reveal from '../components/ui/Reveal'
import ProjectCover from '../components/projects/ProjectCover'
import SectionBlock from '../components/projects/SectionBlock'
import Gallery from '../components/projects/Gallery'
import type { Project } from '../content/types'
import { asset, isSet } from '../lib/utils'
import NotFound from './NotFound'

const ease = [0.22, 1, 0.36, 1] as const

export default function ProjectDetail() {
  const { slug } = useParams()
  const all = useContent().projects.projects
  const index = all.findIndex((p) => p.slug === slug)
  if (index === -1) return <NotFound />
  return <ProjectView project={all[index]} next={all[(index + 1) % all.length]} />
}

function ProjectView({ project, next }: { project: Project; next: Project }) {
  usePageMeta(project.title, project.summary)

  const meta = [
    { label: 'Catégorie', value: project.categoryLabel },
    { label: 'Nature', value: project.nature },
    { label: 'Statut', value: project.status },
    { label: 'Année', value: project.year },
  ].filter((m) => isSet(m.value))
  const hasGallery = Array.isArray(project.gallery)

  return (
    <Page>
      <article>
        <header className="container-x pt-28 md:pt-36">
          <motion.div initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <Link to="/projets" className="group inline-flex items-center gap-2 text-sm text-muted hover:text-ink">
              <ArrowLeft size={15} className="transition-transform group-hover:-translate-x-0.5" />
              Tous les projets
            </Link>
          </motion.div>

          <div className="mt-10 grid gap-8 md:grid-cols-12">
            <motion.h1
              className="font-display text-[clamp(2.75rem,8vw,6.5rem)] leading-[0.95] font-medium tracking-[-0.05em] md:col-span-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease }}
            >
              {project.title}
            </motion.h1>
            <motion.p
              className="self-end text-lg leading-relaxed text-muted md:col-span-4"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease }}
            >
              {project.tagline}
            </motion.p>
          </div>

          <motion.dl
            className="mt-12 grid grid-cols-2 gap-6 border-t border-line pt-6 md:grid-cols-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.25 }}
          >
            {meta.map((m) => (
              <div key={m.label}>
                <dt className="text-xs tracking-[0.12em] text-muted uppercase">{m.label}</dt>
                <dd className="mt-2 font-medium">{m.value}</dd>
              </div>
            ))}
          </motion.dl>
        </header>

        <motion.div
          className="container-x mt-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease }}
        >
          <ProjectCover project={project} size="hero" priority className="aspect-[16/10] rounded-[1.5rem] border border-line md:aspect-[21/9]" />
        </motion.div>

        <div className="container-x mt-16 grid gap-12 md:mt-24 md:grid-cols-12">
          {/* Sommaire */}
          <aside className="hidden md:col-span-3 md:block">
            <div className="sticky top-28">
              <p className="eyebrow">Sommaire</p>
              <ul className="mt-5 space-y-2 text-sm">
                <li>
                  <a href="#resume" className="text-muted hover:text-ink">
                    En bref
                  </a>
                </li>
                {project.sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="text-muted hover:text-ink">
                      {s.title}
                    </a>
                  </li>
                ))}
                {hasGallery && (
                  <li>
                    <a href="#galerie-titre" className="text-muted hover:text-ink">
                      La galerie
                    </a>
                  </li>
                )}
              </ul>
              {project.tags.length > 0 && (
                <ul className="mt-10 flex flex-wrap gap-2">
                  {project.tags.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </aside>

          <div className="md:col-span-9">
            <Reveal>
              <p id="resume" className="scroll-mt-28 pb-14 font-display text-[clamp(1.4rem,2.6vw,2.1rem)] leading-[1.3] tracking-[-0.025em]">
                {project.summary}
              </p>
            </Reveal>
            {project.tags.length > 0 && (
              <ul className="-mt-6 mb-12 flex flex-wrap gap-2 md:hidden">
                {project.tags.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
            )}

            {project.sections.map((s, i) => (
              <SectionBlock key={s.id} section={s} index={i} slug={project.slug} />
            ))}

            {hasGallery && <Gallery project={project} />}

            {project.links.filter((l) => isSet(l.url)).length > 0 && (
              <div className="flex flex-wrap gap-3 border-t border-line py-12">
                {project.links
                  .filter((l) => isSet(l.url))
                  .map((l) => (
                    <a key={l.url} href={asset(l.url)} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                      {l.label}
                      <ArrowUpRight size={16} />
                    </a>
                  ))}
              </div>
            )}
          </div>
        </div>

        {/* Projet suivant */}
        {next && next.slug !== project.slug && (
          <nav aria-label="Projet suivant" className="mt-16 border-t border-line">
            <Link to={`/projets/${next.slug}`} className="group container-x flex flex-col gap-4 py-16 md:flex-row md:items-end md:justify-between md:py-24">
              <div>
                <span className="eyebrow">Projet suivant</span>
                <p className="mt-4 font-display text-[clamp(2.25rem,6vw,5rem)] leading-none font-medium tracking-[-0.045em] transition-colors group-hover:text-accent">
                  {next.title}
                </p>
              </div>
              <span className="grid size-16 place-items-center rounded-full border border-line-strong transition-all duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent md:size-20">
                <ArrowRight size={24} className="transition-transform duration-500 group-hover:translate-x-0.5" />
              </span>
            </Link>
          </nav>
        )}
      </article>
    </Page>
  )
}
