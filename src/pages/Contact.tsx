import { useState, type ComponentType, type FormEvent, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { AlertCircle, ArrowUpRight, CheckCircle2, Github, Info, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react'
import { useContent } from '../content/ContentProvider'
import { usePageMeta } from '../hooks/usePageMeta'
import Page, { PageHeader } from '../components/ui/Page'
import Reveal from '../components/ui/Reveal'
import Todo from '../components/ui/Todo'
import WhatsAppIcon from '../components/ui/WhatsAppIcon'
import { cx, isSet, SHOW_PLACEHOLDERS, telHref, whatsappHref } from '../lib/utils'

type Fields = { name: string; email: string; subject: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>
type Status = 'idle' | 'sending' | 'sent' | 'error' | 'unconfigured'

const EMPTY: Fields = { name: '', email: '', subject: '', message: '' }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(f: Fields): Errors {
  const e: Errors = {}
  if (f.name.trim().length < 2) e.name = 'Indiquez votre nom (2 caractères minimum).'
  if (!EMAIL_RE.test(f.email.trim())) e.email = 'Indiquez une adresse e-mail valide.'
  if (f.subject.trim().length < 3) e.subject = "Précisez l'objet de votre message."
  if (f.message.trim().length < 10) e.message = 'Votre message doit contenir au moins 10 caractères.'
  else if (f.message.length > 3000) e.message = 'Votre message ne doit pas dépasser 3 000 caractères.'
  return e
}

export default function Contact() {
  const { site } = useContent()
  const { contact, identity } = site
  usePageMeta('Contact', `Contacter ${identity.shortName} ${identity.lastName} — ${identity.location}.`)

  const [fields, setFields] = useState<Fields>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [honeypot, setHoneypot] = useState('')

  const update = (k: keyof Fields, v: string) => {
    const next = { ...fields, [k]: v }
    setFields(next)
    if (touched[k]) setErrors(validate(next))
    if (status !== 'sending') setStatus('idle')
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const errs = validate(fields)
    setErrors(errs)
    setTouched({ name: true, email: true, subject: true, message: true })
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0]
      document.getElementById(`f-${first}`)?.focus()
      return
    }
    if (honeypot) return // robot détecté : on ignore silencieusement

    // Aucun service d'envoi configuré : on le dit, on ne simule pas d'envoi.
    if (!isSet(contact.formEndpoint)) {
      setStatus('unconfigured')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(contact.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        // _subject et _template sont compris par FormSubmit (et ignorés par les autres services).
        body: JSON.stringify({ ...fields, _subject: `[Portfolio] ${fields.subject}`, _template: 'table' }),
      })
      if (!res.ok) throw new Error(String(res.status))
      // FormSubmit répond 200 avec { success: "false" } quand l'envoi n'a pas abouti.
      const data: { success?: boolean | string } = await res.json().catch(() => ({}))
      if (data.success === false || data.success === 'false') throw new Error('refusé')
      setStatus('sent')
      setFields(EMPTY)
      setTouched({})
    } catch {
      setStatus('error')
    }
  }

  const mailto = isSet(contact.email)
    ? `mailto:${contact.email}?subject=${encodeURIComponent(fields.subject)}&body=${encodeURIComponent(
        `${fields.message}\n\n— ${fields.name} (${fields.email})`,
      )}`
    : null

  const whatsappLabel = isSet(contact.phone) ? contact.phone : contact.whatsapp
  const channels = [
    isSet(contact.whatsapp) && { icon: WhatsAppIcon, label: 'WhatsApp', value: whatsappLabel, href: whatsappHref(contact.whatsapp), external: true },
    isSet(contact.email) && { icon: Mail, label: 'E-mail', value: contact.email, href: `mailto:${contact.email}` },
    isSet(contact.phone) && { icon: Phone, label: 'Téléphone', value: contact.phone, href: telHref(contact.phone) },
    isSet(contact.linkedin) && { icon: Linkedin, label: 'LinkedIn', value: 'Voir mon profil', href: contact.linkedin, external: true },
    isSet(contact.github) && { icon: Github, label: 'GitHub', value: 'Voir mes dépôts', href: contact.github, external: true },
  ].filter(Boolean) as { icon: ComponentType<{ size?: number }>; label: string; value: string; href: string; external?: boolean }[]

  const missing = [
    !isSet(contact.email) && 'email',
    !isSet(contact.phone) && 'phone',
    !isSet(contact.whatsapp) && 'whatsapp',
    !isSet(contact.linkedin) && 'linkedin',
    !isSet(contact.github) && 'github',
  ].filter(Boolean)

  return (
    <Page>
      <PageHeader
        index="05"
        eyebrow="Contact"
        title={
          <>
            Échangeons sur votre <span className="serif-accent">projet</span>.
          </>
        }
        intro="Recruteur, entreprise, mentor ou partenaire : je serai heureuse de lire votre message et d'y répondre."
      >
        {/* Accès direct : WhatsApp en premier, c'est le canal le plus rapide. */}
        {(isSet(contact.whatsapp) || isSet(contact.email)) && (
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            {isSet(contact.whatsapp) && (
              <a href={whatsappHref(contact.whatsapp)} target="_blank" rel="noopener noreferrer" className="btn btn-accent">
                <WhatsAppIcon size={18} />
                Écrire sur WhatsApp
              </a>
            )}
            {isSet(contact.email) && (
              <a href={`mailto:${contact.email}`} className="btn btn-outline">
                <Mail size={17} />
                Envoyer un e-mail
              </a>
            )}
          </div>
        )}
      </PageHeader>

      <section className="container-x pb-28 md:pb-36">
        <div className="grid gap-16 md:grid-cols-12">
          {/* Coordonnées */}
          <Reveal className="min-w-0 md:col-span-5">
            <ul className="divide-y divide-line border-y border-line">
              <li className="flex items-center gap-4 py-5">
                <IconBubble>
                  <MapPin size={17} />
                </IconBubble>
                <div>
                  <p className="text-xs tracking-[0.12em] text-muted uppercase">Localisation</p>
                  <p className="mt-1 font-medium">{identity.location}</p>
                </div>
              </li>
              {channels.map(({ icon: Icon, label, value, href, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="group flex items-center gap-4 py-5"
                  >
                    <IconBubble hover>
                      <Icon size={17} />
                    </IconBubble>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs tracking-[0.12em] text-muted uppercase">{label}</p>
                      <p className="mt-1 truncate font-medium transition-colors group-hover:text-accent">{value}</p>
                    </div>
                    <ArrowUpRight size={18} className="text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </li>
              ))}
            </ul>
            {SHOW_PLACEHOLDERS && missing.length > 0 && (
              <p className="mt-5">
                <Todo>site.json → contact : {missing.join(', ')}</Todo>
              </p>
            )}
          </Reveal>

          {/* Formulaire */}
          <Reveal delay={0.1} className="min-w-0 md:col-span-7">
            <form noValidate onSubmit={onSubmit} className="card p-6 sm:p-8 md:p-10" aria-describedby="form-note">
              <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
                <Field id="name" label="Nom" error={touched.name ? errors.name : undefined}>
                  <input
                    id="f-name"
                    className="field"
                    autoComplete="name"
                    value={fields.name}
                    onChange={(e) => update('name', e.target.value)}
                    onBlur={() => (setTouched((t) => ({ ...t, name: true })), setErrors(validate(fields)))}
                    aria-invalid={!!(touched.name && errors.name)}
                    aria-describedby={errors.name ? 'e-name' : undefined}
                    placeholder="Votre nom"
                  />
                </Field>
                <Field id="email" label="Adresse e-mail" error={touched.email ? errors.email : undefined}>
                  <input
                    id="f-email"
                    type="email"
                    inputMode="email"
                    className="field"
                    autoComplete="email"
                    value={fields.email}
                    onChange={(e) => update('email', e.target.value)}
                    onBlur={() => (setTouched((t) => ({ ...t, email: true })), setErrors(validate(fields)))}
                    aria-invalid={!!(touched.email && errors.email)}
                    aria-describedby={errors.email ? 'e-email' : undefined}
                    placeholder="nom@exemple.com"
                  />
                </Field>
                <Field id="subject" label="Objet" error={touched.subject ? errors.subject : undefined} className="sm:col-span-2">
                  <input
                    id="f-subject"
                    className="field"
                    value={fields.subject}
                    onChange={(e) => update('subject', e.target.value)}
                    onBlur={() => (setTouched((t) => ({ ...t, subject: true })), setErrors(validate(fields)))}
                    aria-invalid={!!(touched.subject && errors.subject)}
                    aria-describedby={errors.subject ? 'e-subject' : undefined}
                    placeholder="Stage, collaboration, opportunité…"
                  />
                </Field>
                <Field id="message" label="Message" error={touched.message ? errors.message : undefined} className="sm:col-span-2">
                  <textarea
                    id="f-message"
                    rows={6}
                    className="field resize-y"
                    value={fields.message}
                    onChange={(e) => update('message', e.target.value)}
                    onBlur={() => (setTouched((t) => ({ ...t, message: true })), setErrors(validate(fields)))}
                    aria-invalid={!!(touched.message && errors.message)}
                    aria-describedby={errors.message ? 'e-message' : undefined}
                    placeholder="Présentez votre demande en quelques lignes."
                  />
                </Field>
                {/* Champ piège anti-robots, invisible pour les humains */}
                <div aria-hidden="true" className="absolute -left-[9999px]">
                  <label>
                    Site web
                    <input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
                  </label>
                </div>
              </div>

              <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <p id="form-note" className="text-sm text-muted">
                  Tous les champs sont obligatoires.
                </p>
                <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
                  {status === 'sending' ? (
                    <>
                      <span className="loader !size-4 !border-[1.5px]" aria-hidden="true" />
                      Envoi en cours…
                    </>
                  ) : (
                    <>
                      Envoyer
                      <Send size={16} className="arrow" />
                    </>
                  )}
                </button>
              </div>

              <div aria-live="polite" role="status">
                <AnimatePresence mode="wait">
                  {status === 'sent' && (
                    <Notice key="sent" tone="success" icon={<CheckCircle2 size={18} />}>
                      Merci, votre message a bien été envoyé. Je vous répondrai dans les meilleurs délais.
                    </Notice>
                  )}
                  {status === 'error' && (
                    <Notice key="error" tone="error" icon={<AlertCircle size={18} />}>
                      L'envoi a échoué. Vérifiez votre connexion et réessayez
                      {mailto && (
                        <>
                          , ou{' '}
                          <a href={mailto} className="font-medium underline underline-offset-4">
                            écrivez-moi directement par e-mail
                          </a>
                        </>
                      )}
                      .
                    </Notice>
                  )}
                  {status === 'unconfigured' && (
                    <Notice key="unconf" tone="info" icon={<Info size={18} />}>
                      <strong className="font-medium">Votre message n'a pas été envoyé :</strong> l'envoi en ligne n'est pas
                      encore activé sur ce site.
                      {mailto ? (
                        <>
                          {' '}
                          <a href={mailto} className="font-medium underline underline-offset-4">
                            Ouvrir ce message dans ma messagerie
                          </a>{' '}
                          pour l'envoyer par e-mail.
                        </>
                      ) : (
                        ' Merci d’utiliser l’un des moyens de contact indiqués sur cette page.'
                      )}
                      {SHOW_PLACEHOLDERS && (
                        <span className="mt-3 block">
                          <Todo>site.json → contact.formEndpoint (Formspree, Web3Forms…)</Todo>
                        </span>
                      )}
                    </Notice>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </Reveal>
        </div>
      </section>
    </Page>
  )
}

function Field({ id, label, error, className, children }: { id: string; label: string; error?: string; className?: string; children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={`f-${id}`} className="text-xs font-medium tracking-[0.12em] text-muted uppercase">
        {label}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            id={`e-${id}`}
            className="mt-2 flex items-center gap-1.5 text-sm text-[#c2410c] dark:text-[#fb923c]"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <AlertCircle size={14} />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

function Notice({ tone, icon, children }: { tone: 'success' | 'error' | 'info'; icon: ReactNode; children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className={cx(
        'mt-6 flex gap-3 rounded-2xl border p-4 text-sm leading-relaxed',
        tone === 'success' && 'border-accent/40 bg-accent-soft text-accent-ink',
        tone === 'error' && 'border-[#c2410c]/30 bg-[#c2410c]/5',
        tone === 'info' && 'border-line-strong bg-surface-2',
      )}
    >
      <span className="mt-0.5 shrink-0">{icon}</span>
      <div>{children}</div>
    </motion.div>
  )
}

function IconBubble({ children, hover }: { children: ReactNode; hover?: boolean }) {
  return (
    <span
      className={cx(
        'grid size-11 shrink-0 place-items-center rounded-full border border-line-strong transition-colors',
        hover && 'group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent',
      )}
    >
      {children}
    </span>
  )
}
