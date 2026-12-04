import { Link } from 'react-router'
import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { ArrowRight, Award, ExternalLink } from 'lucide-react'
import { useContent } from '../content/ContentProvider'
import { usePageMeta } from '../hooks/usePageMeta'
import Page, { PageHeader } from '../components/ui/Page'
import Reveal from '../components/ui/Reveal'
import CvButton from '../components/ui/CvButton'
import Todo from '../components/ui/Todo'
import { cx, isSet, SHOW_PLACEHOLDERS } from '../lib/utils'

const STATUS_LABEL = { done: 'Terminé', ongoing: 'En cours', '': '' } as const

export default function Journey() {
  const { journey } = useContent()
  usePageMeta('Parcours', 'Formation en informatique de gestion, marketing digital chez Regard d’Afrique, programme Boyekoli et formations complémentaires.')

  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <Page>
      <PageHeader
        index="04"
        eyebrow="Parcours & formation"
        title={
          <>
            Des bases solides, des <span className="serif-accent">certifications</span> concrètes.
          </>
        }
        intro="De l'informatique de gestion aux métiers du digital : les étapes qui ont façonné mon profil."
      />

      <section className="container-x pb-24 md:pb-32" aria-label="Chronologie">
        <ol ref={ref} className="relative mx-auto max-w-4xl">
          {/* Ligne de la timeline : se remplit au défilement */}
          <span aria-hidden="true" className="absolute top-2 bottom-2 left-[0.6875rem] w-px bg-line md:left-1/2" />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: lineScale }}
            className="absolute top-2 bottom-2 left-[0.6875rem] w-px origin-top bg-accent md:left-1/2"
          />

          {journey.timeline.map((item, i) => {
            const right = i % 2 === 1
            return (
              <li key={item.id} className="relative grid pb-14 pl-12 last:pb-0 md:grid-cols-2 md:gap-16 md:pl-0">
                <span
                  aria-hidden="true"
                  className={cx(
                    'absolute top-1.5 left-0 grid size-[1.4rem] place-items-center rounded-full border bg-bg md:left-1/2 md:-translate-x-1/2',
                    item.status === 'ongoing' ? 'border-accent' : 'border-line-strong',
                  )}
                >
                  <span className={cx('size-2 rounded-full', item.status === 'ongoing' ? 'animate-pulse bg-accent' : 'bg-ink')} />
                </span>

                <Reveal className={cx(right ? 'md:col-start-2' : 'md:text-right')}>
                  <div className={cx('flex flex-wrap items-center gap-2 text-xs tracking-[0.1em] uppercase', !right && 'md:justify-end')}>
                    <span className="text-muted">{item.kind}</span>
                    {isSet(item.period) && <span className="text-muted">· {item.period}</span>}
                    {item.status && item.status !== 'done' && (
                      <span className="rounded-full bg-accent-soft px-2.5 py-1 tracking-normal text-accent-ink normal-case">
                        {STATUS_LABEL[item.status]}
                      </span>
                    )}
                  </div>
                  <h2 className="mt-3 font-display text-2xl font-medium tracking-[-0.03em] md:text-[1.75rem]">{item.title}</h2>
                  {isSet(item.place) && <p className="mt-1 font-medium text-accent">{item.place}</p>}
                  <p className="mt-3 leading-relaxed text-muted">{item.text}</p>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </section>

      {(journey.certifications.length > 0 || SHOW_PLACEHOLDERS) && (
        <section className="border-t border-line bg-surface" aria-labelledby="certifications-titre">
          <div className="container-x py-20 md:py-28">
            <Reveal>
              <span className="eyebrow">Certifications</span>
              <h2 id="certifications-titre" className="mt-4 font-display text-[clamp(1.8rem,3.5vw,2.75rem)] font-medium tracking-[-0.04em]">
                Certifications
              </h2>
            </Reveal>
            {journey.certifications.length === 0 ? (
              <p className="mt-6">
                <Todo>certifications → journey.json (section masquée tant qu'elle est vide)</Todo>
              </p>
            ) : (
              <ul className={cx('mt-10 grid gap-4', journey.certifications.length > 1 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'max-w-3xl')}>
                {journey.certifications.map((c) => (
                  <Reveal as="li" key={c.title} className="card flex flex-col p-6 md:p-8">
                    <span className="grid size-12 place-items-center rounded-2xl bg-accent-soft text-accent-ink">
                      <Award size={22} />
                    </span>
                    <p className="mt-6 font-display text-xl font-medium tracking-[-0.02em] md:text-2xl">{c.title}</p>
                    <p className="mt-1 text-muted">{[c.issuer, c.date].filter(Boolean).join(' · ')}</p>
                    {c.domains && c.domains.length > 0 && (
                      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Domaines certifiés">
                        {c.domains.map((d) => (
                          <li key={d} className="rounded-full bg-surface-2 px-3 py-1.5 text-[0.8125rem]">
                            {d}
                          </li>
                        ))}
                      </ul>
                    )}
                    {c.url && (
                      <a href={c.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm text-accent hover:underline">
                        Voir le justificatif <ExternalLink size={13} />
                      </a>
                    )}
                  </Reveal>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      <section className="container-x py-20">
        <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <CvButton variant="btn-primary" />
          <Link to="/contact" className="btn btn-outline">
            Me contacter
            <ArrowRight size={17} className="arrow" />
          </Link>
        </Reveal>
      </section>
    </Page>
  )
}
