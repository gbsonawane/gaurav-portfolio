import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import ArchitectureFlow from './ArchitectureFlow.jsx'
import BulletList from './BulletList.jsx'
import DashboardMock from './DashboardMock.jsx'

export default function ProjectModal({ project, onClose }) {
  const closeButton = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!project) return
    const previouslyFocused = document.activeElement
    closeButton.current?.focus()
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
      previouslyFocused?.focus?.()
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0.01 : 0.2 }}
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/60 p-4 py-10 backdrop-blur-sm sm:p-6"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, y: reduced ? 0 : 16, scale: reduced ? 1 : 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: reduced ? 0 : 16, scale: reduced ? 1 : 0.98 }}
            transition={{ duration: reduced ? 0.01 : 0.25, ease: [0.2, 0.7, 0.2, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-3xl rounded-xl border border-line bg-card p-6 sm:p-9"
          >
            <button
              ref={closeButton}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 grid size-9 place-items-center rounded-full text-muted transition-colors hover:bg-bg hover:text-ink"
            >
              <X className="size-5" aria-hidden="true" />
            </button>

            <span className="rounded-full border border-line px-2.5 py-1 text-xs font-medium text-accent">
              {project.category}
            </span>
            <h3 id="project-modal-title" className="mt-3 text-3xl font-semibold leading-tight">
              {project.name}
            </h3>
            <p className="mt-1 text-muted">{project.context}</p>

            <div className="mt-7">
              <h4 className="mb-2 font-semibold text-accent">Problem</h4>
              <p>{project.problem}</p>
            </div>

            <div className="mt-6">
              <h4 className="mb-2 font-semibold text-accent">What I built</h4>
              <BulletList items={project.built} />
            </div>

            {project.mockup && (
              <div className="mt-7">
                <h4 className="mb-3 font-semibold text-accent">Preview</h4>
                <DashboardMock />
              </div>
            )}

            {project.flow && <ArchitectureFlow stages={project.flow} />}

            {project.support && (
              <div className="mt-7">
                <h4 className="mb-2 font-semibold text-accent">Supporting infrastructure</h4>
                <ul className="flex flex-wrap gap-2">
                  {project.support.map((item) => (
                    <li key={item} className="rounded-md border border-line px-2.5 py-1 text-sm text-muted">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <ul aria-label="Technologies" className="mt-7 flex flex-wrap gap-2 border-t border-line pt-6">
              {project.tags.map((tag, i) => (
                <li
                  key={tag}
                  className={`rounded border px-2.5 py-1 text-sm ${
                    i % 2 === 0 ? 'border-accent/25 text-accent' : 'border-accent-2/30 text-accent-2'
                  }`}
                >
                  {tag}
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
