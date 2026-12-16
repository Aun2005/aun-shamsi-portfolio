import { projects } from '../data/content'
import ProjectCard, { FeaturedCard } from './ProjectCard'
import { SectionHeader, SlideIn } from './ui'

export default function Projects() {
  const [featured, ...rest] = projects
  return (
    <section id="projects" className="section">
      <div className="container-site">
        <SectionHeader
          eyebrow="Projects"
          title="Things I've Built"
          text="From intelligent AI applications to software engineering projects, here's a look at what I've been building."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <SlideIn from="left" className="lg:col-span-2"><FeaturedCard p={featured} /></SlideIn>
          {/* Asaaniyat gets a wide card to highlight the hackathon result; the rest sit in a 2×2 grid */}
          {rest.map((p, i) => (
            <SlideIn key={p.id} from={i === 0 ? 'right' : i % 2 ? 'left' : 'right'} delay={i === 0 ? 0 : ((i + 1) % 2) * 0.1} className={i === 0 ? 'lg:col-span-2' : ''}>
              <ProjectCard p={p} wide={i === 0} />
            </SlideIn>
          ))}
        </div>
      </div>
    </section>
  )
}
