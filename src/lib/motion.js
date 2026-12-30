// Shared Framer Motion variants. Every helper takes a `reduced` flag so
// callers can pass the result of `useReducedMotion()` and get an
// accessible, near-instant transition instead of a disabled animation -
// content should still appear, just without movement.

export const fadeUp = (reduced, delay = 0) => ({
  initial: { opacity: 0, y: reduced ? 0 : 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: reduced ? 0.01 : 0.5, delay: reduced ? 0 : delay, ease: [0.2, 0.7, 0.2, 1] },
})

export const stagger = (reduced, delayChildren = 0) => ({
  initial: 'hidden',
  whileInView: 'show',
  viewport: { once: true, margin: '-80px' },
  variants: {
    hidden: {},
    show: {
      transition: { staggerChildren: reduced ? 0 : 0.06, delayChildren: reduced ? 0 : delayChildren },
    },
  },
})

export const staggerItem = (reduced) => ({
  hidden: { opacity: 0, y: reduced ? 0 : 14 },
  show: { opacity: 1, y: 0, transition: { duration: reduced ? 0.01 : 0.4, ease: [0.2, 0.7, 0.2, 1] } },
})
