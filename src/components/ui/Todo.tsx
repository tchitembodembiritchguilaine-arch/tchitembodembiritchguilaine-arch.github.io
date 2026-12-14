import type { ReactNode } from 'react'
import { PencilLine } from 'lucide-react'

/** Repère « à compléter », affiché uniquement en développement (npm run dev). */
export default function Todo({ children }: { children: ReactNode }) {
  return (
    <span className="todo max-w-full flex-wrap [overflow-wrap:anywhere]" title="Visible uniquement en développement">
      <PencilLine size={12} aria-hidden="true" />
      À renseigner : {children}
    </span>
  )
}
