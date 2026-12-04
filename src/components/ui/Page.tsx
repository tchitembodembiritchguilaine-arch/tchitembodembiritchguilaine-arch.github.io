import type { ReactNode } from 'react'
import { motion } from 'motion/react'

/** Enveloppe de page : transition d'entrée / sortie entre les routes. */
export default function Page({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
      exit={{ opacity: 0, y: -8, transition: { duration: 0.25, ease: 'easeIn' } }}
    >
      {children}
    </motion.div>
  )
}

/** En-tête de page éditorial (pages intérieures). */
export function PageHeader({
  index,
  eyebrow,
  title,
  intro,
  children,
}: {
  index: string
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  children?: ReactNode
}) {
  return (
    <header className="container-x pt-32 pb-14 md:pt-44 md:pb-20">
      <div className="flex items-center justify-between border-b border-line pb-5">
        <span className="eyebrow">{eyebrow}</span>
        <span className="font-display text-sm text-muted tabular-nums">({index})</span>
      </div>
      <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-12">
        <h1 className="font-display text-[clamp(2.6rem,7vw,5.75rem)] leading-[0.98] font-medium tracking-[-0.045em] md:col-span-8">
          {title}
        </h1>
        {intro && (
          <div className="self-end text-lg leading-relaxed text-muted md:col-span-4">{intro}</div>
        )}
      </div>
      {children}
    </header>
  )
}
