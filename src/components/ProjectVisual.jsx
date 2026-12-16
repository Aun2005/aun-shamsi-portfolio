// Small abstract illustrations, one per project, all in the site palette.
const T = '#5FA39F', S = '#A8C3B0', D = '#91AFC5', N = '#DCE6EA', P = '#24404F'

function Rag() {
  return (
    <svg viewBox="0 0 520 300" className="h-full w-full" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${40 + i * 14} ${60 + i * 14})`}>
          <rect width="110" height="140" rx="12" fill={P} stroke={N} strokeOpacity=".1" />
          {[0, 1, 2, 3, 4].map((l) => <rect key={l} x="16" y={22 + l * 20} width={l === 4 ? 46 : 78} height="7" rx="3.5" fill={l === 1 ? S : D} opacity={i === 2 ? 0.9 : 0.35} />)}
        </g>
      ))}
      <path d="M210 160 C 250 160, 250 110, 290 110" fill="none" stroke={T} strokeWidth="1.6" strokeDasharray="4 5" />
      <path d="M210 160 C 250 160, 250 210, 290 210" fill="none" stroke={T} strokeWidth="1.6" strokeDasharray="4 5" />
      <g transform="translate(290 70)">
        <rect width="80" height="180" rx="14" fill={P} stroke={N} strokeOpacity=".1" />
        {Array.from({ length: 18 }).map((_, k) => (
          <circle key={k} cx={20 + (k % 3) * 20} cy={26 + Math.floor(k / 3) * 26} r="5" fill={[T, S, D][(k * 7) % 3]} opacity={k === 4 || k === 10 ? 1 : 0.35} />
        ))}
      </g>
      <path d="M370 160 L 410 160" stroke={T} strokeWidth="1.6" />
      <g transform="translate(410 115)">
        <rect width="80" height="90" rx="14" fill={T} />
        <rect x="14" y="20" width="52" height="7" rx="3.5" fill="#fff" opacity=".9" />
        <rect x="14" y="38" width="40" height="7" rx="3.5" fill="#fff" opacity=".6" />
        <rect x="14" y="56" width="46" height="7" rx="3.5" fill="#fff" opacity=".6" />
      </g>
    </svg>
  )
}

function Agents() {
  const pts = [[60, 60], [150, 40], [240, 64], [100, 130], [200, 130], [60, 190], [150, 210], [240, 190]]
  return (
    <svg viewBox="0 0 300 250" className="h-full w-full" aria-hidden="true">
      {pts.map((p, i) => pts.slice(i + 1, i + 3).map((q, j) => (
        <line key={`${i}${j}`} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={N} strokeOpacity=".12" />
      )))}
      {pts.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="15" fill={P} stroke={[T, D, S][i % 3]} strokeWidth="1.5" />
          <text x={x} y={y + 4} textAnchor="middle" fontSize="11" fontWeight="600" fill={N} opacity=".7">{i + 1}</text>
        </g>
      ))}
    </svg>
  )
}

function Doc() {
  return (
    <svg viewBox="0 0 300 250" className="h-full w-full" aria-hidden="true">
      <rect x="70" y="30" width="110" height="190" rx="10" fill={P} stroke={N} strokeOpacity=".1" />
      {[0, 1, 2, 3, 4, 5, 6].map((l) => <rect key={l} x="86" y={52 + l * 22} width={l % 3 === 0 ? 60 : 78} height="6" rx="3" fill={l === 2 ? T : D} opacity={l === 2 ? 0.9 : 0.35} />)}
      <rect x="62" y="96" width="126" height="22" rx="4" fill={T} opacity=".08" stroke={T} strokeOpacity=".5" strokeDasharray="3 3" />
      <path d="M188 107 H 210" stroke={T} strokeWidth="1.5" />
      <rect x="210" y="86" width="60" height="42" rx="10" fill={P} stroke={S} strokeWidth="1.5" />
      <text x="240" y="112" textAnchor="middle" fontSize="12" fontWeight="600" fill={T}>0.92</text>
    </svg>
  )
}

function Tree() {
  const n = [[150, 40], [90, 105], [210, 105], [55, 175], [125, 175], [180, 175], [245, 175]]
  const e = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]]
  const words = ['m', 'f', 's', 'b', 'j', 'p', 'w']
  return (
    <svg viewBox="0 0 300 220" className="h-full w-full" aria-hidden="true">
      {e.map(([a, b]) => <line key={`${a}${b}`} x1={n[a][0]} y1={n[a][1]} x2={n[b][0]} y2={n[b][1]} stroke={N} strokeOpacity=".15" />)}
      {n.map(([x, y], i) => (
        <g key={i}>
          <rect x={x - 22} y={y - 14} width="44" height="28" rx="8" fill={i === 4 ? T : P} stroke={i === 4 ? T : D} />
          <text x={x} y={y + 4} textAnchor="middle" fontSize="12" fontWeight="600" fill={i === 4 ? '#fff' : N} opacity={i === 4 ? 1 : 0.7}>{words[i]}</text>
        </g>
      ))}
    </svg>
  )
}

function Queue() {
  return (
    <svg viewBox="0 0 300 220" className="h-full w-full" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(225 ${40 + i * 55})`}>
          <rect width="50" height="36" rx="9" fill={P} stroke={T} strokeWidth="1.5" />
          <text x="25" y="23" textAnchor="middle" fontSize="12" fontWeight="600" fill={T}>{'ABC'[i]}</text>
        </g>
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx={40 + i * 34} cy="113" r="12" fill={[D, S, D, S, T][i]} opacity={0.45 + i * 0.12} />
      ))}
      <path d="M200 113 L 222 58 M200 113 L 222 113 M200 113 L 222 168" stroke={N} strokeOpacity=".2" />
      <path d="M30 145 H 200" stroke={N} strokeOpacity=".15" strokeDasharray="3 4" />
      <text x="30" y="165" fontSize="10" fill={N} opacity=".45">first in → first out</text>
    </svg>
  )
}

function Fitness() {
  return (
    <svg viewBox="0 0 300 220" className="h-full w-full" aria-hidden="true">
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const h = [50, 80, 64, 104, 90, 126, 116][i]
        return <rect key={i} x={50 + i * 30} y={180 - h} width="18" rx="6" height={h} fill={i === 5 ? T : S} opacity={i === 5 ? 1 : 0.55} />
      })}
      <path d="M40 120 C 90 120, 110 70, 150 80 S 220 40, 260 46" fill="none" stroke={D} strokeWidth="2" />
      <line x1="40" y1="180" x2="270" y2="180" stroke={N} strokeOpacity=".15" />
    </svg>
  )
}

const map = { rag: Rag, agents: Agents, document: Doc, tree: Tree, queue: Queue, fitness: Fitness }
export default function ProjectVisual({ type }) {
  const V = map[type] || Doc
  return <V />
}
