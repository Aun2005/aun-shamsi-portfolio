import { useEffect, useState } from 'react'
import { ArrowUpRight, FolderGit2, LoaderCircle } from 'lucide-react'
import { profile } from '../data/content'
import { GitHubIcon, Reveal, SectionHeader } from './ui'

const CACHE_KEY = 'gh-cache-v1'
const CACHE_MS = 30 * 60 * 1000

async function loadGitHub(user) {
  try {
    const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null')
    if (cached && Date.now() - cached.t < CACHE_MS) return cached.data
  } catch { /* storage unavailable — just fetch */ }

  const [u, r] = await Promise.all([
    fetch(`https://api.github.com/users/${user}`),
    fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`),
  ])
  if (!u.ok || !r.ok) {
    const limited = u.status === 403 || u.status === 429 || r.status === 403 || r.status === 429
    throw new Error(limited ? 'rate-limit' : 'unavailable')
  }
  const userData = await u.json()
  const repos = (await r.json()).filter((x) => !x.fork)
  const data = { publicRepos: userData.public_repos, repos }
  try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), data })) } catch { /* ignore */ }
  return data
}

export default function GitHubActivity() {
  const [state, setState] = useState({ status: 'loading' })

  useEffect(() => {
    let alive = true
    loadGitHub(profile.githubUser)
      .then((data) => alive && setState({ status: 'ok', data }))
      .catch((err) => alive && setState({ status: 'error', reason: err.message }))
    return () => { alive = false }
  }, [])

  const languages = state.status === 'ok'
    ? [...new Set(state.data.repos.map((r) => r.language).filter(Boolean))]
    : []

  return (
    <section id="github" className="section bg-ink-2">
      <div className="container-site">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader eyebrow="Open source" title="On GitHub" text="Live data from my public GitHub profile." />
          <Reveal>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <GitHubIcon className="h-4 w-4" /> Explore My GitHub <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>

        <div className="mt-10" aria-live="polite">
          {state.status === 'loading' && (
            <p className="flex items-center gap-2 text-ivory/60"><LoaderCircle className="h-4 w-4 animate-spin" /> Loading GitHub data…</p>
          )}

          {state.status === 'error' && (
            <div className="card flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-ivory/60">
                {state.reason === 'rate-limit'
                  ? 'GitHub’s API limit has been reached for now, so live repository data can’t be shown.'
                  : 'Live repository data couldn’t be loaded right now.'}{' '}
                You can browse everything directly on GitHub.
              </p>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-ghost shrink-0">
                github.com/{profile.githubUser} <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          )}

          {state.status === 'ok' && (
            <>
              <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
                <p><span className="text-4xl font-semibold tracking-tight text-ivory">{state.data.publicRepos}</span> <span className="text-ivory/60">public repositories</span></p>
                {languages.length > 0 && (
                  <ul className="flex flex-wrap gap-1.5" aria-label="Languages used">
                    {languages.map((l) => <li key={l} className="tag">{l}</li>)}
                  </ul>
                )}
              </div>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {state.data.repos.slice(0, 6).map((r) => (
                  <li key={r.id}>
                    <a href={r.html_url} target="_blank" rel="noopener noreferrer" className="card group flex h-full flex-col p-5 transition hover:-translate-y-1 hover:shadow-lift">
                      <span className="flex items-center gap-2 font-medium text-ivory">
                        <FolderGit2 className="h-4 w-4 text-teal" aria-hidden="true" />
                        <span className="truncate">{r.name}</span>
                        <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-ivory/60 opacity-0 transition group-hover:opacity-100" />
                      </span>
                      <span className="mt-2 line-clamp-2 text-sm text-ivory/60">{r.description || 'No description provided.'}</span>
                      {r.language && <span className="mt-auto pt-4 text-xs font-medium text-sage">{r.language}</span>}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
