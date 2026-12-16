import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Briefcase } from 'lucide-react'
import { experience } from '../data/content'
import { Reveal, SectionHeader } from './ui'

export default function Experience() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })
  const line = useSpring(scrollYProgress, { stiffness: 100, damping: 25 })
  return (
    <section id="experience" className="section bg-ink-2">
      <div className="container-site">
        <SectionHeader eyebrow="Experience" title="Professional Experience" />
        <ol ref={ref} className="relative mt-12 border-l border-ivory/10 pl-8 sm:pl-12">
          <motion.span aria-hidden="true" style={{ scaleY: line }} className="absolute -left-px top-0 h-full w-[2px] origin-top bg-gradient-to-b from-teal-light to-sage" />
          {experience.map((x) => (
            <Reveal as="li" key={x.role} className="relative">
              <span className="absolute -left-[49px] top-1 grid h-9 w-9 place-items-center rounded-full border border-teal/30 bg-panel text-teal sm:-left-[65px]" aria-hidden="true">
                <Briefcase className="h-4 w-4" />
              </span>
              <div className="card p-6 sm:p-8">
                <p className="text-sm font-medium text-teal-light">Internship</p>
                <h3 className="mt-1 text-xl font-semibold tracking-tight text-ivory sm:text-2xl">{x.role}</h3>
                <p className="mt-0.5 font-medium text-ivory/70">{x.company}</p>
                <p className="mt-4 max-w-3xl leading-relaxed text-ivory/60">{x.description}</p>
                <ul className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {x.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-2.5 rounded-xl bg-ivory/[0.05] px-3.5 py-2.5 text-sm text-ivory/85">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-teal" aria-hidden="true" /> {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
