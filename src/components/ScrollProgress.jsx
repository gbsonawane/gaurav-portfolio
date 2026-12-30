import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'

// Thin bar fixed under the navbar, tracking how far down the page you are.
export default function ScrollProgress() {
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: reduced ? 1000 : 120,
    damping: reduced ? 100 : 20,
    restDelta: 0.001,
  })

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed left-0 right-0 top-16 z-40 h-[2px] origin-left bg-gradient-to-r from-accent to-accent-2"
    />
  )
}
