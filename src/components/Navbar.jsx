import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ExternalLink, Menu, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { nav, profile } from '../data/portfolio.js'
import useActiveSection from '../hooks/useActiveSection.js'
import ThemeToggle from './ThemeToggle.jsx'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuButton = useRef(null)
  const sectionIds = useMemo(() => nav.map((item) => item.id), [])
  const active = useActiveSection(sectionIds)
  const reduced = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      menuButton.current?.focus()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || open
          ? 'border-b border-line bg-bg/75 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav aria-label="Main" className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex h-16 items-center justify-between gap-6">
          <a href="#top" onClick={() => setOpen(false)} className="shrink-0 text-left">
            <span className="block whitespace-nowrap font-display text-base font-semibold leading-tight sm:text-lg">
              {profile.shortName}
            </span>
            <span className="mt-0.5 block whitespace-nowrap text-[11px] font-medium tracking-wide text-accent sm:text-xs">
              {profile.expertise}
            </span>
          </a>
          <div className="flex items-center gap-1 lg:gap-5">
            <ul className="hidden gap-1 lg:flex">
              {nav.map(({ id, label }) => (
                <li key={id} className="relative">
                  <a
                    href={`#${id}`}
                    aria-current={active === id ? 'location' : undefined}
                    className={`relative block px-3 py-2 text-sm transition-colors hover:text-ink ${
                      active === id ? 'text-accent' : 'text-muted'
                    }`}
                  >
                    {label}
                    {active === id && (
                      <motion.span
                        layoutId="nav-active"
                        transition={{ duration: reduced ? 0.01 : 0.3, ease: [0.2, 0.7, 0.2, 1] }}
                        className="absolute inset-x-3 -bottom-px h-[2px] rounded-full bg-gradient-to-r from-accent to-accent-2"
                      />
                    )}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 whitespace-nowrap rounded-md border border-line px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent lg:inline-flex"
            >
              <ExternalLink className="size-4" aria-hidden="true" />
              View Resume
            </a>
            <ThemeToggle />
            <button
              ref={menuButton}
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(!open)}
              className="-mr-3 grid size-11 place-items-center lg:hidden"
            >
              {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
              <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            </button>
          </div>
        </div>
      </nav>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduced ? 0.01 : 0.25, ease: [0.2, 0.7, 0.2, 1] }}
            className="overflow-hidden border-t border-line lg:hidden"
          >
            <ul className="px-5 py-3 sm:px-8">
              {nav.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    className={`block py-3 text-lg ${active === id ? 'text-accent' : ''}`}
                  >
                    {label}
                  </a>
                </li>
              ))}
              <li className="pt-1">
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center gap-1.5 py-3 text-lg text-accent"
                >
                  <ExternalLink className="size-4" aria-hidden="true" />
                  View Resume
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
