import { useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import ScrollProgress from './components/ScrollProgress'
import SideNav from './components/SideNav'
import BackToTop from './components/BackToTop'
import ScrollBand from './components/ScrollBand'
import TechMarquee from './components/TechMarquee'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import CurrentlyExploring from './components/CurrentlyExploring'
import Experience from './components/Experience'
import Education from './components/Education'
import GitHubActivity from './components/GitHubActivity'
import Contact from './components/Contact'
import Footer from './components/Footer'

// One listener drives the cursor spotlight on every card.
function useSpotlight() {
  useEffect(() => {
    const onMove = (e) => {
      const el = e.target.closest?.('.spot, .card')
      if (!el) return
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${e.clientX - r.left}px`)
      el.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])
}

export default function App() {
  useSpotlight()
  return (
    // reducedMotion="user" honours the visitor's OS-level reduced-motion setting
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
      <ScrollProgress />
      <Navbar />
      <SideNav />
      <BackToTop />
      <main id="main">
        <Hero />
        <TechMarquee />
        <About />
        <ScrollBand />
        <Projects />
        <Skills />
        <CurrentlyExploring />
        <Experience />
        <Education />
        <GitHubActivity />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
