import { motion, useScroll, useSpring } from 'framer-motion'

// Thin teal bar across the top that fills as the page is scrolled.
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-teal via-teal-light to-sage shadow-[0_0_12px_rgba(127,192,187,.7)]"
    />
  )
}
