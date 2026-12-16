import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

// Large words that slide in opposite directions as you scroll past — a transition into the work.
const rowA = ['Retrieval', 'Agents', 'LLMs', 'Embeddings', 'Automation', 'Retrieval', 'Agents']
const rowB = ['Build', 'Test', 'Ship', 'Learn', 'Iterate', 'Build', 'Test']

export default function ScrollBand() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const xA = useTransform(scrollYProgress, [0, 1], ['-8%', '-38%'])
  const xB = useTransform(scrollYProgress, [0, 1], ['-34%', '-4%'])
  const fade = useTransform(scrollYProgress, [0.15, 0.4, 0.7, 0.9], [0, 1, 1, 0])

  return (
    <section ref={ref} aria-label="From ideas to intelligent software" className="relative overflow-hidden border-y border-ivory/[0.06] bg-ink py-16 sm:py-24">
      <div aria-hidden="true" className="select-none">
        <motion.div style={{ x: xA }} className="flex gap-10 whitespace-nowrap text-[13vw] font-bold leading-none tracking-[-0.04em] sm:text-[9vw]">
          {rowA.map((w, i) => (
            <span key={i} className={i % 2 ? 'text-transparent [-webkit-text-stroke:1.5px_rgba(127,192,187,.45)]' : 'text-ivory/[0.9]'}>{w}<span className="text-teal">.</span></span>
          ))}
        </motion.div>
        <motion.div style={{ x: xB }} className="mt-4 flex gap-10 whitespace-nowrap text-[13vw] font-bold leading-none tracking-[-0.04em] sm:text-[9vw]">
          {rowB.map((w, i) => (
            <span key={i} className={i % 2 ? 'text-sage/80' : 'text-transparent [-webkit-text-stroke:1.5px_rgba(168,195,176,.4)]'}>{w}</span>
          ))}
        </motion.div>
      </div>
      <motion.p style={{ opacity: fade }} className="container-site relative mt-10 text-center text-base text-ivory/60 sm:text-lg">
        From ideas and coursework to intelligent, working software.
      </motion.p>
    </section>
  )
}
