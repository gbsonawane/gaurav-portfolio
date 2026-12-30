import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check, Copy, Mail } from 'lucide-react'
import { useState } from 'react'
import { links } from '../data/portfolio.js'
import { fadeUp } from '../lib/motion.js'
import { GitHubIcon, LinkedInIcon } from './icons/BrandIcons.jsx'
import Section from './Section.jsx'

const actionButton =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-line bg-card px-5 font-medium transition-colors hover:border-accent hover:text-accent'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const reduced = useReducedMotion()

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(links.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard API can be blocked; the mailto link below still works.
    }
  }

  return (
    <Section id="contact" eyebrow="Contact" title="Let's talk" tone="contact">
      <motion.p {...fadeUp(reduced)} className="max-w-xl text-lg text-muted">
        Open to AI Engineer, GenAI Engineer and Data Engineer roles. The fastest way to reach me is email.
      </motion.p>

      <motion.div {...fadeUp(reduced, 0.08)} className="mt-6 flex flex-wrap items-center gap-3">
        <a
          href={`mailto:${links.email}`}
          className="font-display text-[clamp(1.1rem,4.4vw,2.4rem)] font-semibold tracking-tight text-gradient"
        >
          {links.email}
        </a>
        <motion.button
          type="button"
          onClick={copyEmail}
          whileTap={reduced ? undefined : { scale: 0.92 }}
          aria-label="Copy email address"
          className="relative grid size-10 shrink-0 place-items-center rounded-md border border-line bg-card text-muted transition-colors hover:border-accent hover:text-accent"
        >
          <AnimatePresence mode="wait" initial={false}>
            {copied ? (
              <motion.span
                key="check"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.15 }}
                className="text-accent"
              >
                <Check className="size-4" aria-hidden="true" />
              </motion.span>
            ) : (
              <motion.span
                key="copy"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.15 }}
              >
                <Copy className="size-4" aria-hidden="true" />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
        <span aria-live="polite" className={`text-sm text-accent ${copied ? 'opacity-100' : 'opacity-0'}`}>
          Copied!
        </span>
      </motion.div>

      <motion.ul {...fadeUp(reduced, 0.14)} className="mt-10 flex flex-wrap gap-3">
        <li>
          <motion.a
            href={`mailto:${links.email}`}
            whileHover={reduced ? undefined : { y: -2 }}
            className={actionButton}
          >
            <Mail className="size-5" aria-hidden="true" />
            Email
          </motion.a>
        </li>
        <li>
          <motion.a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={reduced ? undefined : { y: -2 }}
            className={actionButton}
          >
            <GitHubIcon className="size-5" />
            GitHub
          </motion.a>
        </li>
        <li>
          <motion.a
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={reduced ? undefined : { y: -2 }}
            className={actionButton}
          >
            <LinkedInIcon className="size-5" />
            LinkedIn
          </motion.a>
        </li>
      </motion.ul>

      <motion.a
        {...fadeUp(reduced, 0.2)}
        href={`mailto:${links.email}`}
        whileHover={reduced ? undefined : { y: -2 }}
        className="mt-12 inline-flex items-center gap-2 rounded-md border border-accent bg-accent px-6 py-3.5 font-medium text-bg transition-all hover:brightness-110"
      >
        <Mail className="size-5" aria-hidden="true" />
        Say hello
      </motion.a>
    </Section>
  )
}
