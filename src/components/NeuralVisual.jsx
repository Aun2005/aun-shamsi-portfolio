import { motion, useReducedMotion } from 'framer-motion'

// Abstract network on the dark hero: layers of glowing nodes with data packets moving between them.
const layers = [
  [[70, 110], [70, 210], [70, 310], [70, 410]],
  [[220, 80], [220, 180], [220, 280], [220, 380], [220, 460]],
  [[370, 130], [370, 260], [370, 390]],
  [[480, 260]],
]

const edges = []
layers.forEach((layer, li) => {
  if (!layers[li + 1]) return
  layer.forEach((a, ai) =>
    layers[li + 1].forEach((b, bi) => {
      if ((ai + bi + li) % 3 !== 2) edges.push([a, b, `${li}-${ai}-${bi}`])
    })
  )
})

const pulses = [edges[1], edges[6], edges[11], edges[17], edges[22], edges[26], edges[edges.length - 2], edges[edges.length - 1]].filter(Boolean)
const palette = ['#6FB3AE', '#91AFC5', '#A8C3B0']

export default function NeuralVisual() {
  const reduce = useReducedMotion()
  return (
    <div className="relative mx-auto aspect-[11/10] w-full max-w-[580px]">
      <div className="absolute inset-[5%] rounded-[36px] border border-ivory/10 bg-gradient-to-br from-[#21394A] to-[#152634] shadow-[0_40px_80px_-30px_rgba(0,0,0,.55)]" aria-hidden="true" />
      <svg viewBox="0 0 550 500" className="relative h-full w-full" role="img" aria-label="Abstract illustration of a neural network with data flowing between connected nodes">
        <defs>
          <pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="#F8F9F6" opacity="0.08" />
          </pattern>
          <radialGradient id="glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#4C8C89" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#4C8C89" stopOpacity="0" />
          </radialGradient>
          <filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" /></filter>
        </defs>
        <rect x="40" y="36" width="470" height="430" rx="30" fill="url(#grid)" />
        <circle cx="480" cy="260" r="95" fill="url(#glow)" />
        <motion.circle cx="480" cy="260" r="48" fill="none" stroke="#91AFC5" strokeOpacity="0.5" strokeDasharray="3 7"
          animate={reduce ? {} : { rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: 'linear' }} style={{ originX: '480px', originY: '260px' }} />

        {edges.map(([a, b, k]) => (
          <line key={k} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#A8C3B0" strokeOpacity="0.14" strokeWidth="1.1" />
        ))}

        {!reduce && pulses.map(([a, b, k], i) => (
          <motion.g key={`p${k}`} initial={{ opacity: 0 }}
            animate={{ x: [a[0], b[0]], y: [a[1], b[1]], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 2.4, delay: i * 0.45, repeat: Infinity, repeatDelay: 1.2, ease: 'easeInOut' }}>
            <circle r="7" fill={palette[i % 3]} opacity="0.5" filter="url(#soft)" />
            <circle r="3" fill={palette[i % 3]} />
          </motion.g>
        ))}

        {layers.flat().map(([x, y], i) => {
          const last = x === 480
          const color = last ? '#6FB3AE' : palette[i % 3]
          return (
            <g key={`n${i}`}>
              <motion.circle cx={x} cy={y} r={last ? 24 : 13} fill="#172B3A" stroke={color} strokeWidth="1.6"
                animate={reduce ? {} : { scale: [1, 1.08, 1] }} style={{ originX: `${x}px`, originY: `${y}px` }}
                transition={{ duration: 4, delay: (i % 5) * 0.6, repeat: Infinity, ease: 'easeInOut' }} />
              <circle cx={x} cy={y} r={last ? 9 : 4.5} fill={color} />
            </g>
          )
        })}

        <motion.rect x="120" y="440" width="54" height="12" rx="6" fill="#A8C3B0" opacity="0.5"
          animate={reduce ? {} : { y: [440, 432, 440] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} />
        <motion.rect x="300" y="46" width="34" height="34" rx="9" fill="none" stroke="#91AFC5" strokeOpacity="0.7" strokeWidth="1.6"
          animate={reduce ? {} : { rotate: [0, 12, 0] }} style={{ originX: '317px', originY: '63px' }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }} />
      </svg>

      <motion.div className="absolute left-[1%] top-[13%] rounded-xl border border-ivory/15 bg-[#21394A]/90 px-3 py-2 text-xs text-ivory/60 shadow-lg backdrop-blur"
        animate={reduce ? {} : { y: [0, -6, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
        <span className="font-semibold text-sage">Retrieve</span> · context
      </motion.div>
      <motion.div className="absolute bottom-[11%] right-[0%] rounded-xl border border-ivory/15 bg-[#21394A]/90 px-3 py-2 text-xs text-ivory/60 shadow-lg backdrop-blur"
        animate={reduce ? {} : { y: [0, 6, 0] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}>
        <span className="font-semibold text-sage">Reason</span> · act · respond
      </motion.div>
    </div>
  )
}
