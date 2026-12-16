import { GraduationCap } from 'lucide-react'
import { education as e } from '../data/content'
import { Reveal, SectionHeader } from './ui'

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container-site">
        <SectionHeader eyebrow="Education" title="Education" />
        <Reveal className="mt-12">
          <div className="card grid gap-8 overflow-hidden p-6 sm:p-10 md:grid-cols-[auto_1fr]">
            <span className="grid h-16 w-16 place-items-center rounded-2xl bg-teal text-white">
              <GraduationCap className="h-8 w-8" aria-hidden="true" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-2xl font-semibold tracking-tight text-ivory">{e.degree}</h3>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-teal/20 bg-teal/10 px-2.5 py-1 text-xs font-medium text-teal-light">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal" aria-hidden="true" /> In progress
                </span>
              </div>
              <p className="mt-1 font-medium text-ivory/75">{e.school}</p>
              <p className="mt-0.5 text-sm text-ivory/60">{e.period}</p>
              <p className="mt-6 text-xs font-medium text-ivory/60">Relevant academic areas</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {e.areas.map((a) => <li key={a} className="tag">{a}</li>)}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
