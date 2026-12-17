import { iconMap as Icons } from './icons'
import { exploring } from '../data/content'
import { Reveal, SectionHeader } from './ui'

export default function CurrentlyExploring() {
  return (
    <section id="exploring" className="section">
      <div className="container-site">
        <SectionHeader
          eyebrow="Learning in progress"
          title="Currently Exploring the Future of AI"
          text="I'm continuously learning and experimenting with emerging technologies to strengthen my understanding of intelligent systems."
        />
        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {exploring.map(({ label, icon }, i) => {
            const Icon = Icons[icon]
            const c = ['#7FC0BB', '#64B5E8', '#9C8CF5', '#F2B84B', '#F0806A', '#34C78A'][i % 6]
            return (
              <Reveal as="li" key={label} delay={(i % 3) * 0.05}>
                <div className="group flex items-center gap-4 rounded-2xl border border-dashed border-ivory/15 bg-panel/60 p-4 transition hover:-translate-y-0.5 hover:border-sky/50 hover:bg-panel">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl transition group-hover:scale-110" style={{ background: `${c}22`, color: c }}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-medium text-ivory">{label}</span>
                </div>
              </Reveal>
            )
          })}
        </ul>
        <p className="mt-6 text-sm text-ivory/60">These are areas of active learning and experimentation, not claims of professional-level expertise.</p>
      </div>
    </section>
  )
}
