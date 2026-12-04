import { useEffect } from 'react'
import { NavLink } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { useContent } from '../../content/ContentProvider'
import { cx } from '../../lib/utils'
import { NAV_ITEMS } from './nav'
import SocialLinks from '../ui/SocialLinks'

export default function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { site } = useContent()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="menu-mobile"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-40 flex flex-col bg-bg pt-16 lg:hidden"
          initial={{ clipPath: 'inset(0 0 100% 0)' }}
          animate={{ clipPath: 'inset(0 0 0% 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <nav aria-label="Navigation mobile" className="container-x flex flex-1 flex-col justify-center">
            <ul className="divide-y divide-line border-y border-line">
              <li>
                <MobileLink to="/" index="00" label="Accueil" delay={0.1} />
              </li>
              {NAV_ITEMS.map((item, i) => (
                <li key={item.to}>
                  <MobileLink to={item.to} index={item.index} label={item.label} delay={0.15 + i * 0.05} />
                </li>
              ))}
            </ul>
          </nav>
          <motion.div
            className="container-x flex flex-col gap-4 pb-[max(2rem,env(safe-area-inset-bottom))] pt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: 0.45 } }}
          >
            <p className="text-sm text-muted">{site.identity.location}</p>
            <SocialLinks />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function MobileLink({ to, index, label, delay }: { to: string; index: string; label: string; delay: number }) {
  return (
    <motion.div
      initial={{ y: 24, opacity: 0 }}
      animate={{ y: 0, opacity: 1, transition: { delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] } }}
    >
      <NavLink
        to={to}
        end
        className={({ isActive }) =>
          cx('group flex items-center gap-4 py-4 font-display text-3xl tracking-tight', isActive && 'text-accent')
        }
      >
        <span className="w-8 font-sans text-xs text-muted">{index}</span>
        <span className="flex-1">{label}</span>
        <ArrowUpRight className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" size={22} />
      </NavLink>
    </motion.div>
  )
}
