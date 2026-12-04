import { Link } from 'react-router'
import { ArrowRight, ArrowUpRight, BadgeCheck, Check, GraduationCap } from 'lucide-react'
import { useContent } from '../content/ContentProvider'
import { usePageMeta } from '../hooks/usePageMeta'
import Page, { PageHeader } from '../components/ui/Page'
import Reveal from '../components/ui/Reveal'
import ExpertiseIcon from '../components/ui/ExpertiseIcon'

export default function Skills() {
  const { skills, projects } = useContent()
  const titleOf = (slug: string) => projects.projects.find((p) => p.slug === slug)?.title
  usePageMeta('Compétences', 'Design graphique, marketing digital, intelligence artificielle et informatique de gestion : compétences, certifications et outils.')

  return (
    <Page>
      <PageHeader
        index="02"
        eyebrow="Compétences"
        title={
          <>
            Ce que je sais <span className="serif-accent">faire</span>, et avec quoi.
          </>
        }
        intro="Trois certifications et une licence en fin de cycle : quatre domaines complémentaires pour suivre un projet de la stratégie jusqu'à sa réalisation."
      />

      <section className="container-x pb-24 md:pb-32" aria-label="Domaines de compétences">
        <div className="grid gap-5 md:grid-cols-2">
          {skills.groups.map((g, i) => (
            <Reveal
              key={g.id}
              delay={(i % 2) * 0.08}
              as="article"
              className="card group relative overflow-hidden p-7 transition-colors duration-500 hover:border-accent md:p-10"
            >
              <div className="flex items-start justify-between">
                <span className="grid size-12 place-items-center rounded-2xl bg-accent-soft text-accent-ink">
                  <ExpertiseIcon name={g.icon} size={22} />
                </span>
                <span
                  aria-hidden="true"
                  className="font-display text-[5rem] leading-none font-semibold tracking-[-0.06em] text-line transition-colors duration-500 group-hover:text-accent-soft md:text-[7rem]"
                >
                  {g.number}
                </span>
              </div>
              {g.credential && (
                <span className="-mt-4 inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent-soft/60 px-3 py-1 text-xs font-medium text-accent-ink">
                  {g.icon === 'tech' ? <GraduationCap size={13} /> : <BadgeCheck size={13} />}
                  {g.credential}
                </span>
              )}
              <h2 className="mt-4 font-display text-3xl font-medium tracking-[-0.035em] md:text-4xl">{g.title}</h2>
              <p className="mt-3 max-w-sm text-muted">{g.lead}</p>
              <ul className="mt-8 grid gap-0 border-t border-line">
                {g.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 border-b border-line py-3.5 last:border-b-0">
                    <Check size={16} className="shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
              {g.projects && g.projects.some(titleOf) && (
                <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                  <span className="text-muted">En pratique :</span>
                  {g.projects.filter(titleOf).map((slug) => (
                    <Link key={slug} to={`/projets/${slug}`} className="inline-flex items-center gap-1 font-medium text-accent">
                      <span className="link-u">{titleOf(slug)}</span>
                      <ArrowUpRight size={14} />
                    </Link>
                  ))}
                </p>
              )}
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-surface" aria-labelledby="outils-titre">
        <div className="container-x py-24 md:py-32">
          <div className="grid gap-12 md:grid-cols-12">
            <Reveal className="md:col-span-4">
              <span className="eyebrow">Boîte à outils</span>
              <h2 id="outils-titre" className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.02] font-medium tracking-[-0.04em]">
                Mes <span className="serif-accent">outils</span> au quotidien
              </h2>
              <p className="mt-5 max-w-sm text-muted">
                Plutôt qu'un pourcentage de maîtrise, voici à quoi me sert chacun d'eux.
              </p>
            </Reveal>
            <div className="space-y-12 md:col-span-8">
              {skills.toolGroups.map((group) => (
                <Reveal key={group.title}>
                  <h3 className="eyebrow">{group.title}</h3>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                    {group.tools.map((tool) => (
                      <li
                        key={tool.name}
                        className="rounded-2xl border border-line bg-bg p-5 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-line-strong"
                      >
                        <p className="font-display text-lg font-medium tracking-[-0.02em]">{tool.name}</p>
                        <p className="mt-1 text-sm leading-relaxed text-muted">{tool.usage}</p>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
              {skills.languages && skills.languages.length > 0 && (
                <Reveal>
                  <h3 className="eyebrow">Langues</h3>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {skills.languages.map((l) => (
                      <li key={l} className="rounded-full border border-line bg-bg px-4 py-2 font-display font-medium tracking-[-0.01em]">
                        {l}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="container-x py-20">
        <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <p className="max-w-xl font-display text-2xl tracking-[-0.03em] md:text-3xl">
            Voir ces compétences <span className="serif-accent">en situation</span>.
          </p>
          <Link to="/projets" className="btn btn-primary">
            Découvrir mes projets
            <ArrowRight size={17} className="arrow" />
          </Link>
        </Reveal>
      </section>
    </Page>
  )
}
