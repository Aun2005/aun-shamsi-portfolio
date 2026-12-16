import { motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, Server, Trophy } from 'lucide-react'
import ProjectVisual from './ProjectVisual'
import { GitHubIcon } from './ui'

const statusStyle = {
  Live: 'bg-teal/15 text-teal-light border-teal/30',
  Completed: 'bg-sage/10 text-sage border-sage/30',
  'In Development': 'bg-[#E6C46A]/10 text-[#E9CD7E] border-[#E6C46A]/30',
  Hackathon: 'bg-dusty/10 text-dusty border-dusty/30',
}

function Status({ status }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${statusStyle[status]}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {status === 'In Development' ? 'Ongoing · In Development' : status}
    </span>
  )
}

function Links({ links, featured }) {
  if (!links.github && !links.live) return null
  return (
    <div className="flex flex-wrap gap-2.5">
      {links.github && (
        <a href={links.github} target="_blank" rel="noopener noreferrer" className={featured ? 'btn-ghost' : 'btn-ghost min-h-[40px] px-4'}>
          <GitHubIcon className="h-4 w-4" /> GitHub
        </a>
      )}
      {links.live && (
        <a href={links.live} target="_blank" rel="noopener noreferrer" className="btn-primary">
          Live Application <ArrowUpRight className="h-4 w-4" />
        </a>
      )}
      {links.backend && (
        <a href={links.backend} target="_blank" rel="noopener noreferrer" className="btn min-h-[44px] px-3 text-ivory/60 hover:text-teal-light">
          <Server className="h-4 w-4" /> API backend
        </a>
      )}
    </div>
  )
}

const hover = { y: -4, transition: { duration: 0.25 } }

export function FeaturedCard({ p }) {
  return (
    <motion.article whileHover={hover} className="spot group relative overflow-hidden rounded-[28px] border border-teal/25 bg-gradient-to-br from-[#1C4045] via-navy to-navy text-ivory shadow-lift lg:col-span-2">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-teal/25 blur-[100px]" />
      <div className="relative grid lg:grid-cols-[1.05fr_1fr]">
        <div className="order-2 flex flex-col p-6 sm:p-10 lg:order-1 lg:p-12">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-teal px-3 py-1 text-xs font-semibold text-white">{p.badge}</span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sage/30 px-2.5 py-1 text-xs font-medium text-sage">
              <span className="h-1.5 w-1.5 rounded-full bg-sage" aria-hidden="true" /> {p.status}
            </span>
            <span className="text-xs text-ivory/50">{p.category}</span>
          </div>
          <h3 className="mt-6 text-4xl font-bold tracking-[-0.02em] sm:text-5xl">{p.name}</h3>
          <p className="mt-2 text-lg font-medium text-sage">{p.subtitle}</p>
          <p className="mt-5 leading-relaxed text-ivory/70">{p.description}</p>
          <ul className="mt-7 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
            {p.features.map((f, i) => (
              <motion.li key={f} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.05 }} className="flex gap-2 text-sm text-ivory/85">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage" aria-hidden="true" /> {f}
              </motion.li>
            ))}
          </ul>
          <ul className="mt-6 flex flex-wrap gap-1.5 lg:hidden" aria-label="Technologies">
            {p.tech.map((t) => <li key={t} className="rounded-full border border-ivory/15 px-2.5 py-1 text-xs text-ivory/80">{t}</li>)}
          </ul>
          <div className="mt-9 flex flex-wrap gap-2.5">
            <a href={p.links.live} target="_blank" rel="noopener noreferrer" className="btn bg-teal text-white shadow-[0_10px_30px_-10px_rgba(76,140,137,.9)] hover:-translate-y-0.5 hover:bg-[#5A9D99]">
              Live Application <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href={p.links.github} target="_blank" rel="noopener noreferrer" className="btn border border-ivory/20 text-ivory hover:-translate-y-0.5 hover:border-sage hover:bg-ivory/[0.06]">
              <GitHubIcon className="h-4 w-4" /> GitHub
            </a>
            <a href={p.links.backend} target="_blank" rel="noopener noreferrer" className="btn px-3 text-ivory/60 hover:text-sage">
              <Server className="h-4 w-4" /> API backend
            </a>
          </div>
        </div>
        <div className="order-1 flex flex-col gap-6 border-b border-ivory/10 bg-ivory/[0.04] p-6 sm:p-10 lg:order-2 lg:border-b-0 lg:border-l lg:p-12">
          <div className="flex flex-1 items-center"><div className="aspect-[52/30] w-full transition-transform duration-500 group-hover:scale-[1.03]">
            <ProjectVisual type={p.visual} />
          </div></div>
          <div className="hidden lg:block">
            <p className="mb-3 text-xs font-medium text-ivory/50">Technology</p>
            <ul className="flex flex-wrap gap-1.5">
              {p.tech.map((t) => <li key={t} className="rounded-full border border-ivory/15 bg-ivory/[0.04] px-2.5 py-1 text-xs font-medium text-ivory/85">{t}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </motion.article>
  )
}

export default function ProjectCard({ p, wide = false }) {
  return (
    <motion.article whileHover={hover} className={`card group flex h-full flex-col overflow-hidden transition-shadow hover:shadow-lift ${wide ? 'lg:grid lg:grid-cols-[0.85fr_1.15fr]' : ''}`}>
      <div className={`relative h-56 border-b border-ivory/10 bg-gradient-to-br from-[#1A3A42] to-panel px-6 py-6 ${wide ? 'lg:h-auto lg:border-b-0 lg:border-r lg:px-10' : ''}`}>
        <div className={`h-full transition-transform duration-500 group-hover:scale-[1.03] ${wide ? 'lg:mx-auto lg:flex lg:max-w-sm lg:items-center' : ''}`}>
          <ProjectVisual type={p.visual} />
        </div>
        {p.badge && <span className="absolute left-4 top-4 rounded-full bg-teal px-2.5 py-1 text-[11px] font-semibold text-white">{p.badge}</span>}
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-2">
          <Status status={p.status} />
          <span className="text-xs text-ivory/60">{p.category}</span>
        </div>
        <h3 className="mt-4 text-xl font-semibold tracking-tight text-ivory">{p.name}</h3>
        <p className="mt-0.5 text-sm font-medium text-teal-light">{p.subtitle}</p>
        <p className="mt-3 text-[15px] leading-relaxed text-ivory/60">{p.description}</p>

        {p.achievement && (
          <p className="mt-4 flex gap-2.5 rounded-xl border border-[#E6C46A]/30 bg-[#E6C46A]/10 p-3 text-sm text-[#F0D78C]">
            <Trophy className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /> {p.achievement}
          </p>
        )}
        {p.role && (
          <p className="mt-3 text-sm text-ivory/80"><span className="font-medium text-ivory">My role:</span> {p.role}</p>
        )}

        <p className="mt-5 text-xs font-medium text-ivory/60">{p.featuresLabel || 'Main features'}</p>
        <ul className="mt-2 space-y-1.5">
          {p.features.map((f) => (
            <li key={f} className="flex gap-2 text-sm text-ivory/80">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-teal" aria-hidden="true" /> {f}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          {p.tech.length > 0 && (
            <ul className="mb-5 flex flex-wrap gap-1.5" aria-label="Technologies">
              {p.tech.map((t) => <li key={t} className="tag">{t}</li>)}
            </ul>
          )}
          {p.note && <p className="mb-1 text-xs italic text-ivory/60">{p.note}</p>}
          <Links links={p.links} />
        </div>
      </div>
    </motion.article>
  )
}
