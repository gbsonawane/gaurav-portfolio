import { motion, useReducedMotion } from 'framer-motion'

// Purely illustrative CSS mock of the dashboard's layout and chart types -
// not a screenshot, and no real figures: bar heights are arbitrary and
// unlabeled on purpose so nothing here reads as an actual metric.
const utilization = [62, 84, 45, 70, 58]
const targetVsActual = [
  { target: 80, actual: 68 },
  { target: 75, actual: 79 },
  { target: 90, actual: 61 },
]

export default function DashboardMock() {
  const reduced = useReducedMotion()
  const grow = (delay = 0) => ({
    initial: { scaleY: reduced ? 1 : 0 },
    whileInView: { scaleY: 1 },
    viewport: { once: true },
    transition: { duration: reduced ? 0.01 : 0.6, delay, ease: [0.2, 0.7, 0.2, 1] },
    style: { transformOrigin: 'bottom' },
  })

  return (
    <figure className="overflow-hidden rounded-lg border border-line bg-bg/70">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <span className="text-xs font-medium text-muted">Management Analytics Dashboard</span>
        <div className="flex gap-1.5">
          <span className="rounded border border-line px-2 py-0.5 text-[11px] text-muted">Team ▾</span>
          <span className="rounded border border-line px-2 py-0.5 text-[11px] text-muted">Month ▾</span>
        </div>
      </div>

      <div className="grid gap-4 p-4 sm:grid-cols-2">
        <div>
          <p className="mb-2 text-[11px] font-medium uppercase tracking-wide text-muted">
            Utilization by team
          </p>
          <div className="flex h-24 items-end gap-2">
            {utilization.map((h, i) => (
              <motion.div
                key={i}
                {...grow(i * 0.06)}
                style={{ height: `${h}%`, transformOrigin: 'bottom' }}
                className="flex-1 rounded-t bg-gradient-to-t from-accent to-accent-2"
              />
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2 text-[11px] font-medium uppercase tracking-wide text-muted">
            Target vs. actual hours
          </p>
          <div className="flex h-24 items-end gap-3">
            {targetVsActual.map((pair, i) => (
              <div key={i} className="flex h-full flex-1 items-end gap-1">
                <motion.div
                  {...grow(i * 0.08)}
                  style={{ height: `${pair.target}%` }}
                  className="flex-1 rounded-t border border-dashed border-muted/60"
                  aria-hidden="true"
                />
                <motion.div
                  {...grow(i * 0.08 + 0.04)}
                  style={{ height: `${pair.actual}%` }}
                  className="flex-1 rounded-t bg-accent/70"
                  aria-hidden="true"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <figcaption className="border-t border-line px-4 py-2 text-[11px] text-muted">
        Illustrative preview - not an actual product screenshot.
      </figcaption>
    </figure>
  )
}
