import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navLinks, profile } from '../data/content'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    // Highlight the link for the section currently in view.
    const sections = navLinks.map((l) => document.getElementById(l.id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    sections.forEach((s) => io.observe(s))
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect() }
  }, [])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const dark = true // the whole site is dark, so the bar always uses light text
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        aria-label="Primary"
        className={`mx-auto flex max-w-site items-center justify-between rounded-2xl border px-3 py-2 transition-all duration-300 sm:px-4 ${
          scrolled || open
            ? 'border-ivory/10 bg-ink/80 shadow-soft backdrop-blur-md'
            : 'border-ivory/10 bg-ivory/[0.04]'
        }`}
      >
        <a href="#home" className="flex items-center gap-2.5 rounded-xl p-1" aria-label="Aun Shamsi — back to top">
          <span className={`grid h-9 w-9 place-items-center rounded-xl text-sm font-bold tracking-tight ${dark ? 'bg-teal text-white' : 'bg-navy text-ivory'}`}>
            {profile.initials}
          </span>
          <span className={`hidden text-sm font-semibold sm:block ${dark ? 'text-ivory' : 'text-ivory'}`}>Aun Shamsi</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.slice(0, -1).map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? 'true' : undefined}
                className={`relative rounded-full px-3.5 py-2 text-sm transition-colors ${
                  dark ? (active === l.id ? 'text-ivory' : 'text-ivory/60 hover:text-ivory') : (active === l.id ? 'text-ivory' : 'text-ivory/60 hover:text-ivory')
                }`}
              >
                {active === l.id && (
                  <motion.span layoutId="nav-pill" className={`absolute inset-0 -z-10 rounded-full ${dark ? 'bg-ivory/10' : 'bg-panel shadow-soft'}`} transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                )}
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href="#contact" className={`btn hidden min-h-[40px] px-4 sm:inline-flex ${dark ? 'bg-teal text-white hover:bg-[#5A9D99]' : 'bg-navy text-ivory hover:bg-teal-dark'}`}>Contact</a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className={`grid h-11 w-11 place-items-center rounded-xl lg:hidden ${dark ? 'text-ivory hover:bg-ivory/10' : 'text-ivory hover:bg-panel'}`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-site rounded-2xl border border-ivory/10 bg-panel/95 p-2 shadow-lift backdrop-blur-md lg:hidden"
          >
            <ul className="grid">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    onClick={() => setOpen(false)}
                    className={`flex min-h-[48px] items-center rounded-xl px-4 text-base ${
                      active === l.id ? 'bg-teal/15 font-medium text-ivory' : 'text-ivory/60 hover:bg-ivory/[0.06]'
                    }`}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
