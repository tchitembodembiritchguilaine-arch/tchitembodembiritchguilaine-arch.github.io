import type { ComponentType } from 'react'
import { Github, Linkedin, Mail } from 'lucide-react'
import { useContent } from '../../content/ContentProvider'
import { isSet, SHOW_PLACEHOLDERS, whatsappHref } from '../../lib/utils'
import Todo from './Todo'
import WhatsAppIcon from './WhatsAppIcon'

type IconType = ComponentType<{ size?: number; strokeWidth?: number }>

/** Liens sociaux : seuls les liens renseignés dans site.json sont affichés. */
export default function SocialLinks() {
  const { contact } = useContent().site
  const links = [
    isSet(contact.whatsapp) && { href: whatsappHref(contact.whatsapp), label: 'WhatsApp', Icon: WhatsAppIcon, external: true },
    isSet(contact.linkedin) && { href: contact.linkedin, label: 'LinkedIn', Icon: Linkedin, external: true },
    isSet(contact.github) && { href: contact.github, label: 'GitHub', Icon: Github, external: true },
    isSet(contact.email) && { href: `mailto:${contact.email}`, label: 'E-mail', Icon: Mail, external: false },
  ].filter(Boolean) as { href: string; label: string; Icon: IconType; external: boolean }[]

  const missing = ['whatsapp', 'linkedin', 'github', 'email'].filter((k) => !isSet(contact[k as keyof typeof contact]))

  if (links.length === 0) {
    return SHOW_PLACEHOLDERS ? <Todo>{missing.join(', ')} → site.json</Todo> : null
  }

  return (
    <div className="flex flex-col gap-3">
      <ul className="flex gap-2">
        {links.map(({ href, label, Icon, external }) => (
          <li key={label}>
            <a
              href={href}
              aria-label={label}
              title={label}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="grid size-11 place-items-center rounded-full border border-line-strong transition-colors hover:border-accent hover:bg-accent hover:text-on-accent"
            >
              <Icon size={17} strokeWidth={1.75} />
            </a>
          </li>
        ))}
      </ul>
      {SHOW_PLACEHOLDERS && missing.length > 0 && <Todo>{missing.join(', ')} → site.json</Todo>}
    </div>
  )
}
