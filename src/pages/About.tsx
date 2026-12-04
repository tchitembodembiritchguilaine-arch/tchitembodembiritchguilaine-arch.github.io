import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { useContent } from '../content/ContentProvider'
import { usePageMeta } from '../hooks/usePageMeta'
import Page, { PageHeader } from '../components/ui/Page'
import Reveal from '../components/ui/Reveal'
import Portrait from '../components/ui/Portrait'
import CvButton from '../components/ui/CvButton'

export default function About() {
  const { about, site } = useContent()
  usePageMeta('À propos', `Parcours, formation, vision du numérique et ambitions de ${site.identity.shortName} ${site.identity.lastName}.`)

  return (
    <Page>
      <PageHeader
        index="01"
        eyebrow="À propos"
        title={
          <>
            Entre <span className="serif-accent">stratégie</span>, création et technologie.
          </>
        }
        intro={about.lead}
      />

      {/* Chapitres éditoriaux */}
      <section className="container-x pb-24 md:pb-32">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="md:sticky md:top-28">
              <Reveal>
                <Portrait className="aspect-[4/5] w-full max-w-sm" />
              </Reveal>
              <Reveal delay={0.1} className="mt-6 flex flex-wrap gap-3">
                <CvButton />
              </Reveal>
            </div>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            {about.chapters.map((c, i) => (
              <Reveal key={c.id} as="article" className="grid gap-4 border-t border-line py-10 first:border-t-0 first:pt-0 sm:grid-cols-[7rem_1fr]">
                <span className="font-display text-sm text-muted tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h2 className="font-display text-2xl font-medium tracking-[-0.03em] md:text-3xl">{c.title}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-muted">{c.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Méthode */}
      <section className="border-y border-line bg-surface" aria-labelledby="methode-titre">
        <div className="container-x py-24 md:py-28">
          <Reveal>
            <span className="eyebrow">Méthode</span>
            <h2 id="methode-titre" className="mt-4 max-w-2xl font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.02] font-medium tracking-[-0.04em]">
              Quatre temps, <span className="serif-accent">une même exigence</span>.
            </h2>
          </Reveal>
          <ol className="mt-14 grid gap-px overflow-hidden rounded-[1.25rem] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {about.process.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 0.08} className="bg-surface p-7 md:p-8">
                <span className="grid size-10 place-items-center rounded-full bg-accent-soft font-display text-sm font-medium text-accent-ink">
                  {i + 1}
                </span>
                <h3 className="mt-10 font-display text-xl font-medium tracking-[-0.02em]">{step.title}</h3>
                <p className="mt-2 text-muted">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Ce qui me caractérise */}
      <section className="container-x py-24 md:py-32" aria-labelledby="traits-titre">
        <div className="grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <span className="eyebrow">Qualités</span>
            <h2 id="traits-titre" className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] leading-[1.02] font-medium tracking-[-0.04em]">
              Ce qui me <span className="serif-accent">caractérise</span>
            </h2>
          </Reveal>
          <ul className="md:col-span-8">
            {about.traits.map((t, i) => (
              <Reveal
                as="li"
                key={t.title}
                delay={i * 0.04}
                className="group flex flex-col gap-1 border-t border-line py-6 last:border-b sm:flex-row sm:items-baseline sm:gap-8"
              >
                <span className="font-display text-[clamp(1.5rem,3vw,2.25rem)] font-medium tracking-[-0.03em] transition-colors duration-300 group-hover:text-accent sm:w-1/2">
                  {t.title}
                </span>
                <span className="text-muted sm:w-1/2">{t.text}</span>
              </Reveal>
            ))}
          </ul>
        </div>
        <Reveal className="mt-20 flex flex-col gap-3 sm:flex-row">
          <Link to="/parcours" className="btn btn-primary">
            Voir mon parcours
            <ArrowRight size={17} className="arrow" />
          </Link>
          <Link to="/projets" className="btn btn-outline">
            Découvrir mes projets
          </Link>
        </Reveal>
      </section>
    </Page>
  )
}
