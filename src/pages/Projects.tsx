import { useMemo } from 'react'
import { useSearchParams } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { useContent } from '../content/ContentProvider'
import { usePageMeta } from '../hooks/usePageMeta'
import Page, { PageHeader } from '../components/ui/Page'
import ProjectCard from '../components/projects/ProjectCard'
import FilterBar from '../components/ui/FilterBar'

export default function Projects() {
  const { projects } = useContent()
  usePageMeta('Projets', "Projets d'innovation numérique, de marketing digital, de communication et de design graphique.")

  // Le filtre est conservé dans l'URL (?categorie=design) : partageable et compatible avec le bouton retour.
  const [params, setParams] = useSearchParams()
  const active = params.get('categorie') ?? 'all'

  const filters = useMemo(
    () => [
      { id: 'all', label: 'Tous', count: projects.projects.length },
      ...projects.categories.map((c) => ({
        ...c,
        count: projects.projects.filter((p) => p.categories.includes(c.id)).length,
      })),
    ],
    [projects],
  )

  const list = active === 'all' ? projects.projects : projects.projects.filter((p) => p.categories.includes(active))

  return (
    <Page>
      <PageHeader
        index="03"
        eyebrow="Projets"
        title={
          <>
            Des idées <span className="serif-accent">mises en forme</span>.
          </>
        }
        intro="Design, marketing digital, intelligence artificielle et solutions numériques. Chaque fiche précise la nature du projet : personnel, de formation ou concept."
      >
        <div className="mt-14">
          <FilterBar
            label="Filtrer les projets par catégorie"
            filters={filters}
            active={active}
            onChange={(id) => setParams(id === 'all' ? {} : { categorie: id }, { replace: true, preventScrollReset: true })}
          />
        </div>
      </PageHeader>

      <section className="container-x pb-28 md:pb-36" aria-live="polite">
        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: i * 0.05 }}
              >
                <ProjectCard project={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>
    </Page>
  )
}
