import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  BarChart3,
  Bot,
  Cloud,
  Code2,
  Database,
  LayoutDashboard,
  Layers,
  Server,
  Sparkles,
  Wrench,
  Workflow,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { skills } from '../data/portfolio.js'
import { stagger, staggerItem } from '../lib/motion.js'
import Section from './Section.jsx'

const ICONS = {
  Code2,
  Workflow,
  Sparkles,
  Cloud,
  Layers,
  Server,
  Database,
  BarChart3,
  Wrench,
  Bot,
  LayoutDashboard,
}

const SKILL_ICONS = {
  Python: Code2,
  SQL: Database,
  ETL: Workflow,
  'Data Pipelines': Workflow,
  Cleaning: Sparkles,
  Transformation: Layers,
  Validation: Wrench,
  Quality: Wrench,
  LLMs: Sparkles,
  RAG: Sparkles,
  LangChain: Sparkles,
  'Agentic AI': Bot,
  n8n: Bot,
  S3: Cloud,
  Lambda: Cloud,
  Glue: Cloud,
  RDS: Database,
  'Step Functions': Workflow,
  EventBridge: Cloud,
  SNS: Cloud,
  Athena: Database,
  'Apache Spark': Layers,
  PySpark: Layers,
  FastAPI: Server,
  Django: Server,
  PostgreSQL: Database,
  MongoDB: Database,
  Supabase: Database,
  'Vector Database': Database,
  Snowflake: Database,
  'Power BI': BarChart3,
  'Looker Studio': BarChart3,
  Docker: Server,
  GitHub: Code2,
  Linux: Server,
  Airflow: Workflow,
  Kafka: Workflow,
  Apify: Bot,
  Apollo: Bot,
  'Web Scraping': Bot,
  React: LayoutDashboard,
}

export default function Skills() {
  const [filter, setFilter] = useState('All')
  const reduced = useReducedMotion()
  const categories = useMemo(() => ['All', ...skills.map((s) => s.category)], [])
  const visible = filter === 'All' ? skills : skills.filter((s) => s.category === filter)

  return (
    <Section id="skills" eyebrow="Skills" title="What I work with" tone="surface">
      <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter skills by category">
        {categories.map((category) => {
          const active = filter === category
          return (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              aria-pressed={active}
              className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                active
                  ? 'border-accent bg-accent text-bg'
                  : 'border-line text-muted hover:border-accent hover:text-accent'
              }`}
            >
              {category}
            </button>
          )
        })}
      </div>

      <motion.div
        key={filter}
        initial={{ opacity: 0, y: reduced ? 0 : 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduced ? 0.01 : 0.3 }}
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence initial={false}>
          {visible.map(({ category, icon, items }, index) => {
            const Icon = ICONS[icon] ?? Code2
            const violet = index % 2 === 1
            return (
              <motion.div
                key={category}
                layout={!reduced}
                initial={{ opacity: 0, scale: reduced ? 1 : 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: reduced ? 1 : 0.97 }}
                transition={{ duration: reduced ? 0.01 : 0.25 }}
                className="glow-hover rounded-xl border border-line bg-card p-5"
              >
                <div className={`flex items-center gap-2.5 ${violet ? 'text-accent-2' : 'text-accent'}`}>
                  <Icon className="size-5" aria-hidden="true" />
                  <h3 className="font-semibold text-ink">{category}</h3>
                </div>
                <motion.ul {...stagger(reduced)} className="mt-4 flex flex-wrap gap-2">
                  {items.map((item) => {
                    const ItemIcon = SKILL_ICONS[item] ?? Icon
                    return (
                      <motion.li
                        key={item}
                        variants={staggerItem(reduced)}
                        whileHover={reduced ? undefined : { y: -2, scale: 1.04 }}
                        title={`${item} - ${category}`}
                        className={`inline-flex items-center gap-1.5 rounded-md border bg-bg/40 px-2.5 py-1 text-sm text-ink ${
                          violet
                            ? 'border-accent-2/30 hover:border-accent-2 hover:text-accent-2 hover:shadow-[0_0_16px_var(--glow-violet)]'
                            : 'border-accent/25 hover:border-accent hover:text-accent hover:shadow-[0_0_16px_var(--glow-cyan)]'
                        }`}
                      >
                        <ItemIcon className="size-3.5 shrink-0" aria-hidden="true" />
                        {item}
                      </motion.li>
                    )
                  })}
                </motion.ul>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </motion.div>
    </Section>
  )
}
