import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

// Types and erases each role in turn. Screen readers get the full title once.
export default function RoleTyper({ roles }) {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  const [n, setN] = useState(0)
  const [del, setDel] = useState(false)

  useEffect(() => {
    if (reduce) return
    const word = roles[i]
    let t
    if (!del && n < word.length) t = setTimeout(() => setN(n + 1), 55)
    else if (!del && n === word.length) t = setTimeout(() => setDel(true), 1800)
    else if (del && n > 0) t = setTimeout(() => setN(n - 1), 28)
    else { setDel(false); setI((i + 1) % roles.length) }
    return () => clearTimeout(t)
  }, [n, del, i, roles, reduce])

  return (
    <span>
      <span className="sr-only">{roles.join(' | ')}</span>
      <span aria-hidden="true">
        {reduce ? roles[0] : roles[i].slice(0, n)}
        <span className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[3px] animate-pulse bg-teal-light" />
      </span>
    </span>
  )
}
