// Types du contenu chargé depuis public/content/*.json.
// Ces fichiers peuvent être remplacés plus tard par un CMS ou une API
// renvoyant les mêmes structures (voir src/content/loader.ts).

export type AvailabilityStatus = 'available' | 'limited' | 'unavailable' | ''

export interface SiteConfig {
  siteUrl: string
  identity: {
    firstName: string
    lastName: string
    shortName: string
    initials: string
    role: string
    location: string
    photo: string
    photoAlt: string
  }
  availability: { status: AvailabilityStatus; label: string }
  hero: {
    eyebrow: string
    title: string
    highlight: string
    intro: string
    domains: string[]
    /** « Bonjour, je suis » : suivi du prénom en couleur d'accent. */
    greeting?: string
    /** Bloc « À propos » de l'accueil. */
    about?: { title: string; text: string }
  }
  /** Références affichées sous l'accroche (certifications, diplôme). */
  credentials?: { items: Credential[] }
  contact: {
    email: string
    phone: string
    linkedin: string
    github: string
    whatsapp: string
    formEndpoint: string
  }
  cv: { file: string }
  seo: { title: string; description: string }
}

export interface MediaItem {
  src: string
  alt: string
  caption?: string
  /** "video" pour un fichier .mp4 (détecté automatiquement par l'extension). */
  type?: 'image' | 'video'
  /** Image affichée avant la lecture d'une vidéo. */
  poster?: string
  /** Vidéo au format vertical (9:16) : affichée plus étroite. */
  vertical?: boolean
  /** Image affichée sur toute la largeur (planche panoramique). */
  wide?: boolean
}

export interface CardItem {
  title: string
  text: string
  /** Pour une section "palette" : couleur de la pastille et code affiché. */
  color?: string
  code?: string
}

export type SectionKind = 'text' | 'quote' | 'list' | 'cards' | 'steps' | 'media' | 'palette'

export interface ProjectSection {
  id: string
  title: string
  kind: SectionKind
  body?: string
  items?: (string | CardItem)[]
  media?: MediaItem[]
}

export interface GalleryItem {
  src: string
  alt: string
  title: string
  category: string
  year?: string
  description?: string
}

export type CoverStyle = 'docs' | 'bloom' | 'loop' | 'grid' | 'plain'

export interface Project {
  slug: string
  number: string
  title: string
  categories: string[]
  categoryLabel: string
  nature: string
  status: string
  year: string
  tagline: string
  summary: string
  cover: string
  /** Point de cadrage de la couverture (CSS object-position), ex. "50% 20%" pour garder un visage. */
  coverPosition?: string
  coverStyle: CoverStyle
  tags: string[]
  featured: boolean
  links: { label: string; url: string }[]
  sections: ProjectSection[]
  galleryIntro?: string
  galleryCategories?: { id: string; label: string }[]
  gallery?: GalleryItem[]
}

export interface ProjectsContent {
  categories: { id: string; label: string }[]
  projects: Project[]
}

export interface TimelineItem {
  id: string
  period: string
  status: 'done' | 'ongoing' | ''
  kind: string
  title: string
  place: string
  text: string
}

export interface Certification {
  title: string
  issuer: string
  date?: string
  url?: string
  domains?: string[]
}

export interface JourneyContent {
  timeline: TimelineItem[]
  certifications: Certification[]
}

export type ExpertiseIcon = 'design' | 'marketing' | 'ia' | 'tech'

export interface Credential {
  icon: ExpertiseIcon
  title: string
  status: string
}

export interface SkillGroup {
  id: string
  icon?: ExpertiseIcon
  number: string
  title: string
  /** Ex. « Certifiée » ou « Licence, fin de cycle ». */
  credential?: string
  lead: string
  items: string[]
  /** Projets (slugs) qui illustrent ce domaine. */
  projects?: string[]
}

export interface SkillsContent {
  groups: SkillGroup[]
  toolGroups: { title: string; tools: { name: string; usage: string }[] }[]
  languages?: string[]
  /** Outils affichés en tuiles colorées sur l'accueil. */
  stack?: { items: StackItem[] }
}

export interface StackItem {
  name: string
  short: string
  bg: string
  fg: string
  usage: string
}

export interface AboutContent {
  lead: string
  /** Phrase de vision affichée dans la section « Profil » de l'accueil. */
  statement?: string
  chapters: { id: string; title: string; body: string }[]
  process: CardItem[]
  traits: CardItem[]
}

export interface Content {
  site: SiteConfig
  projects: ProjectsContent
  journey: JourneyContent
  skills: SkillsContent
  about: AboutContent
}
