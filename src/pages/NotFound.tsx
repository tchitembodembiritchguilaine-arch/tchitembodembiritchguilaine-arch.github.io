import { Link } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import { usePageMeta } from '../hooks/usePageMeta'
import Page from '../components/ui/Page'
import { NAV_ITEMS } from '../components/layout/nav'

export default function NotFound() {
  usePageMeta('Page introuvable', 'Cette page n’existe pas ou a été déplacée.', true)
  return (
    <Page>
      <section className="container-x flex min-h-[85dvh] flex-col justify-center pt-28 pb-16">
        <p className="eyebrow">Erreur 404</p>
        <h1 className="mt-6 font-display text-[clamp(5rem,20vw,15rem)] leading-[0.8] font-semibold tracking-[-0.07em]">
          4<span className="serif-accent font-normal">0</span>4
        </h1>
        <p className="mt-8 max-w-lg text-xl leading-relaxed text-muted">
          Cette page n'existe pas, ou elle a changé d'adresse. Rien de grave : voici de quoi retrouver votre chemin.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link to="/" className="btn btn-primary">
            <ArrowLeft size={17} />
            Retour à l'accueil
          </Link>
          <Link to="/projets" className="btn btn-outline">
            Voir les projets
          </Link>
        </div>
        <ul className="mt-16 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-6 text-sm text-muted">
          {NAV_ITEMS.map((n) => (
            <li key={n.to}>
              <Link to={n.to} className="link-u hover:text-ink">
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </Page>
  )
}
