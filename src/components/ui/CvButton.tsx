import { Download } from 'lucide-react'
import { useContent } from '../../content/ContentProvider'
import { asset, cx, isSet, SHOW_PLACEHOLDERS } from '../../lib/utils'
import Todo from './Todo'

/** Bouton de téléchargement du CV : affiché seulement si site.json → cv.file est renseigné. */
export default function CvButton({ className, variant = 'btn-outline' }: { className?: string; variant?: string }) {
  const { cv, identity } = useContent().site
  if (!isSet(cv.file)) return SHOW_PLACEHOLDERS ? <Todo>CV PDF → public/cv/ + site.json</Todo> : null
  return (
    <a
      href={asset(cv.file)}
      download={`CV-${identity.shortName}-${identity.lastName}.pdf`.replace(/\s+/g, '-')}
      className={cx('btn', variant, className)}
    >
      Télécharger mon CV
      <Download size={16} className="arrow-down" />
    </a>
  )
}
