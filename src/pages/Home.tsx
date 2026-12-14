import { useEffect } from 'react'
import { Link } from 'react-router'
import { motion } from 'motion/react'
import { ArrowRight, ArrowUpRight, Award, BadgeCheck, FolderKanban, GraduationCap, Languages, MapPin, UserRound } from 'lucide-react'
import { useContent } from '../content/ContentProvider'
import { usePageMeta } from '../hooks/usePageMeta'
import Page from '../components/ui/Page'
import Reveal from '../components/ui/Reveal'
import SmartImage from '../components/ui/SmartImage'
import ExpertiseIcon from '../components/ui/ExpertiseIcon'
import ToolTile from '../components/ui/ToolTile'
import CvButton from '../components/ui/CvButton'
import Availability from '../components/ui/Availability'
import ProjectCarousel from '../components/projects/ProjectCarousel'
import { prefetchAllRoutes } from '../components/layout/nav'
import { isSet } from '../lib/utils'

const ease = [0.22, 1, 0.36, 1] as const

export default function Home() {
  const { site, projects, skills, journey } = useContent()
  usePageMeta(null)

  // Une fois l'accueil affiché, on précharge discrètement les autres pages.
  useEffect(() => {
    const id = window.setTimeout(prefetchAllRoutes, 2500)
    return () => window.clearTimeout(id)
  }, [])

  const { hero, identity } = site
  const credentials = site.credentials?.items ?? []
  const stack = skills.stack?.items ?? []
  const certified = credentials.filter((c) => c.icon !== 'tech').length
  const hasExcellence = journey.certifications.some((c) => /excellence/i.test(c.title))

  // Statistiques : uniquement des faits vérifiables, tirés du contenu.
  const stats = [
    { icon: BadgeCheck, value: String(certified), label: 'Domaines certifiés' },
    { icon: FolderKanban, value: String(projects.projects.length), label: 'Projets présentés' },
    { icon: Languages, value: String(skills.languages?.length ?? 0), label: 'Langues parlées' },
    hasExcellence
      ? { icon: Award, value: 'Mention', label: 'D’excellence au certificat' }
      : { icon: GraduationCap, value: 'Bac+3', label: 'Informatique de gestion' },
  ].filter((s) => s.value !== '0')

  return (
    <Page>
      {/* ------------------------------------------------------------ HERO */}
      <section className="relative overflow-hidden" aria-labelledby="hero-title">
        <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="container-x relative grid items-center gap-12 pt-28 pb-20 md:pt-32 lg:grid-cols-12 lg:gap-8 lg:pb-24">
          <div className="lg:col-span-7">
            <motion.div
              className="flex flex-wrap items-center gap-3"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
            >
              <span className="eyebrow">{hero.eyebrow}</span>
              <Availability />
            </motion.div>

            <motion.h1
              id="hero-title"
              className="mt-6 font-display text-[clamp(2.5rem,6vw,4.25rem)] leading-[1.02] font-bold tracking-[-0.04em]"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease }}
            >
              {hero.greeting ?? 'Bonjour, je suis'} <span className="text-accent">{identity.firstName}</span>
              <span className="mt-2 block text-[0.62em] leading-[1.1] font-semibold tracking-[-0.03em]">{hero.title}</span>
            </motion.h1>

            <motion.p
              className="mt-6 max-w-xl text-lg leading-relaxed text-muted"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease }}
            >
              {hero.intro}
            </motion.p>

            <motion.div
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35, ease }}
            >
              <Link to="/projets" className="btn btn-primary">
                Voir mes projets
                <ArrowUpRight size={17} className="arrow" />
              </Link>
              <CvButton variant="btn-outline" />
            </motion.div>

            {stack.length > 0 && (
              <motion.div
                className="mt-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                <p className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">Outils que j’utilise</p>
                <ul className="mt-4 flex flex-wrap gap-3">
                  {stack.slice(0, 7).map((t) => (
                    <li key={t.name} className="transition-transform hover:-translate-y-0.5">
                      <ToolTile tool={t} />
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </div>

          <motion.div
            className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.15, ease }}
          >
            <HeroVisual photo={identity.photo} alt={identity.photoAlt} location={identity.location} />
          </motion.div>
        </div>
      </section>

      {/* ------------------------------------------------------- À PROPOS */}
      <section className="border-y border-line bg-bg-2" aria-labelledby="apropos-titre">
        <div className="container-x grid items-center gap-12 py-20 md:py-24 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow">À propos</span>
            <h2 id="apropos-titre" className="mt-5 max-w-md font-display text-[clamp(1.8rem,3.5vw,2.5rem)] leading-[1.15] font-semibold tracking-[-0.03em]">
              {hero.about?.title ?? 'Je suis passionnée par la création de solutions digitales'}
            </h2>
            {hero.about?.text && <p className="mt-5 max-w-lg leading-relaxed text-muted">{hero.about.text}</p>}
            <Link to="/a-propos" className="btn btn-outline mt-8 min-h-11 text-sm">
              En savoir plus sur moi
              <UserRound size={16} />
            </Link>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="grid grid-cols-2 overflow-hidden rounded-xl border border-line">
              {stats.map(({ icon: Icon, value, label }, i) => (
                <li
                  key={label}
                  className={
                    'flex items-center gap-4 p-5 md:p-7 ' +
                    (i % 2 === 0 ? 'border-r border-line ' : '') +
                    (i < 2 ? 'border-b border-line' : '')
                  }
                >
                  <span className="icon-tile shrink-0">
                    <Icon size={20} />
                  </span>
                  <span>
                    <span className="block font-display text-2xl font-bold tracking-[-0.02em] md:text-3xl">{value}</span>
                    <span className="block text-sm text-muted">{label}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------- COMPÉTENCES */}
      <section className="container-x py-20 md:py-28" aria-labelledby="competences-titre">
        <Reveal className="text-center">
          <span className="eyebrow-plain">Mes compétences</span>
          <h2 id="competences-titre" className="mt-3 font-display text-[clamp(1.8rem,3.5vw,2.5rem)] font-semibold tracking-[-0.03em]">
            Domaines & outils que je maîtrise
          </h2>
          <span className="mx-auto mt-4 block h-0.5 w-12 rounded-full bg-accent" aria-hidden="true" />
        </Reveal>

        {/* Domaines : trois certifiés, un en licence */}
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.groups.map((g, i) => (
            <Reveal as="li" key={g.id} delay={i * 0.05}>
              <Link
                to="/competences"
                className="group flex h-full flex-col rounded-xl border border-line bg-surface p-5 transition-colors hover:border-accent"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="icon-tile">
                    <ExpertiseIcon name={g.icon} size={20} />
                  </span>
                  {g.credential && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-accent-soft px-2 py-1 text-[0.7rem] font-semibold text-accent-ink">
                      {g.icon === 'tech' ? <GraduationCap size={12} /> : <BadgeCheck size={12} />}
                      {g.credential}
                    </span>
                  )}
                </div>
                <h3 className="mt-4 font-display font-semibold tracking-[-0.01em]">{g.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{g.lead}</p>
              </Link>
            </Reveal>
          ))}
        </ul>

        {/* Outils */}
        {stack.length > 0 && (
          <ul className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {stack.map((t, i) => (
              <Reveal as="li" key={t.name} delay={(i % 3) * 0.05} className="flex items-center gap-4 border-b border-line py-4">
                <ToolTile tool={t} size="sm" />
                <span className="min-w-0">
                  <span className="block font-medium">{t.name}</span>
                  <span className="block truncate text-sm text-muted">{t.usage}</span>
                </span>
              </Reveal>
            ))}
          </ul>
        )}

        <Reveal className="mt-10 text-center">
          <Link to="/competences" className="inline-flex items-center gap-2 text-sm font-medium text-accent-ink">
            <span className="link-u">Voir le détail de mes compétences</span>
            <ArrowRight size={15} />
          </Link>
        </Reveal>
      </section>

      {/* ------------------------------------------------------- PROJETS */}
      <section className="border-t border-line bg-bg-2" aria-labelledby="projets-titre">
        <div className="container-x py-20 md:py-28">
          <Reveal className="text-center">
            <span className="eyebrow-plain">Projets</span>
            <h2 id="projets-titre" className="mt-3 font-display text-[clamp(1.8rem,3.5vw,2.5rem)] font-semibold tracking-[-0.03em]">
              Quelques-unes de mes réalisations
            </h2>
            <span className="mx-auto mt-4 block h-0.5 w-12 rounded-full bg-accent" aria-hidden="true" />
          </Reveal>
          <Reveal className="mt-12">
            <ProjectCarousel projects={projects.projects} />
          </Reveal>
        </div>
      </section>
    </Page>
  )
}

/** Visuel de l'en-tête : cercle violet, portrait, carte « profil.ts » et flèche dessinée. */
function HeroVisual({ photo, alt, location }: { photo: string; alt: string; location: string }) {
  return (
    <div className="relative aspect-square">
      {/* Cercle violet */}
      <div
        aria-hidden="true"
        className="absolute inset-[6%] rounded-full bg-[radial-gradient(circle_at_30%_25%,#8b7dff,#5a46e6_55%,#3b2db4)] shadow-[0_0_120px_-20px_rgba(115,102,255,0.7)]"
      />
      {/* Points décoratifs */}
      <svg aria-hidden="true" className="absolute top-[2%] right-[2%] h-16 w-24 text-accent/60" viewBox="0 0 96 64">
        {Array.from({ length: 24 }, (_, i) => (
          <circle key={i} cx={6 + (i % 6) * 16} cy={6 + Math.floor(i / 6) * 16} r="2" fill="currentColor" />
        ))}
      </svg>

      {/* Portrait */}
      <div className="absolute inset-x-[20%] top-[12%] bottom-[2%] overflow-hidden rounded-t-[999px] rounded-b-2xl border border-white/10 bg-surface-2 shadow-2xl">
        {isSet(photo) ? (
          <SmartImage src={photo} alt={alt} priority className="size-full object-cover object-top" />
        ) : (
          <div className="grid size-full place-items-center font-display text-7xl font-bold text-accent-ink">RG</div>
        )}
      </div>

      {/* Carte « code » */}
      <div aria-hidden="true" className="absolute right-[-4%] bottom-[-6%] w-[58%] max-w-[16.5rem] rounded-xl border border-line-strong bg-[#0d1124]/90 p-3 font-mono text-[0.6rem] leading-[1.5] text-[#c9cdea] shadow-2xl backdrop-blur sm:p-4 sm:text-[0.68rem] lg:text-[0.6rem] xl:text-[0.72rem]">
        <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-2 text-[0.65rem] text-[#9aa2c4]">
          <span>&lt;/&gt; profil.ts</span>
          <span className="size-2 rounded-full bg-emerald-400" aria-hidden="true" />
        </div>
        <p>
          <span className="text-[#c792ea]">const</span> <span className="text-[#82aaff]">ritch</span> = {'{'}
        </p>
        <p className="pl-3">
          ville: <span className="text-[#ffcb6b]">"Brazzaville"</span>,
        </p>
        <p className="pl-3">
          certifiée: [<span className="text-[#ffcb6b]">"Design"</span>, <span className="text-[#ffcb6b]">"Marketing"</span>,{' '}
          <span className="text-[#ffcb6b]">"IA"</span>],
        </p>
        <p className="pl-3">
          licence: <span className="text-[#ffcb6b]">"Informatique de gestion"</span>,
        </p>
        <p className="pl-3">
          passion: <span className="text-[#ffcb6b]">"Créer des solutions utiles"</span>
        </p>
        <p>{'};'}</p>
      </div>

      {/* Flèche dessinée */}
      <svg
        aria-hidden="true"
        className="absolute bottom-[16%] left-[2%] hidden h-20 w-16 text-ink/70 sm:block"
        viewBox="0 0 64 80"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      >
        <path d="M10 76c-6-14 4-24 14-20s4 16-4 10 2-30 30-44" />
        <path d="M42 8l8 4-6 7" />
      </svg>

      {/* Localisation */}
      <div className="absolute top-[4%] left-[-2%] flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm shadow-lg">
        <MapPin size={15} className="text-accent" />
        {location}
      </div>
    </div>
  )
}
