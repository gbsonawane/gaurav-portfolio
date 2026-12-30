import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'

function GlowConnector({ reduced, delay }) {
  return (
    <span aria-hidden="true" className="relative mx-auto my-1 block h-8 w-px">
      <span className="absolute inset-0 bg-gradient-to-b from-accent via-accent-2 to-accent opacity-80" />
      {!reduced && (
        <motion.span
          className="absolute left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_10px_var(--accent)]"
          animate={{ top: ['0%', '100%', '0%'] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay }}
        />
      )}
    </span>
  )
}

export default function ArchitectureFlow({ stages }) {
  const [activeTip, setActiveTip] = useState(null)
  const reduced = useReducedMotion()

  return (
    <div className="mt-10">
      <h4 className="mb-5 font-semibold text-accent">Architecture</h4>
      <ol className="mx-auto flex max-w-xl flex-col">
        {stages.map(({ label, note }, i) => {
          const isLast = i === stages.length - 1
          const open = activeTip === i

          return (
            <li key={label} className="flex flex-col">
              <div className="relative">
                <button
                  type="button"
                  onMouseEnter={() => note && setActiveTip(i)}
                  onMouseLeave={() => setActiveTip((cur) => (cur === i ? null : cur))}
                  onFocus={() => note && setActiveTip(i)}
                  onBlur={() => setActiveTip((cur) => (cur === i ? null : cur))}
                  aria-expanded={note ? open : undefined}
                  className={`w-full rounded-md border px-4 py-3 text-left text-sm font-medium leading-snug transition-colors sm:text-base ${
                    isLast
                      ? 'border-accent bg-accent/10 text-accent'
                      : 'border-line bg-bg/50 hover:border-accent hover:text-accent'
                  }`}
                >
                  <span className="mr-3 font-mono text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>
                  {label}
                </button>
                <AnimatePresence>
                  {open && note && (
                    <motion.div
                      role="tooltip"
                      initial={{ opacity: 0, y: reduced ? 0 : 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: reduced ? 0 : 6 }}
                      transition={{ duration: reduced ? 0.01 : 0.18 }}
                      className="relative z-10 mt-2 rounded-md border border-line bg-surface p-3 text-left text-xs text-muted"
                    >
                      {note}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              {!isLast && <GlowConnector reduced={reduced} delay={i * 0.16} />}
            </li>
          )
        })}
      </ol>
    </div>
  )
}
