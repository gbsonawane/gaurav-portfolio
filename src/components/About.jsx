import { motion, useReducedMotion } from 'framer-motion'
import { aboutHighlights, profile } from '../data/portfolio.js'
import { fadeUp, stagger, staggerItem } from '../lib/motion.js'
import Section from './Section.jsx'

export default function About() {
  const reduced = useReducedMotion()

  return (
    <Section id="about" eyebrow="About" title="Data engineering with an AI focus">
      <motion.p
        {...fadeUp(reduced, 0.05)}
        className="max-w-3xl text-xl leading-relaxed sm:text-2xl sm:leading-relaxed"
      >
        {profile.about}
      </motion.p>
      <motion.ul {...stagger(reduced, 0.1)} className="mt-8 flex flex-wrap gap-2.5">
        {aboutHighlights.map((item, i) => (
          <motion.li
            key={item}
            variants={staggerItem(reduced)}
            whileHover={reduced ? undefined : { y: -2 }}
            className={`rounded-full border bg-card px-4 py-1.5 text-sm font-medium text-ink transition-colors ${
              i % 2 === 0
                ? 'border-accent/30 hover:border-accent hover:text-accent'
                : 'border-accent-2/30 hover:border-accent-2 hover:text-accent-2'
            }`}
          >
            {item}
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  )
}
