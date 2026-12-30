import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'

export default function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme)
  const next = theme === 'dark' ? 'light' : 'dark'
  const reduced = useReducedMotion()
  const duration = reduced ? 0.01 : 0.25

  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = theme
    document
      .querySelector('meta[name="theme-color"]')
      .setAttribute('content', getComputedStyle(root).getPropertyValue('--bg').trim())
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // Storage can be blocked; the toggle still works for this visit.
    }
  }, [theme])

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={`Switch to ${next} theme`}
      className="relative grid size-11 place-items-center overflow-hidden text-muted transition-colors hover:text-accent"
    >
      <AnimatePresence mode="wait" initial={false}>
        {theme === 'dark' ? (
          <motion.span
            key="sun"
            initial={{ opacity: 0, rotate: -60, scale: 0.6 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 60, scale: 0.6 }}
            transition={{ duration }}
            className="grid place-items-center"
          >
            <Sun className="size-5" aria-hidden="true" />
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            initial={{ opacity: 0, rotate: 60, scale: 0.6 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: -60, scale: 0.6 }}
            transition={{ duration }}
            className="grid place-items-center"
          >
            <Moon className="size-5" aria-hidden="true" />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  )
}
