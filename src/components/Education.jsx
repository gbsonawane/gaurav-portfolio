import { motion, useReducedMotion } from 'framer-motion'
import { Award, ExternalLink, GraduationCap, MapPin } from 'lucide-react'
import { certifications, education, links } from '../data/portfolio.js'
import { fadeUp, stagger, staggerItem } from '../lib/motion.js'
import Section from './Section.jsx'

export default function Education() {
  const reduced = useReducedMotion()

  return (
    <Section id="certifications" eyebrow="Certifications & Education" title="Certifications and Education">
      <motion.a
        {...fadeUp(reduced)}
        href={links.credly}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={reduced ? undefined : { y: -2 }}
        className="inline-flex items-center gap-2 rounded-md border border-accent bg-accent px-5 py-3 font-medium text-bg transition-all hover:brightness-110"
      >
        <Award className="size-5" aria-hidden="true" />
        View Verified Credly Badges
        <ExternalLink className="size-4" aria-hidden="true" />
      </motion.a>

      <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <h3 className="mb-4 flex items-center gap-2 text-xl font-semibold text-accent">
            <Award className="size-5" aria-hidden="true" />
            Certifications
          </h3>
          <motion.ul {...stagger(reduced)} className="space-y-3">
            {certifications.map(({ name, issuer, url }) => (
              <motion.li
                key={name}
                variants={staggerItem(reduced)}
                whileHover={reduced ? undefined : { y: -3 }}
                className={url ? undefined : 'glow-hover rounded-xl border border-line bg-card p-5'}
              >
                {url ? (
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${name} from ${issuer}`}
                    className="glow-hover block cursor-pointer rounded-xl border border-line bg-card p-5 hover:text-accent"
                  >
                    <span className="block text-lg font-medium">{name}</span>
                    <span className="block text-muted">{issuer}</span>
                  </a>
                ) : (
                  <>
                    <p className="text-lg font-medium">{name}</p>
                    <p className="text-muted">{issuer}</p>
                  </>
                )}
              </motion.li>
            ))}
          </motion.ul>
        </div>
        <div>
          <h3 className="mb-4 flex items-center gap-2 text-xl font-semibold text-accent">
            <GraduationCap className="size-5" aria-hidden="true" />
            Education
          </h3>
          <motion.ul {...stagger(reduced)} className="space-y-3">
            {education.map(({ degree, school, url, location, year }) => (
              <motion.li
                key={degree}
                variants={staggerItem(reduced)}
                whileHover={reduced ? undefined : { y: -3 }}
                className="glow-hover rounded-xl border border-line bg-card p-5"
              >
                <p className="text-lg font-medium">{degree}</p>
                <p className="text-muted">
                  {url ? (
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cursor-pointer transition-colors hover:text-accent hover:underline"
                    >
                      {school}
                    </a>
                  ) : (
                    school
                  )}
                  , {year}
                </p>
                {location && (
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
                    <MapPin className="size-3.5" aria-hidden="true" />
                    {location}
                  </p>
                )}
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </Section>
  )
}
