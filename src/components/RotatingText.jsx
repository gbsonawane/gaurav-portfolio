import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'

// Cross-fades through a list of role titles. Under reduced motion it still
// cycles (so the information reaches everyone) but swaps instantly instead
// of sliding, and pauses longer between changes.
export default function RotatingText({ words, interval = 2200 }) {
  const [index, setIndex] = useState(0)
  const reduced = useReducedMotion()

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval)
    return () => clearInterval(id)
  }, [words.length, interval])

  return (
    <span className="relative inline-grid" aria-live="polite">
      <span className="invisible" aria-hidden="true">
        {words.reduce((longest, w) => (w.length > longest.length ? w : longest), '')}
      </span>
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          initial={{ opacity: 0, y: reduced ? 0 : 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduced ? 0 : -10 }}
          transition={{ duration: reduced ? 0.01 : 0.35, ease: [0.2, 0.7, 0.2, 1] }}
          className="absolute inset-0 text-gradient"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
