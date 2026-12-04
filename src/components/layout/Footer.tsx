import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import { useContent } from '../../content/ContentProvider'
import { NAV_ITEMS } from './nav'
import SocialLinks from '../ui/SocialLinks'
import Reveal from '../ui/Reveal'

export default function Footer() {
  const { site } = useContent()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line">
      <div className="container-x py-20 md:py-28">
        <Reveal>
          <p className="eyebrow">Une idée, un projet, une opportunité ?</p>
          <Link
            to="/contact"
            className="group mt-6 flex flex-wrap items-end gap-x-6 gap-y-2 font-display text-[clamp(2.5rem,8vw,6.5rem)] leading-[0.95] font-medium tracking-[-0.04em]"
          >
            <span>
              Parlons-en<span className="text-accent">.</span>
            </span>
            <span className="mb-[0.15em] grid size-[0.8em] place-items-center rounded-full border border-line-strong transition-all duration-500 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
              <ArrowUpRight className="size-[45%]" strokeWidth={1.5} />
            </span>
          </Link>
        </Reveal>

        <div className="mt-20 grid gap-10 border-t border-line pt-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-lg font-medium">
              {site.identity.shortName} {site.identity.lastName}
            </p>
            <p className="mt-2 max-w-xs text-sm text-muted">{site.identity.role}</p>
            <p className="mt-1 text-sm text-muted">{site.identity.location}</p>
          </div>
          <nav aria-label="Plan du site" className="md:col-span-4">
            <ul className="grid grid-cols-2 gap-y-2 text-sm">
              <li>
                <Link className="link-u" to="/">
                  Accueil
                </Link>
              </li>
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link className="link-u" to={item.to}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-3 md:justify-self-end">
            <SocialLinks />
          </div>
        </div>

        <p className="mt-12 text-xs text-muted">
          © {year} {site.identity.shortName} {site.identity.lastName}. Tous droits réservés.
        </p>
      </div>
    </footer>
  )
}
