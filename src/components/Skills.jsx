import { iconMap as Icons } from './icons'
import { skillGroups } from '../data/content'
import { motion } from 'framer-motion'
import { Reveal, SectionHeader } from './ui'

export default function Skills() {
  return (
    <section id="skills" className="section bg-ink-2">
      <div className="container-site">
        <SectionHeader
          eyebrow="Skills"
          title="My Technical Toolkit"
          text="Languages, frameworks and AI tools I've used in coursework and in the projects above."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => {
            const Icon = Icons[g.icon]
            const c = ['#64B5E8', '#9C8CF5', '#34C78A', '#F2B84B', '#F0806A'][i % 5]
            return (
              <Reveal key={g.title} delay={(i % 3) * 0.06} className={g.items.length > 8 ? 'md:col-span-2 lg:col-span-2' : ''}>
                <div className="card h-full p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lift" style={{ borderTopColor: `${c}88` }}>
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl" style={{ background: `${c}22`, color: c, boxShadow: `0 0 24px -6px ${c}88` }}>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-semibold text-ivory">{g.title}</h3>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {g.items.map((s, j) => (
                      <motion.li
                        key={s}
                        initial={{ opacity: 0, scale: 0.85 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.15 + j * 0.04, type: 'spring', stiffness: 260, damping: 20 }}
                        whileHover={{ y: -3 }}
                        className="cursor-default rounded-lg border border-ivory/10 bg-ivory/[0.05] px-3 py-1.5 text-sm text-ivory/85 transition-colors hover:border-teal-light/60 hover:bg-teal/15 hover:text-ivory hover:shadow-[0_0_18px_-4px_rgba(127,192,187,.5)]"
                      >{s}</motion.li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
