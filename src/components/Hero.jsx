import { motion } from 'framer-motion'
import { ArrowRight, MapPin } from 'lucide-react'
import NeuralVisual from './NeuralVisual'
import TiltCard from './TiltCard'
import RoleTyper from './RoleTyper'
import { ExternalLink, GitHubIcon, LinkedInIcon } from './ui'
import { profile } from '../data/content'

const fade = (d) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay: d, ease: [0.22, 1, 0.36, 1] },
})

// Verified facts only — each one comes from the content below on the page.
const highlights = [
  { value: 'Nexus AI', label: 'Live RAG assistant, deployed end to end', color: '#7FC0BB' },
  { value: '5th', label: 'Karachi Region, AI Seekho Antigravity Hackathon 2026', color: '#F2B84B' },
  { value: 'SQA', label: 'Quality Assurance internship at OVAL', color: '#9C8CF5' },
  { value: '2025–28', label: 'BS Computer Science, UBIT', color: '#64B5E8' },
]

export default function Hero() {
  return (
    <section id="home" className="relative bg-ink-2">
      <div className="relative overflow-hidden bg-navy pb-40 pt-28 text-ivory sm:pb-44 sm:pt-36">
        {/* atmosphere: dot grid + soft teal and dusty-blue light */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:radial-gradient(rgba(248,249,246,.12)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
        {/* drifting aurora of colour */}
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-40 h-[640px] w-[640px] animate-[aurora1_18s_ease-in-out_infinite] rounded-full bg-teal/35 blur-[120px]" />
        <div aria-hidden="true" className="pointer-events-none absolute right-1/4 top-1/3 h-[420px] w-[420px] animate-[aurora2_22s_ease-in-out_infinite] rounded-full bg-violet/20 blur-[130px]" />
        <div aria-hidden="true" className="pointer-events-none absolute -left-40 bottom-0 h-[460px] w-[460px] animate-[aurora3_20s_ease-in-out_infinite] rounded-full bg-sky/20 blur-[120px]" />
        <div aria-hidden="true" className="pointer-events-none absolute bottom-10 left-1/3 h-[260px] w-[260px] animate-[aurora2_16s_ease-in-out_infinite] rounded-full bg-amber/10 blur-[100px]" />

        <div className="container-site relative grid items-center gap-12 lg:grid-cols-[1.08fr_1fr] lg:gap-6">
          <div>
            <motion.p {...fade(0)} className="inline-flex items-center gap-2 rounded-full border border-sky/30 bg-sky/[0.08] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#A9D6F2]">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-sage" />
              </span>
              AI ENGINEERING • AGENTIC AI
            </motion.p>

            <h1 className="mt-6 text-[2.75rem] font-bold leading-[1.04] tracking-[-0.03em] sm:text-6xl lg:text-[4.5rem]">
              {[["Hi,", ''], ["I'm", ''], ['Aun', 'name'], ['Shamsi.', 'name']].map(([w, k], idx) => (
                <span key={w} className="inline-block overflow-hidden pb-2 align-bottom">
                  <motion.span
                    className={`mr-[0.22em] inline-block ${k ? 'text-gradient' : ''}`}
                    initial={{ y: '110%', rotate: 4 }}
                    animate={{ y: 0, rotate: 0 }}
                    transition={{ duration: 0.85, delay: 0.1 + idx * 0.09, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {w}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p {...fade(0.5)} className="mt-4 h-8 text-lg font-medium text-ivory/80 sm:text-xl">
              <span className="mr-2 text-teal-light" aria-hidden="true">›</span>
              <RoleTyper roles={['Aspiring AI Engineer', 'Agentic AI Developer', 'Computer Science Student']} />
            </motion.p>

            <motion.p {...fade(0.58)} className="mt-4 text-xl font-semibold leading-snug text-[#BFE3D0] sm:text-2xl">
              Building Intelligent Systems. Exploring the Future of Agentic AI.
            </motion.p>

            <motion.p {...fade(0.64)} className="mt-5 max-w-xl text-base leading-relaxed text-ivory/65 sm:text-[17px]">
              I'm a Computer Science student passionate about Artificial Intelligence, Generative AI, and Agentic AI.
              I enjoy building practical applications that combine software engineering with intelligent systems,
              from Retrieval-Augmented Generation applications to AI-powered workflows.
            </motion.p>

            <motion.div {...fade(0.7)} className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn-primary group">
                Explore My Work <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a href="#contact" className="btn border border-ivory/25 text-ivory hover:-translate-y-0.5 hover:border-sage hover:bg-ivory/[0.06]">Let's Connect</a>
              <div className="ml-1 flex items-center gap-1">
                <ExternalLink href={profile.github} label="GitHub profile" className="grid h-11 w-11 place-items-center rounded-full text-ivory/70 transition hover:bg-ivory/10 hover:text-sage">
                  <GitHubIcon />
                </ExternalLink>
                <ExternalLink href={profile.linkedin} label="LinkedIn profile" className="grid h-11 w-11 place-items-center rounded-full text-ivory/70 transition hover:bg-ivory/10 hover:text-sage">
                  <LinkedInIcon />
                </ExternalLink>
              </div>
            </motion.div>

            <motion.p {...fade(0.76)} className="mt-8 flex items-center gap-2 text-sm text-ivory/55">
              <MapPin className="h-4 w-4 text-sage" aria-hidden="true" /> {profile.location}
            </motion.p>
          </div>

          <motion.div initial={{ opacity: 0, scale: 0.92, rotate: -2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}>
            <TiltCard max={9}><NeuralVisual /></TiltCard>
          </motion.div>
        </div>

        <motion.a href="#about" {...fade(1)} className="absolute bottom-28 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] font-medium uppercase tracking-[0.25em] text-ivory/45 transition hover:text-sage sm:flex" aria-label="Scroll to About">
          Scroll
          <span className="relative h-10 w-px overflow-hidden bg-ivory/15">
            <span className="absolute inset-x-0 top-0 h-4 animate-[drip_1.8s_ease-in-out_infinite] bg-gradient-to-b from-transparent to-teal-light" />
          </span>
        </motion.a>
      </div>

      {/* key facts strip, overlapping the hero edge */}
      <div className="container-site relative -mt-24 sm:-mt-20">
        <motion.ul {...fade(0.9)} className="grid grid-cols-2 overflow-hidden rounded-3xl border border-ivory/10 bg-panel shadow-lift lg:grid-cols-4">
          {highlights.map((h, i) => (
            <motion.li key={h.value} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 + i * 0.1, duration: 0.6 }} whileHover={{ backgroundColor: 'rgba(127,192,187,0.06)' }} className={`p-5 sm:p-7 ${i % 2 ? 'border-l' : ''} ${i > 1 ? 'border-t lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''} border-ivory/10`}>
              <p className="text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: h.color }}>{h.value}</p>
              <p className="mt-1.5 text-sm leading-snug text-ivory/60">{h.label}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
