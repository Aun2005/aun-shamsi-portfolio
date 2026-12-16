import { navLinks, profile } from '../data/content'
import { ExternalLink, GitHubIcon, LinkedInIcon } from './ui'

export default function Footer() {
  return (
    <footer className="border-t border-ivory/10 bg-[#0C1A24] text-ivory/70">
      <div className="container-site flex flex-col gap-8 py-12 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-ivory/10 text-sm font-semibold text-ivory">{profile.initials}</span>
          <div>
            <p className="font-medium text-ivory">Designed &amp; Built by <span className="text-sage">Aun Shamsi</span></p>
            <p className="text-sm">© {new Date().getFullYear()} Aun Shamsi. All rights reserved.</p>
          </div>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {navLinks.map((l) => <li key={l.id}><a href={`#${l.id}`} className="hover:text-sage">{l.label}</a></li>)}
          </ul>
        </nav>
        <div className="flex gap-2">
          <ExternalLink href={profile.github} label="GitHub profile" className="grid h-11 w-11 place-items-center rounded-full border border-ivory/15 transition hover:border-teal hover:text-sage"><GitHubIcon /></ExternalLink>
          <ExternalLink href={profile.linkedin} label="LinkedIn profile" className="grid h-11 w-11 place-items-center rounded-full border border-ivory/15 transition hover:border-teal hover:text-sage"><LinkedInIcon /></ExternalLink>
        </div>
      </div>
    </footer>
  )
}
