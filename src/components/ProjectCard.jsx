import { motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, Server, Trophy } from 'lucide-react'
import ProjectMedia from './ProjectMedia'
import { GitHubIcon } from './ui'

const statusStyle = {
  Live: 'bg-emerald/15 text-emerald border-emerald/30',
  Completed: 'bg-sky/10 text-sky border-sky/30',
  'In Development': 'bg-amber/10 text-amber border-amber/30',
  Hackathon: 'bg-violet/15 text-violet border-violet/30',
}

function Status({ status }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${statusStyle[status]}`}>
      <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
        {status === 'Live' && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-75" />}
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-current" />
      </span>
      {status === 'In Development' ? 'Ongoing · In Development' : status}
    </span>
  )
}

const grad = (p) => ({ backgroundImage: `linear-gradient(135deg, ${p.accent[0]}, ${p.accent[1]})` })

function Tech({ items, accent }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
      {items.map((t, i) => (
        <motion.li
          key={t}
          initial={{ opacity: 0, y: 6 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ delay: 0.1 + i * 0.03 }}
          className="rounded-full border px-2.5 py-1 text-xs font-medium text-ivory/90"
          style={{ borderColor: `${accent[1]}55`, background: `${accent[0]}1f` }}
        >{t}</motion.li>
      ))}
    </ul>
  )
}

function Links({ p }) {
  const { links } = p
  if (!links.github && !links.live) return null
  return (
    <div className="flex flex-wrap gap-2.5">
      {links.live && (
        <a href={links.live} target="_blank" rel="noopener noreferrer" style={grad(p)}
          className="btn text-white shadow-[0_10px_30px_-12px_rgba(0,0,0,.7)] hover:-translate-y-0.5 hover:brightness-110">
          Live Application <ArrowUpRight className="h-4 w-4" />
        </a>
      )}
      {links.github && (
        <a href={links.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">
          <GitHubIcon className="h-4 w-4" /> {links.githubLabel || 'GitHub'}
        </a>
      )}
      {links.backend && (
        <a href={links.backend} target="_blank" rel="noopener noreferrer" className="btn px-3 text-ivory/60 hover:text-sky">
          <Server className="h-4 w-4" /> API backend
        </a>
      )}
    </div>
  )
}

const lift = { y: -6, transition: { duration: 0.3 } }

export function FeaturedCard({ p }) {
  return (
    <motion.article whileHover={lift} className="glow-border spot group relative rounded-[30px] lg:col-span-2" style={{ '--g1': p.accent[0], '--g2': p.accent[1] }}>
      <div className="relative grid overflow-hidden rounded-[29px] bg-gradient-to-br from-[#163843] via-navy to-[#0F1F2B] lg:grid-cols-[1fr_1.1fr]">
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full blur-[110px]" style={{ background: `${p.accent[1]}40` }} />
        <div className="relative order-2 flex flex-col p-6 sm:p-10 lg:order-1 lg:p-12">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full px-3 py-1 text-xs font-semibold text-white" style={grad(p)}>{p.badge}</span>
            <Status status={p.status} />
            <span className="text-xs text-ivory/50">{p.category}</span>
          </div>
          <h3 className="mt-6 text-4xl font-bold tracking-[-0.02em] sm:text-5xl">{p.name}</h3>
          <p className="mt-2 bg-clip-text text-lg font-semibold text-transparent" style={grad(p)}>{p.subtitle}</p>
          <p className="mt-5 leading-relaxed text-ivory/70">{p.description}</p>
          <ul className="mt-7 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
            {p.features.map((f, i) => (
              <motion.li key={f} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.05 }} className="flex gap-2 text-sm text-ivory/85">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky" aria-hidden="true" /> {f}
              </motion.li>
            ))}
          </ul>
          <div className="mt-7"><Tech items={p.tech} accent={p.accent} /></div>
          <div className="mt-9"><Links p={p} /></div>
        </div>
        <ProjectMedia p={p} className="order-1 min-h-[260px] lg:order-2 lg:min-h-full" />
      </div>
    </motion.article>
  )
}

export default function ProjectCard({ p, wide = false }) {
  return (
    <motion.article
      whileHover={lift}
      className={`card group flex h-full flex-col overflow-hidden transition-shadow hover:shadow-lift ${wide ? 'lg:grid lg:grid-cols-[1fr_1.1fr]' : ''}`}
      style={{ borderColor: `${p.accent[0]}55` }}
    >
      <ProjectMedia p={p} className={`h-60 sm:h-64 ${wide ? 'lg:h-auto lg:min-h-[420px]' : ''}`} />
      {p.badge && (
        <span className="absolute left-4 top-4 z-10 rounded-full px-2.5 py-1 text-[11px] font-semibold text-white shadow-lg" style={grad(p)}>{p.badge}</span>
      )}
      <div className="relative flex flex-1 flex-col p-6 sm:p-8">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" style={grad(p)} />
        <div className="flex flex-wrap items-center gap-2">
          <Status status={p.status} />
          <span className="text-xs text-ivory/50">{p.category}</span>
        </div>
        <h3 className="mt-4 text-2xl font-bold tracking-tight">{p.name}</h3>
        <p className="mt-1 bg-clip-text text-sm font-semibold text-transparent" style={grad(p)}>{p.subtitle}</p>
        <p className="mt-3 text-[15px] leading-relaxed text-ivory/65">{p.description}</p>

        {p.achievement && (
          <p className="mt-4 flex gap-2.5 rounded-xl border border-amber/30 bg-amber/10 p-3 text-sm text-[#F6D58E]">
            <Trophy className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /> {p.achievement}
          </p>
        )}
        {p.role && <p className="mt-3 text-sm text-ivory/80"><span className="font-semibold text-ivory">My role:</span> {p.role}</p>}

        <p className="mt-5 text-xs font-medium text-ivory/50">{p.featuresLabel || 'Main features'}</p>
        <ul className={`mt-2 grid gap-1.5 ${wide ? 'sm:grid-cols-2' : ''}`}>
          {p.features.map((f) => (
            <li key={f} className="flex gap-2 text-sm text-ivory/80">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={grad(p)} aria-hidden="true" /> {f}
            </li>
          ))}
        </ul>

        <div className="mt-auto space-y-5 pt-6">
          {p.tech.length > 0 && <Tech items={p.tech} accent={p.accent} />}
          <Links p={p} />
        </div>
      </div>
    </motion.article>
  )
}
