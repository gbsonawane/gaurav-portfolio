import { motion, useReducedMotion } from 'framer-motion'

// Decorative hero backdrop: drifting grid, two soft orbs, and a few
// accent points. Entirely aria-hidden; motion stops for reduced-motion users.

function createRandom(seed) {
  let state = seed
  return () => {
    state = (state * 16807) % 2147483647
    return state / 2147483647
  }
}

const random = createRandom(2503)

const accentDots = Array.from({ length: 14 }, () => ({
  x: 8 + random() * 84,
  y: 8 + random() * 70,
  size: 3 + random() * 3,
  duration: 4 + random() * 3,
  delay: random() * 3,
}))

export default function DataField({ cursor }) {
  const reduced = useReducedMotion()

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(900px 420px at 18% 12%, var(--glow-cyan), transparent 58%), radial-gradient(760px 380px at 88% 18%, var(--glow-violet), transparent 55%), linear-gradient(180deg, var(--bg) 0%, var(--surface) 58%, var(--bg) 100%)',
        }}
      />
      <div className={`hero-grid absolute inset-0 opacity-[0.18] ${reduced ? '' : 'hero-grid-drift'}`} />
      <div
        className="absolute inset-0 opacity-[0.1]"
        style={{
          backgroundImage: 'radial-gradient(var(--muted) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      />

      {reduced ? (
        <>
          <span className="absolute -left-16 top-8 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
          <span className="absolute right-0 top-24 h-72 w-72 rounded-full bg-accent-2/20 blur-3xl" />
        </>
      ) : (
        <>
          <motion.span
            className="absolute -left-16 top-8 h-64 w-64 rounded-full bg-accent/20 blur-3xl"
            animate={{ x: [0, 28, 0], y: [0, 18, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.span
            className="absolute right-0 top-24 h-72 w-72 rounded-full bg-accent-2/20 blur-3xl"
            animate={{ x: [0, -24, 0], y: [0, 22, 0] }}
            transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          />
        </>
      )}

      {accentDots.map((dot, i) =>
        reduced ? (
          <span
            key={i}
            className="absolute rounded-full bg-accent/50"
            style={{ left: `${dot.x}%`, top: `${dot.y}%`, width: dot.size, height: dot.size }}
          />
        ) : (
          <motion.span
            key={i}
            className="absolute rounded-full bg-accent/50"
            style={{ left: `${dot.x}%`, top: `${dot.y}%`, width: dot.size, height: dot.size }}
            animate={{ opacity: [0.25, 0.85, 0.25], y: [0, -10, 0] }}
            transition={{ duration: dot.duration, delay: dot.delay, repeat: Infinity, ease: 'easeInOut' }}
          />
        ),
      )}

      {cursor && !reduced && (
        <div
          className="absolute h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-3xl"
          style={{ left: `${cursor.x}%`, top: `${cursor.y}%` }}
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-bg/20 to-bg" />
    </div>
  )
}
