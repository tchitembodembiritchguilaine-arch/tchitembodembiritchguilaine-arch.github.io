import type { CardItem, MediaItem, ProjectSection } from '../../content/types'
import { asset, cx, SHOW_PLACEHOLDERS } from '../../lib/utils'
import Reveal from '../ui/Reveal'
import SmartImage from '../ui/SmartImage'
import Todo from '../ui/Todo'

const asCard = (item: string | CardItem): CardItem => (typeof item === 'string' ? { title: item, text: '' } : item)
const isVideo = (m: MediaItem) => m.type === 'video' || /\.(mp4|webm)$/i.test(m.src)

/** Rendu d'une section de projet selon son type (projects.json → sections[].kind). */
export default function SectionBlock({ section, index, slug }: { section: ProjectSection; index: number; slug: string }) {
  const { kind, title, body, items = [], media = [] } = section

  return (
    <section id={section.id} className="scroll-mt-28 border-t border-line py-14 md:py-16" aria-labelledby={`${section.id}-titre`}>
      <Reveal>
        <div className="flex items-baseline gap-4">
          <span className="font-display text-sm text-muted tabular-nums">{String(index + 1).padStart(2, '0')}</span>
          <h2 id={`${section.id}-titre`} className="font-display text-[clamp(1.6rem,3vw,2.25rem)] font-medium tracking-[-0.035em]">
            {title}
          </h2>
        </div>
      </Reveal>

      {kind === 'quote' ? (
        <Reveal delay={0.05}>
          <blockquote className="mt-8 rounded-r-xl border-l-4 border-accent bg-accent-soft/40 py-6 pr-6 pl-6 font-display text-[clamp(1.35rem,2.6vw,2rem)] leading-[1.3] font-medium tracking-[-0.02em] md:pl-10">
            « {body} »
          </blockquote>
        </Reveal>
      ) : (
        body && (
          <Reveal delay={0.05}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{body}</p>
          </Reveal>
        )
      )}

      {kind === 'list' && items.length > 0 && (
        <ul className="mt-8 max-w-2xl">
          {items.map((item, i) => (
            <Reveal as="li" key={i} delay={i * 0.04} className="flex gap-4 border-b border-line py-4 first:border-t">
              <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              <span className="leading-relaxed">{asCard(item).title}</span>
            </Reveal>
          ))}
        </ul>
      )}

      {kind === 'cards' && (
        <ul className="mt-10 grid gap-px overflow-hidden rounded-[1.25rem] border border-line bg-line sm:grid-cols-2">
          {items.map(asCard).map((c, i) => (
            <Reveal as="li" key={c.title} delay={(i % 2) * 0.06} className="group bg-surface p-6 transition-colors duration-300 hover:bg-accent-soft md:p-8">
              <h3 className="font-display text-lg font-medium tracking-[-0.02em] group-hover:text-accent-ink">{c.title}</h3>
              {c.text && <p className="mt-2 leading-relaxed text-muted">{c.text}</p>}
            </Reveal>
          ))}
        </ul>
      )}

      {kind === 'palette' && (
        <ul className="mt-10 grid gap-4 sm:grid-cols-3">
          {items.map(asCard).map((c, i) => (
            <Reveal as="li" key={c.title} delay={i * 0.06} className="overflow-hidden rounded-[1.25rem] border border-line bg-surface">
              <div className="flex aspect-[4/3] items-end p-5" style={{ background: c.color }}>
                {c.code && <span className="rounded-full bg-black/25 px-3 py-1 font-mono text-sm text-white">{c.code}</span>}
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg font-medium tracking-[-0.02em]">{c.title}</h3>
                {c.text && <p className="mt-2 text-sm leading-relaxed text-muted">{c.text}</p>}
              </div>
            </Reveal>
          ))}
        </ul>
      )}

      {kind === 'steps' && (
        <ol className={cx('mt-10 grid gap-5', items.length === 3 ? 'md:grid-cols-3' : 'sm:grid-cols-2')}>
          {items.map(asCard).map((c, i) => (
            <Reveal as="li" key={c.title} delay={i * 0.08} className="card relative p-7">
              <span className="icon-tile font-display text-lg font-semibold">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-6 font-display text-xl font-medium tracking-[-0.02em]">{c.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{c.text}</p>
            </Reveal>
          ))}
        </ol>
      )}

      {kind === 'media' &&
        (media.length > 0 ? (
          <div className={cx('mt-10 grid items-start gap-5 sm:grid-cols-2', media.length === 3 && !media.some(isVideo) && 'lg:grid-cols-3')}>
            {media.map((m, i) => {
              const video = isVideo(m)
              // Pleine largeur : les vidéos et les visuels marqués « wide » (planches panoramiques).
              const wide = video || !!m.wide
              return (
                <Reveal as="div" key={m.src} delay={(i % 2) * 0.06} className={wide ? 'sm:col-span-2' : ''}>
                  <figure className={video && m.vertical ? 'mx-auto max-w-[22rem]' : ''}>
                    <div className="overflow-hidden rounded-[1.25rem] border border-line bg-surface-2">
                      {video ? (
                        <video
                          controls
                          playsInline
                          preload="none"
                          poster={m.poster ? asset(m.poster) : undefined}
                          aria-label={m.alt}
                          className={cx('block w-full bg-[#0b2a1f]', m.vertical ? 'aspect-[9/16]' : 'aspect-video')}
                        >
                          <source src={asset(m.src)} type="video/mp4" />
                        </video>
                      ) : (
                        <SmartImage src={m.src} alt={m.alt} className="w-full" />
                      )}
                    </div>
                    {m.caption && <figcaption className="mt-3 text-sm text-muted">{m.caption}</figcaption>}
                  </figure>
                </Reveal>
              )
            })}
          </div>
        ) : (
          SHOW_PLACEHOLDERS && (
            <div className="mt-10 grid aspect-[16/7] place-items-center rounded-[1.25rem] border border-dashed border-line-strong">
              <Todo>
                visuels → public/images/projets/{slug}/ puis sections « {section.id} » → media
              </Todo>
            </div>
          )
        ))}
    </section>
  )
}
