import { projects } from '../data/content'
import ProjectCard, { FeaturedCard } from './ProjectCard'
import { SectionHeader, SlideIn } from './ui'

export default function Projects() {
  const [featured, wide, ...rest] = projects
  return (
    <section id="projects" className="section relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-40 h-[500px] w-[500px] rounded-full bg-violet/10 blur-[140px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 bottom-20 h-[460px] w-[460px] rounded-full bg-amber/[0.07] blur-[140px]" />
      <div className="container-site relative">
        <SectionHeader
          eyebrow="Projects"
          title="Things I've Built"
          text="From intelligent AI applications to software engineering projects, here's a look at what I've been building."
        />
        <div className="mt-12 grid gap-7 lg:grid-cols-2">
          <SlideIn from="left" className="lg:col-span-2"><FeaturedCard p={featured} /></SlideIn>
          <SlideIn from="right" className="lg:col-span-2"><ProjectCard p={wide} wide /></SlideIn>
          {rest.map((p, i) => (
            <SlideIn key={p.id} from={i % 2 ? 'right' : 'left'} delay={(i % 2) * 0.1}><ProjectCard p={p} /></SlideIn>
          ))}
        </div>
      </div>
    </section>
  )
}
