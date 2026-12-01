import { ArrowUp } from 'lucide-react'
import { profile } from '../data/content'
import { GitHubIcon, LinkedInIcon } from './ui/BrandIcons'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-white/[0.06] py-10">
      <div className="container-page flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-lg font-semibold tracking-tight text-fg">{profile.name}</p>
          <p className="mt-1 text-sm text-fg-subtle">Backend AI Engineer | Python Developer</p>
        </div>

        <div className="flex items-center gap-2">
          <a href={profile.socials.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub profile">
            <GitHubIcon className="size-4" />
          </a>
          <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn profile">
            <LinkedInIcon className="size-4" />
          </a>
          <a href="#top" className="icon-btn" aria-label="Back to top">
            <ArrowUp className="size-4" />
          </a>
        </div>
      </div>
      <div className="container-page mt-8 flex flex-col justify-between gap-2 text-xs text-fg-subtle sm:flex-row">
        <p>© {year} {profile.name}. All rights reserved.</p>
        <p>Designed & built with React and Tailwind CSS.</p>
      </div>
    </footer>
  )
}
