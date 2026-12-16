import { Bot, BookOpen, Target } from 'lucide-react'
import { Reveal, SectionHeader } from './ui'

const interests = [
  'AI Engineering', 'Agentic AI', 'Generative AI', 'Large Language Models',
  'Retrieval-Augmented Generation', 'Intelligent Automation',
]

const notes = [
  { icon: BookOpen, title: 'Learning by building', text: 'Real-world projects, modern tools and hands-on experiments.' },
  { icon: Bot, title: 'Practical AI', text: 'Understanding how AI systems can solve everyday problems.' },
  { icon: Target, title: 'Where I’m headed', text: 'AI Engineering, specialising in Agentic AI and autonomous workflows.' },
]

export default function About() {
  return (
    <section id="about" className="section bg-ink-2">
      <div className="container-site grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <SectionHeader eyebrow="About" title="A Little About Me" />
          <Reveal delay={0.1} className="mt-8 grid gap-3">
            {notes.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-4 rounded-2xl border border-ivory/10 bg-panel/70 p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-teal/15 text-teal-light">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-medium text-ivory">{title}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-ivory/60">{text}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>

        <Reveal delay={0.05} className="border-l-2 border-sage/70 pl-6 sm:pl-10">
          <div className="space-y-5 text-[17px] leading-[1.75] text-ivory/85">
            <p className="text-xl leading-relaxed text-ivory sm:text-2xl">
              I'm Aun Shamsi, a Computer Science student at the University of Karachi, interested in building
              intelligent applications and exploring the rapidly evolving field of Artificial Intelligence.
            </p>
            <p>
              My primary interests include AI Engineering, Agentic AI, Generative AI, Large Language Models,
              Retrieval-Augmented Generation, and intelligent automation.
            </p>
            <p>
              I enjoy learning by building real-world projects, experimenting with modern technologies, and
              understanding how AI systems can solve practical problems.
            </p>
            <p>
              My goal is to grow into an AI Engineer specializing in Agentic AI and intelligent autonomous workflows.
            </p>
          </div>
          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Primary interests">
            {interests.map((i) => <li key={i} className="tag">{i}</li>)}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
