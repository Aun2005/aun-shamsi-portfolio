// An endless, slowly scrolling strip of the technologies used across the projects.
const items = [
  ['Python', '#64B5E8'], ['FastAPI', '#34C78A'], ['React', '#64B5E8'], ['Gemini', '#9C8CF5'],
  ['FAISS', '#7FC0BB'], ['RAG', '#F2B84B'], ['AI Agents', '#F0806A'], ['Flutter', '#64B5E8'],
  ['Firebase', '#F2B84B'], ['Supabase', '#34C78A'], ['OpenCV', '#9C8CF5'], ['C#', '#9C8CF5'],
  ['Vite', '#F2B84B'], ['Embeddings', '#7FC0BB'], ['Vector Search', '#F0806A'], ['Java', '#F0806A'],
]

export default function TechMarquee() {
  const row = [...items, ...items]
  return (
    <div className="relative overflow-hidden border-y border-ivory/[0.06] bg-ink py-5 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]" aria-label="Technologies I work with">
      <ul className="flex w-max animate-[marquee_40s_linear_infinite] gap-3 hover:[animation-play-state:paused]">
        {row.map(([t, c], i) => (
          <li key={i} aria-hidden={i >= items.length ? 'true' : undefined}
            className="flex items-center gap-2 whitespace-nowrap rounded-full border border-ivory/10 bg-panel/70 px-4 py-2 text-sm font-medium text-ivory/85">
            <span className="h-2 w-2 rounded-full" style={{ background: c, boxShadow: `0 0 10px ${c}` }} />{t}
          </li>
        ))}
      </ul>
    </div>
  )
}
