import { motion, useReducedMotion } from 'framer-motion'
import { fadeUp } from '../lib/motion.js'

export default function Section({ id, title, eyebrow, children, tone }) {
  const reduced = useReducedMotion()
  const band = tone === 'surface' || tone === 'contact'

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={tone === 'contact' ? 'contact-wash' : band ? 'bg-surface/70' : undefined}
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <motion.div {...fadeUp(reduced)} className="mb-8 sm:mb-12">
          {eyebrow && (
            <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
          )}
          <h2 id={`${id}-title`} className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {title}
          </h2>
        </motion.div>
        {children}
      </div>
    </section>
  )
}
