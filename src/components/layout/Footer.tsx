import { Link } from 'react-router'
import { ArrowUpRight, Heart, Mail, Phone, Quote } from 'lucide-react'
import { useContent } from '../../content/ContentProvider'
import { asset, isSet, telHref } from '../../lib/utils'
import SocialLinks from '../ui/SocialLinks'
import Reveal from '../ui/Reveal'
import { NAV_ITEMS } from './nav'

export default function Footer() {
  const { site } = useContent()
  const { identity, contact } = site
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line bg-bg-2">
      <div className="container-x grid gap-10 py-16 md:py-20 lg:grid-cols-12 lg:items-center">
        {/* Appel au contact */}
        <Reveal className="lg:col-span-4">
          <span className="eyebrow-plain">Travaillons ensemble</span>
          <h2 className="mt-3 font-display text-[clamp(1.7rem,3vw,2.2rem)] font-semibold tracking-[-0.03em]">Un projet en tête ?</h2>
          <p className="mt-3 max-w-sm leading-relaxed text-muted">
            Stage, collaboration ou opportunité : parlons-en et créons ensemble quelque chose d’utile.
          </p>
          <Link to="/contact" className="btn btn-primary mt-7 min-h-11 text-sm">
            Me contacter
            <ArrowUpRight size={16} className="arrow" />
          </Link>
        </Reveal>

        {/* Citation */}
        <Reveal delay={0.05} className="lg:col-span-4">
          <figure className="rounded-xl border border-line bg-surface p-6 md:p-7">
            <Quote size={28} className="text-accent" aria-hidden="true" />
            <blockquote className="mt-3 leading-relaxed text-ink/90">
              Je relie l’image, le message et l’outil qui les fait exister, pour concevoir des solutions digitales utiles et
              adaptées aux réalités africaines.
            </blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
              {isSet(identity.photo) ? (
                <img
                  src={asset(identity.photo)}
                  alt=""
                  loading="lazy"
                  className="size-10 rounded-full object-cover object-top ring-2 ring-accent/40"
                />
              ) : (
                <span className="grid size-10 place-items-center rounded-full bg-accent-soft text-sm font-semibold text-accent-ink">
                  {identity.initials}
                </span>
              )}
              <span>
                <span className="block text-sm font-semibold">
                  {identity.shortName} {identity.lastName}
                </span>
                <span className="block text-xs text-muted">Design · Marketing digital · IA</span>
              </span>
            </figcaption>
          </figure>
        </Reveal>

        {/* Réseaux et coordonnées */}
        <Reveal delay={0.1} className="lg:col-span-4 lg:pl-6">
          <p className="eyebrow-plain">Suivez-moi</p>
          <div className="mt-4">
            <SocialLinks />
          </div>
          <ul className="mt-6 space-y-3 text-sm">
            {isSet(contact.email) && (
              <li>
                <a href={`mailto:${contact.email}`} className="flex items-center gap-3 text-muted [overflow-wrap:anywhere] hover:text-ink">
                  <Mail size={16} className="shrink-0 text-accent" />
                  {contact.email}
                </a>
              </li>
            )}
            {isSet(contact.phone) && (
              <li>
                <a href={telHref(contact.phone)} className="flex items-center gap-3 text-muted hover:text-ink">
                  <Phone size={16} className="shrink-0 text-accent" />
                  {contact.phone}
                </a>
              </li>
            )}
          </ul>
        </Reveal>
      </div>

      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-4 py-6 text-xs text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {identity.shortName} {identity.lastName}. Tous droits réservés.
          </p>
          <nav aria-label="Plan du site">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="hover:text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="inline-flex items-center gap-1.5">
            Fait avec <Heart size={13} className="fill-rose-500 text-rose-500" aria-label="amour" /> à Brazzaville
          </p>
        </div>
      </div>
    </footer>
  )
}
