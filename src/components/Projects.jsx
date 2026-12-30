import { motion, useReducedMotion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { projects } from '../data/portfolio.js'
import ProjectCard from './ProjectCard.jsx'
import ProjectModal from './ProjectModal.jsx'
import Section from './Section.jsx'

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [active, setActive] = useState(null)
  const reduced = useReducedMotion()
  const categories = useMemo(() => ['All', ...new Set(projects.map((p) => p.category))], [])
  const visible = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <Section id="projects" eyebrow="Projects" title="Selected work">
      <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
        {categories.map((category) => {
          const isActive = filter === category
          return (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              aria-pressed={isActive}
              className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'border-accent bg-accent text-bg'
                  : 'border-line text-muted hover:border-accent hover:text-accent'
              }`}
            >
              {category}
            </button>
          )
        })}
      </div>

      <motion.div layout={!reduced} className="grid gap-6 lg:grid-cols-2">
        {visible.map((project) => (
          <ProjectCard key={project.name} project={project} onOpen={setActive} />
        ))}
      </motion.div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </Section>
  )
}
