import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import ProjectVisual from './ProjectVisual'

// Project picture with a slow scroll parallax and a zoom on card hover.
// Falls back to the animated illustration when a project has no image.
export default function ProjectMedia({ p, className = '' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])
  const [a, b] = p.accent

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`} style={{ background: `linear-gradient(135deg, ${a}33, ${b}26)` }}>
      {p.image ? (
        <motion.img
          src={p.image}
          alt={p.imageAlt}
          loading="lazy"
          style={{ y, scale: p.imageFit === 'contain' ? 1.02 : 1.1 }}
          className={`h-full w-full transition-transform duration-700 ease-out ${p.imageFit === 'contain' ? 'object-contain group-hover:!scale-[1.07]' : 'object-cover group-hover:!scale-[1.16]'}`}
        />
      ) : (
        <div className="flex h-full items-center justify-center p-6"><ProjectVisual type={p.visual} accent={p.accent} /></div>
      )}
      {/* colour wash that clears on hover */}
      {p.image && <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-40 mix-blend-soft-light transition-opacity duration-500 group-hover:opacity-0" style={{ background: `linear-gradient(135deg, ${a}, ${b})` }} />}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/60 to-transparent" />
    </div>
  )
}
