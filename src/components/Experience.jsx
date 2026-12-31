import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { experience } from '../data/portfolio.js'
import { fadeUp } from '../lib/motion.js'
import BulletList from './BulletList.jsx'
import Section from './Section.jsx'

function RoleItem({ role, isLast }) {
  const [open, setOpen] = useState(true)
  const reduced = useReducedMotion()
  const canCollapse = role.points.length > 1

  return (
    <li className={`relative border-l border-accent/35 pl-7 sm:pl-10 ${isLast ? '' : 'pb-8'}`}>
      <span
        aria-hidden="true"
        className={`absolute -left-[7px] top-5 size-[13px] rounded-full border-2 border-accent ${
          role.current ? 'bg-accent shadow-[0_0_12px_var(--glow-cyan)]' : 'bg-bg'
        }`}
      />
      <motion.div
        whileHover={reduced ? undefined : { y: -2 }}
        className="glow-hover rounded-xl border border-line bg-card p-5"
      >
        <button
          type="button"
          onClick={() => canCollapse && setOpen((o) => !o)}
          aria-expanded={open}
          className={`flex w-full flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-left ${
            canCollapse ? '' : 'cursor-default'
          }`}
        >
          <h4 className="text-xl font-semibold leading-tight">{role.role}</h4>
          <span className="flex items-center gap-2 text-muted">
            {role.period}
            {canCollapse && (
              <motion.span
                animate={{ rotate: open ? 180 : 0 }}
                transition={{ duration: reduced ? 0.01 : 0.2 }}
              >
                <ChevronDown className="size-4" aria-hidden="true" />
              </motion.span>
            )}
          </span>
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: reduced ? 0.01 : 0.25, ease: [0.2, 0.7, 0.2, 1] }}
              className="overflow-hidden"
            >
              <BulletList items={role.points} className="mt-4 max-w-2xl" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </li>
  )
}

export default function Experience() {
  const reduced = useReducedMotion()

  return (
    <Section id="experience" eyebrow="Experience" title="Where I've worked" tone="surface">
      <div className="space-y-12">
        {experience.map(({ company, url, location, roles }) => (
          <motion.div key={company} {...fadeUp(reduced)}>
            <div className="mb-5 flex items-baseline gap-3">
              <h3 className="text-2xl font-semibold">
                {url ? (
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-pointer transition-colors hover:text-accent hover:underline"
                  >
                    {company}
                  </a>
                ) : (
                  company
                )}
              </h3>
              <span className="text-muted">{location}</span>
            </div>
            <ol>
              {roles.map((role, i) => (
                <RoleItem key={role.role} role={role} isLast={i === roles.length - 1} />
              ))}
            </ol>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
