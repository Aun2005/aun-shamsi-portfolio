import { motion, useReducedMotion } from 'framer-motion'

// Animated checkout-queue illustration: customers move along a FIFO line to three cashiers.
function Queue({ accent }) {
  const reduce = useReducedMotion()
  const [a, b] = accent
  const lanes = [70, 130, 190]
  const customers = [0, 1, 2, 3, 4, 5]
  return (
    <svg viewBox="0 0 360 260" className="h-full max-h-[240px] w-full" aria-hidden="true">
      <defs>
        <linearGradient id="qg" x1="0" x2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>
      </defs>
      <path d="M20 130 H 230" stroke="#DCE6EA" strokeOpacity=".15" strokeWidth="26" strokeLinecap="round" />
      <path d="M20 130 H 230" stroke="url(#qg)" strokeOpacity=".5" strokeWidth="1.5" strokeDasharray="4 6" />
      {lanes.map((y) => <path key={y} d={`M230 130 Q 255 130 270 ${y}`} fill="none" stroke="#DCE6EA" strokeOpacity=".2" />)}
      {lanes.map((y, i) => (
        <g key={i} transform={`translate(272 ${y - 20})`}>
          <rect width="68" height="40" rx="11" fill="#24404F" stroke="url(#qg)" strokeWidth="1.6" />
          <text x="34" y="25" textAnchor="middle" fontSize="12" fontWeight="700" fill={b}>Till {i + 1}</text>
          {!reduce && (
            <motion.rect x="8" y="33" height="3" rx="1.5" fill={a}
              animate={{ width: [0, 52, 0] }} transition={{ duration: 3 + i * 0.8, repeat: Infinity, ease: 'easeInOut', delay: i * 0.6 }} />
          )}
        </g>
      ))}
      {customers.map((c) => {
        const lane = lanes[c % 3]
        return reduce ? (
          <circle key={c} cx={40 + c * 34} cy="130" r="10" fill={c % 2 ? a : b} />
        ) : (
          <motion.circle key={c} r="10" fill={c % 2 ? a : b}
            initial={{ cx: 20, cy: 130, opacity: 0 }}
            animate={{ cx: [20, 120, 225, 262], cy: [130, 130, 130, lane], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 6, delay: c, repeat: Infinity, ease: 'linear', times: [0, 0.45, 0.85, 1] }} />
        )
      })}
      <text x="20" y="182" fontSize="11" fill="#DCE6EA" opacity=".55">first in → first out</text>
    </svg>
  )
}

export default function ProjectVisual({ type, accent = ['#4C8C89', '#64B5E8'] }) {
  if (type === 'queue') return <Queue accent={accent} />
  return null
}
