import { useEffect } from 'react'
import { Link } from 'react-router'
import { motion } from 'motion/react'
import { ArrowRight, ArrowUpRight, BadgeCheck, GraduationCap, MapPin } from 'lucide-react'
import { useContent } from '../content/ContentProvider'
import { usePageMeta } from '../hooks/usePageMeta'
import Page from '../components/ui/Page'
import Reveal from '../components/ui/Reveal'
import Portrait from '../components/ui/Portrait'
import Availability from '../components/ui/Availability'
import RotatingWords from '../components/ui/RotatingWords'
import Highlight from '../components/ui/Highlight'
import ExpertiseIcon from '../components/ui/ExpertiseIcon'
import CvButton from '../components/ui/CvButton'
import ProjectCard from '../components/projects/ProjectCard'
import { prefetchAllRoutes } from '../components/layout/nav'

const ease = [0.22, 1, 0.36, 1] as const

export default function Home() {
  const { site, projects, skills, about } = useContent()
  usePageMeta(null)

  // Une fois l'accueil affiché, on précharge discrètement les autres pages.
  useEffect(() => {
    const id = window.setTimeout(prefetchAllRoutes, 2500)
    return () => window.clearTimeout(id)
  }, [])

  const featured = projects.projects.filter((p) => p.featured)
  const titleOf = (slug: string) => projects.projects.find((p) => p.slug === slug)?.title
  const { hero, identity } = site
  const credentials = site.credentials?.items ?? []

  return (
    <Page>
      {/* ------------------------------------------------------------ HERO */}
      <section className="container-x relative pt-28 md:pt-36" aria-labelledby="hero-title">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="flex flex-col md:col-span-7 md:pt-4">
            <motion.div
              className="flex flex-wrap items-center gap-3"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease }}
            >
              <span className="eyebrow">{hero.eyebrow}</span>
              <Availability />
            </motion.div>

            <motion.p
              className="mt-8 font-display text-base font-medium tracking-[0.01em] md:text-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              {identity.firstName} <span className="text-muted">{identity.lastName}</span>
              <span className="mx-2 text-line-strong" aria-hidden="true">
                /
              </span>
              <span className="text-accent">
                <RotatingWords words={hero.domains} />
              </span>
            </motion.p>

            <h1
              id="hero-title"
              className="mt-4 font-display text-[clamp(2.75rem,7vw,6rem)] leading-[0.95] font-medium tracking-[-0.05em]"
            >
              <motion.span
                className="block"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.15, ease }}
              >
                <Highlight text={hero.title} highlight={hero.highlight} />
              </motion.span>
            </h1>

            <motion.p
              className="mt-8 max-w-xl text-lg leading-relaxed text-muted md:text-[1.2rem]"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35, ease }}
            >
              {hero.intro}
            </motion.p>

            <motion.div
              className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45, ease }}
            >
              <Link to="/projets" className="btn btn-primary">
                Découvrir mes projets
                <ArrowRight size={17} className="arrow" />
              </Link>
              <Link to="/contact" className="btn btn-outline">
                Me contacter
              </Link>
              <CvButton variant="btn-outline" />
            </motion.div>
          </div>

          <motion.div
            className="relative md:col-span-5"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.2, ease }}
          >
            <Portrait className="aspect-[4/5] w-full" />
            <div className="absolute -bottom-5 left-5 flex items-center gap-2 rounded-full border border-line bg-bg px-4 py-2.5 text-sm shadow-[0_10px_30px_-15px_rgba(0,0,0,0.3)] md:-left-8">
              <MapPin size={15} className="text-accent" />
              {identity.location}
            </div>
          </motion.div>
        </div>

        {/* Références : certifications et diplôme, lisibles en un coup d'œil */}
        {credentials.length > 0 && (
          <motion.ul
            aria-label="Certifications et formation"
            className="mt-20 grid grid-cols-1 gap-px overflow-hidden rounded-[1.25rem] border border-line bg-line sm:grid-cols-2 md:mt-24 lg:grid-cols-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {credentials.map((c) => (
              <li key={c.title} className="flex items-center gap-3.5 bg-bg p-5 md:p-6">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-ink">
                  <ExpertiseIcon name={c.icon} size={18} />
                </span>
                <span>
                  <span className="block font-display font-medium tracking-[-0.01em]">{c.title}</span>
                  <span className="mt-1 inline-flex items-center gap-1.5 text-sm text-muted">
                    {c.icon === 'tech' ? (
                      <GraduationCap size={14} className="text-accent" />
                    ) : (
                      <BadgeCheck size={14} className="text-accent" />
                    )}
                    {c.status}
                  </span>
                </span>
              </li>
            ))}
          </motion.ul>
        )}
      </section>

      {/* ------------------------------------------------------- MANIFESTE */}
      <section className="container-x py-24 md:py-32" aria-label="Présentation">
        <div className="grid gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-3">
            <span className="eyebrow">Profil</span>
          </Reveal>
          <div className="md:col-span-9">
            <Reveal>
              <p className="font-display text-[clamp(1.5rem,3vw,2.5rem)] leading-[1.22] tracking-[-0.03em]">
                {about.statement ?? about.lead}{' '}
                <span className="text-muted">
                  Je relie <span className="serif-accent">l’image</span>, <span className="serif-accent">le message</span> et{' '}
                  <span className="serif-accent">l’outil</span> qui les fait exister.
                </span>
              </p>
            </Reveal>
            <Reveal delay={0.1} className="mt-10">
              <Link to="/a-propos" className="group inline-flex items-center gap-2 font-medium">
                <span className="link-u">Découvrir mon parcours</span>
                <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- EXPERTISES */}
      <section className="border-y border-line bg-surface" aria-labelledby="expertise-titre">
        <div className="container-x py-24 md:py-32">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <span className="eyebrow">Expertises</span>
              <h2 id="expertise-titre" className="mt-4 max-w-2xl font-display text-[clamp(2.1rem,4.5vw,3.5rem)] leading-[1.02] font-medium tracking-[-0.04em]">
                Quatre domaines, <span className="serif-accent">un seul profil</span>.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <Link to="/competences" className="btn btn-outline">
                Toutes mes compétences
                <ArrowRight size={16} className="arrow" />
              </Link>
            </Reveal>
          </div>

          <ul className="mt-14 grid gap-5 md:grid-cols-2">
            {skills.groups.map((g, i) => (
              <Reveal as="li" key={g.id} delay={(i % 2) * 0.08} className="flex flex-col rounded-[1.25rem] border border-line bg-bg p-7 md:p-9">
                <div className="flex items-center justify-between gap-4">
                  <span className="grid size-12 place-items-center rounded-2xl bg-accent-soft text-accent-ink">
                    <ExpertiseIcon name={g.icon} size={22} />
                  </span>
                  {g.credential && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent-soft/60 px-3 py-1 text-xs font-medium text-accent-ink">
                      {g.icon === 'tech' ? <GraduationCap size={13} /> : <BadgeCheck size={13} />}
                      {g.credential}
                    </span>
                  )}
                </div>
                <h3 className="mt-7 font-display text-2xl font-medium tracking-[-0.03em] md:text-[1.7rem]">{g.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{g.lead}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {g.items.slice(0, 4).map((item) => (
                    <li key={item} className="rounded-full bg-surface-2 px-3 py-1.5 text-[0.8125rem]">
                      {item}
                    </li>
                  ))}
                </ul>
                {g.projects && g.projects.length > 0 && (
                  // mt-auto aligne ce pied de carte en bas ; pt-7 garantit l'espace minimal.
                  <div className="mt-auto pt-7">
                  <p className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-5 text-sm">
                    <span className="text-muted">En pratique :</span>
                    {g.projects
                      .filter((slug) => titleOf(slug))
                      .map((slug) => (
                        <Link key={slug} to={`/projets/${slug}`} className="group inline-flex items-center gap-1 font-medium text-accent">
                          <span className="link-u">{titleOf(slug)}</span>
                          <ArrowUpRight size={14} />
                        </Link>
                      ))}
                  </p>
                  </div>
                )}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------------- PROJETS */}
      <section id="selection" className="container-x py-24 md:py-32" aria-labelledby="projets-titre">
        <div className="flex flex-col gap-6 border-b border-line pb-8 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <span className="eyebrow">Sélection</span>
            <h2 id="projets-titre" className="mt-4 font-display text-[clamp(2.25rem,5vw,4rem)] leading-none font-medium tracking-[-0.04em]">
              Projets <span className="serif-accent">choisis</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link to="/projets" className="btn btn-outline">
              Tous les projets ({projects.projects.length})
              <ArrowRight size={16} className="arrow" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-14 md:mt-16 md:grid-cols-2">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.1}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </section>
    </Page>
  )
}
