import { BrainCircuit, Database, Megaphone, Palette, type LucideProps } from 'lucide-react'
import type { ExpertiseIcon as IconKey } from '../../content/types'

const ICONS = { design: Palette, marketing: Megaphone, ia: BrainCircuit, tech: Database } as const

/** Pictogramme d'un domaine d'expertise (design, marketing, ia, tech). */
export default function ExpertiseIcon({ name, ...props }: { name?: IconKey } & LucideProps) {
  const Icon = ICONS[name ?? 'tech'] ?? Database
  return <Icon aria-hidden="true" strokeWidth={1.6} {...props} />
}
