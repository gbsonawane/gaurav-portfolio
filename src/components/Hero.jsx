import { motion, useReducedMotion } from 'framer-motion'
import { ChevronDown, Mail } from 'lucide-react'
import { useState } from 'react'
import { GitHubIcon, LinkedInIcon } from './icons/BrandIcons.jsx'
import { links, profile } from '../data/portfolio.js'
import DataField from './DataField.jsx'
import RotatingText from './RotatingText.jsx'

const button =
  'inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-md border px-6 font-medium transition-colors'

const socials = [
  { href: links.github, label: 'GitHub', Icon: GitHubIcon },
  { href: links.linkedin, label: 'LinkedIn', Icon: LinkedInIcon },
]

export default function Hero() {
  const reduced = useReducedMotion()
  const [cursor, setCursor] = useState(null)
  const fade = (delay) => ({
    initial: { opacity: 0, y: reduced ? 0 : 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduced ? 0.01 : 0.6, delay: reduced ? 0 : delay, ease: [0.2, 0.7, 0.2, 1] },
  })

  const onMove = (event) => {
    if (reduced) return
    const rect = event.currentTarget.getBoundingClientRect()
    setCursor({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
    })
  }

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      onMouseMove={onMove}
      onMouseLeave={() => setCursor(null)}
      className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden"
    >
      <DataField cursor={cursor} />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-8 px-5 py-12 sm:gap-10 sm:px-8 sm:py-16 md:grid-cols-[minmax(0,1.15fr)_minmax(13rem,0.75fr)] md:gap-10 lg:gap-14">
        <div className="max-w-2xl">
          <motion.p {...fade(0)} className="font-mono text-sm tracking-wide text-accent">
            {profile.greeting}
          </motion.p>
          <motion.h1
            {...fade(0.05)}
            id="hero-title"
            className="mt-3 text-[clamp(2.15rem,7.2vw,4.25rem)] font-semibold leading-[1.05] tracking-tight"
          >
            {profile.displayName}
          </motion.h1>
          <motion.p {...fade(0.15)} className="mt-6 text-2xl font-medium sm:text-3xl">
            <RotatingText words={profile.roles} />
          </motion.p>
          <motion.p {...fade(0.22)} className="mt-6 max-w-lg text-lg text-muted">
            {profile.pitch}
          </motion.p>
          <motion.div {...fade(0.26)} className="mt-6 grid grid-cols-2 gap-4 sm:mt-7 sm:gap-8">
            <div className="min-w-0">
              <p className="font-display text-xl font-semibold tracking-tight text-accent sm:text-2xl lg:text-3xl">
                {profile.experience}
              </p>
              <p className="mt-1 text-xs font-medium tracking-wide text-muted sm:text-sm">{profile.experienceLabel}</p>
            </div>
            <div className="min-w-0">
              <p className="font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl lg:text-3xl">
                {profile.expertise}
              </p>
              <p className="mt-1 text-xs font-medium tracking-wide text-muted sm:text-sm">{profile.expertiseLabel}</p>
            </div>
          </motion.div>

          <motion.div {...fade(0.3)} className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap">
            <motion.a
              href="#projects"
              whileHover={reduced ? undefined : { y: -2 }}
              whileTap={reduced ? undefined : { scale: 0.98 }}
              className={`${button} border-accent bg-accent text-bg hover:brightness-110`}
            >
              View Projects
            </motion.a>
            <motion.a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={reduced ? undefined : { y: -2 }}
              whileTap={reduced ? undefined : { scale: 0.98 }}
              className={`${button} border-line bg-card/70 hover:border-accent hover:text-accent`}
            >
              View Resume
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={reduced ? undefined : { y: -2 }}
              whileTap={reduced ? undefined : { scale: 0.98 }}
              className={`${button} border-line bg-card/70 hover:border-accent hover:text-accent`}
            >
              <Mail className="size-4" aria-hidden="true" />
              Contact Me
            </motion.a>
          </motion.div>

          <motion.div {...fade(0.38)} className="mt-8 flex items-center gap-4">
            {socials.map(({ href, label, Icon }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={reduced ? undefined : { y: -3 }}
                className="grid size-11 place-items-center rounded-full border border-line bg-card/70 text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <Icon className="size-5" />
              </motion.a>
            ))}
          </motion.div>
        </div>

        <motion.figure
          {...fade(0.2)}
          className="mx-auto w-full max-w-[15.5rem] sm:max-w-[17.5rem] md:mx-0 md:max-w-none md:justify-self-end"
        >
          <div className="overflow-hidden rounded-[20px] border border-line bg-card shadow-[0_18px_40px_-26px_rgba(0,0,0,0.55)] ring-1 ring-accent/15">
            <img
              src={profile.photo}
              alt={profile.photoAlt}
              width={512}
              height={512}
              decoding="async"
              className="aspect-[4/5] w-full object-cover object-[center_18%]"
            />
          </div>
        </motion.figure>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={reduced ? { opacity: 0.7 } : { opacity: [0.4, 1, 0.4], y: [0, 6, 0] }}
        transition={reduced ? { duration: 0.01 } : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-muted hover:text-accent sm:block"
      >
        <ChevronDown className="size-6" aria-hidden="true" />
      </motion.a>
    </section>
  )
}
