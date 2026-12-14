import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { Github, Menu, X } from 'lucide-react'
import { useContent } from '../../content/ContentProvider'
import { cx, isSet, whatsappHref } from '../../lib/utils'
import WhatsAppIcon from '../ui/WhatsAppIcon'
import ThemeToggle from '../ui/ThemeToggle'
import MobileMenu from './MobileMenu'
import { NAV_ITEMS, prefetchRoute } from './nav'

export default function Header() {
  const { site } = useContent()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  return (
    <>
      <header
        className={cx(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300',
          scrolled || open
            ? 'border-b border-line bg-bg/80 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent',
        )}
      >
        <div className="container-x flex h-16 items-center justify-between md:h-20">
          <Link to="/" className="group flex items-center gap-3" aria-label={`${site.identity.shortName}, accueil`}>
            <span className="grid size-9 place-items-center rounded-lg bg-accent font-display text-[0.8rem] font-bold tracking-tight text-on-accent shadow-[0_6px_20px_-6px_rgba(115,102,255,0.8)] transition-transform duration-300 group-hover:-rotate-6">
              {site.identity.initials}
            </span>
            <span className="hidden font-display text-[0.95rem] font-medium tracking-tight whitespace-nowrap sm:block">
              {site.identity.shortName}
              <span className="text-muted lg:hidden xl:inline"> {site.identity.lastName}</span>
            </span>
          </Link>

          <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.slice(0, 4).map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onMouseEnter={() => prefetchRoute(item.to)}
                onFocus={() => prefetchRoute(item.to)}
                className={({ isActive }) =>
                  cx(
                    'relative rounded-full px-3 py-2 text-[0.9rem] whitespace-nowrap transition-colors xl:px-4',
                    isActive ? 'text-ink' : 'text-muted hover:text-ink',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-dot"
                        className="absolute inset-x-4 -bottom-[1.05rem] h-0.5 rounded-full bg-accent md:-bottom-[1.55rem]"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {isSet(site.contact.whatsapp) && (
              <a
                href={whatsappHref(site.contact.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Écrire sur WhatsApp"
                title="WhatsApp"
                className="grid size-10 place-items-center rounded-full border border-line-strong transition-colors hover:border-accent hover:bg-accent hover:text-on-accent"
              >
                <WhatsAppIcon size={17} />
              </a>
            )}
            {isSet(site.contact.github) && (
              <a
                href={site.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className="hidden size-10 place-items-center rounded-full border border-line-strong transition-colors hover:border-ink sm:grid"
              >
                <Github size={17} strokeWidth={1.75} />
              </a>
            )}
            <ThemeToggle />
            <Link
              to="/contact"
              onMouseEnter={() => prefetchRoute('/contact')}
              className="btn btn-primary hidden min-h-10 px-5 text-sm lg:inline-flex"
            >
              Me contacter
            </Link>
            <button
              type="button"
              className="grid size-10 place-items-center rounded-full border border-line-strong lg:hidden"
              aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={open}
              aria-controls="menu-mobile"
              onClick={() => setOpen((o) => !o)}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={open ? 'x' : 'menu'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {open ? <X size={18} /> : <Menu size={18} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  )
}
