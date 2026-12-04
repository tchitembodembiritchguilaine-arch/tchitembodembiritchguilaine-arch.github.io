import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { Project } from '../../content/types'
import { asset, SHOW_PLACEHOLDERS } from '../../lib/utils'
import FilterBar from '../ui/FilterBar'
import SmartImage from '../ui/SmartImage'
import Todo from '../ui/Todo'

/** Galerie filtrable avec visionneuse plein écran (projects.json → gallery). */
export default function Gallery({ project }: { project: Project }) {
  const items = project.gallery ?? []
  const cats = project.galleryCategories ?? []
  const [active, setActive] = useState('all')
  const [open, setOpen] = useState<number | null>(null)

  const list = active === 'all' ? items : items.filter((g) => g.category === active)
  const usedCats = cats.filter((c) => items.some((g) => g.category === c.id))

  if (items.length === 0) {
    return (
      <section className="border-t border-line py-16" aria-labelledby="galerie-titre">
        <h2 id="galerie-titre" className="font-display text-[clamp(1.6rem,3vw,2.25rem)] font-medium tracking-[-0.035em]">
          La galerie
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          La sélection de créations est en cours de constitution : {cats.map((c) => c.label.toLowerCase()).join(', ')}.
          Pour découvrir des exemples dès maintenant,{' '}
          <Link to="/contact" className="text-ink underline decoration-line-strong underline-offset-4 hover:decoration-accent">
            contactez-moi
          </Link>
          .
        </p>
        {SHOW_PLACEHOLDERS && (
          <p className="mt-6">
            <Todo>images → public/images/creations/ puis projects.json → gallery</Todo>
          </p>
        )}
      </section>
    )
  }

  return (
    <section className="border-t border-line py-16" aria-labelledby="galerie-titre">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 id="galerie-titre" className="font-display text-[clamp(1.6rem,3vw,2.25rem)] font-medium tracking-[-0.035em]">
            La galerie
          </h2>
          {project.galleryIntro && <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{project.galleryIntro}</p>}
        </div>
        {usedCats.length > 1 && (
          <FilterBar
            label="Filtrer les créations"
            layoutId="gallery-pill"
            active={active}
            onChange={setActive}
            filters={[{ id: 'all', label: 'Toutes', count: items.length }, ...usedCats.map((c) => ({ ...c, count: items.filter((g) => g.category === c.id).length }))]}
          />
        )}
      </div>

      <motion.ul layout className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
        <AnimatePresence mode="popLayout">
          {list.map((g, i) => (
            <motion.li
              layout
              key={g.src}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.45, delay: i * 0.03 }}
              className="mb-5 break-inside-avoid"
            >
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="group block w-full text-left"
                aria-label={`Agrandir : ${g.title}`}
              >
                <div className="overflow-hidden rounded-2xl border border-line bg-surface-2">
                  <SmartImage src={g.src} alt={g.alt} className="w-full transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
                <p className="mt-3 flex items-baseline justify-between gap-3 text-sm">
                  <span className="font-medium">{g.title}</span>
                  <span className="text-muted">{[cats.find((c) => c.id === g.category)?.label, g.year].filter(Boolean).join(' · ')}</span>
                </p>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <Lightbox items={list} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </section>
  )
}

function Lightbox({
  items,
  index,
  onClose,
  onIndex,
}: {
  items: NonNullable<Project['gallery']>
  index: number | null
  onClose: () => void
  onIndex: (i: number) => void
}) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const go = useCallback(
    (d: number) => index !== null && onIndex((index + d + items.length) % items.length),
    [index, items.length, onIndex],
  )

  useEffect(() => {
    if (index === null) return
    const previous = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      previous?.focus()
    }
  }, [index, go, onClose])

  const item = index !== null ? items[index] : null

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          className="fixed inset-0 z-[70] flex flex-col bg-[#111111]/95 text-[#F8F8F5] backdrop-blur"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <div className="flex items-center justify-between p-4 md:p-6" onClick={(e) => e.stopPropagation()}>
            <p className="text-sm">
              <span className="font-medium">{item.title}</span>
              <span className="ml-3 opacity-60 tabular-nums">
                {index! + 1} / {items.length}
              </span>
            </p>
            <button ref={closeRef} type="button" onClick={onClose} aria-label="Fermer" className="grid size-11 place-items-center rounded-full border border-white/20 hover:bg-white/10">
              <X size={18} />
            </button>
          </div>
          <div className="relative flex flex-1 items-center justify-center px-4 pb-6 md:px-20">
            <motion.img
              key={item.src}
              src={asset(item.src)}
              alt={item.alt}
              className="max-h-[78dvh] max-w-full rounded-lg object-contain"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={(e) => e.stopPropagation()}
            />
            {items.length > 1 && (
              <>
                <button type="button" aria-label="Image précédente" onClick={(e) => (e.stopPropagation(), go(-1))} className="absolute left-2 grid size-11 place-items-center rounded-full border border-white/20 bg-black/30 hover:bg-white/10 md:left-6">
                  <ChevronLeft size={20} />
                </button>
                <button type="button" aria-label="Image suivante" onClick={(e) => (e.stopPropagation(), go(1))} className="absolute right-2 grid size-11 place-items-center rounded-full border border-white/20 bg-black/30 hover:bg-white/10 md:right-6">
                  <ChevronRight size={20} />
                </button>
              </>
            )}
          </div>
          {item.description && (
            <p className="mx-auto max-w-2xl px-6 pb-8 text-center text-sm opacity-75" onClick={(e) => e.stopPropagation()}>
              {item.description}
            </p>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
