import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { navLinks } from '../data/content'

// Vertical dot navigation on large screens; the active dot follows the section in view.
export default function SideNav() {
  const [active, setActive] = useState('home')
  useEffect(() => {
    const els = navLinks.map((l) => document.getElementById(l.id)).filter(Boolean)
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <nav aria-label="Section progress" className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 xl:block">
      <ul className="flex flex-col items-end gap-3.5 rounded-full border border-ivory/10 bg-ink/60 px-2.5 py-4 backdrop-blur-md">
        {navLinks.map((l) => {
          const on = active === l.id
          return (
            <li key={l.id} className="group relative flex items-center">
              <span className="pointer-events-none absolute right-7 whitespace-nowrap rounded-md bg-panel px-2.5 py-1 text-xs text-ivory opacity-0 shadow-soft transition group-hover:opacity-100">
                {l.label}
              </span>
              <a href={`#${l.id}`} aria-label={l.label} aria-current={on ? 'true' : undefined} className="grid h-5 w-5 place-items-center">
                <motion.span
                  animate={{ height: on ? 18 : 6, backgroundColor: on ? '#7FC0BB' : 'rgba(248,249,246,.35)' }}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  className="block w-1.5 rounded-full"
                />
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
