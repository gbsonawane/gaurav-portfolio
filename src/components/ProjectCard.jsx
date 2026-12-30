import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { useRef, useState } from 'react'
import DashboardMock from './DashboardMock.jsx'

export default function ProjectCard({ project, onOpen }) {
  const { name, context, category, problem, built, tags, stats, mockup, featured } = project
  const reduced = useReducedMotion()
  const cardRef = useRef(null)
  const [expanded, setExpanded] = useState(false)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })
  const previewCount = featured ? 3 : 2
  const canExpand = built.length > previewCount
  const visibleBuilt = expanded ? built : built.slice(0, previewCount)

  const onMove = (event) => {
    if (reduced || window.matchMedia('(pointer: coarse)').matches) return
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height
    setTilt({ rx: (0.5 - y) * 6, ry: (x - 0.5) * 6 })
  }

  return (
    <motion.article
      layout={!reduced}
      initial={{ opacity: 0, y: reduced ? 0 : 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: reduced ? 0.01 : 0.5 }}
      className={featured ? 'lg:col-span-2' : undefined}
    >
      <div
        ref={cardRef}
        onMouseMove={onMove}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        style={{
          transform: reduced ? undefined : `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transformStyle: 'preserve-3d',
        }}
        className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-card p-6 transition-[border-color,box-shadow,transform] hover:border-accent/45 hover:shadow-[0_18px_40px_-28px_var(--glow-cyan)] sm:p-7"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-accent-2 opacity-70"
        />
        {featured && (
          <span
            aria-hidden="true"
            className="border-sheen pointer-events-none absolute inset-0 rounded-xl opacity-40"
            style={{
              background:
                'linear-gradient(120deg, transparent 20%, color-mix(in srgb, var(--accent) 35%, transparent), color-mix(in srgb, var(--accent-2) 30%, transparent), transparent 80%)',
              mask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
              maskComposite: 'exclude',
              padding: '1px',
            }}
          />
        )}

        <div className="flex items-start justify-between gap-3">
          <div>
            {featured && (
              <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">Featured project</p>
            )}
            <h3 className={`font-semibold leading-tight ${featured ? 'text-3xl' : 'text-2xl'}`}>{name}</h3>
            <p className="mt-1.5 text-sm text-muted">{context}</p>
          </div>
          <span className="shrink-0 rounded-full border border-line px-2.5 py-1 text-xs font-medium text-accent">
            {category}
          </span>
        </div>

        <p className="mt-5 text-muted">{problem}</p>

        {stats && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {stats.map((stat) => (
              <li key={stat} className="rounded-md bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent">
                {stat}
              </li>
            ))}
          </ul>
        )}

        {mockup && (
          <div className="mt-5">
            <DashboardMock />
          </div>
        )}

        <ul className="mt-5 space-y-1.5 text-sm text-muted">
          {visibleBuilt.map((item) => (
            <li key={item} className="flex gap-2">
              <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>

        {canExpand && (
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
            className="mt-3 inline-flex items-center gap-1 self-start text-sm text-muted transition-colors hover:text-accent"
          >
            {expanded ? 'Show less' : 'Show more'}
            <ChevronDown className={`size-4 transition-transform ${expanded ? 'rotate-180' : ''}`} aria-hidden="true" />
          </button>
        )}

        <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
          {tags.map((tag, i) => (
            <li
              key={tag}
              className={`rounded border px-2.5 py-1 text-xs ${
                i % 2 === 0 ? 'border-accent/25 text-accent' : 'border-accent-2/30 text-accent-2'
              }`}
            >
              {tag}
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => onOpen(project)}
          className="mt-6 inline-flex items-center gap-1.5 self-start text-sm font-medium text-accent transition-colors hover:brightness-110"
        >
          View full case study
          <ArrowUpRight
            className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </motion.article>
  )
}
