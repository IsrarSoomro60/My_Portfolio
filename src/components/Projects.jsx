import { ArrowUpRight, Lock, Trophy } from 'lucide-react'
import { projects } from '../data/content'
import { GitHubIcon } from './ui/BrandIcons'
import Reveal from './ui/Reveal'
import SectionHeader from './ui/SectionHeader'
import ProjectVisual from './ProjectVisual'

function ProjectLinks({ project }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {project.demo && (
        <a href={project.demo} target="_blank" rel="noreferrer" className="btn-primary !px-4 !py-2.5">
          Live demo <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      )}
      {project.repo && (
        <a
          href={project.repo}
          target="_blank"
          rel="noreferrer"
          className="btn-secondary !px-4 !py-2.5"
          aria-label={`${project.title} source code on GitHub`}
        >
          <GitHubIcon className="size-4" /> Source
        </a>
      )}
      {!project.repo && !project.demo && project.note && (
        <span className="inline-flex items-center gap-2 rounded-full px-1 py-2.5 text-sm text-fg-subtle">
          <Lock className="size-3.5" aria-hidden="true" /> {project.note}
        </span>
      )}
    </div>
  )
}

function FeaturedProject({ project }) {
  return (
    <Reveal as="article" className="surface relative overflow-hidden p-2" aria-labelledby={`${project.id}-title`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-24 size-96 rounded-full bg-[radial-gradient(closest-side,rgb(243_185_95/0.10),transparent)]"
      />
      <div className="grid gap-2 lg:grid-cols-[1fr_1.05fr]">
        <div className="relative flex flex-col p-5 sm:p-7">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-amber/12 px-3 py-1.5 text-xs font-semibold text-amber">
              <Trophy className="size-3.5" aria-hidden="true" /> {project.award}
            </span>
            <span className="font-mono text-xs text-fg-subtle">{project.subtitle}</span>
          </div>

          <h3 id={`${project.id}-title`} className="mt-6 font-display text-3xl font-semibold tracking-[-0.035em] text-fg sm:text-4xl">
            {project.title}
          </h3>
          <p className="mt-4 leading-relaxed text-fg-muted">{project.description}</p>

          <ul className="mt-6 space-y-2.5">
            {project.highlights.map((h) => (
              <li key={h} className="flex items-center gap-3 text-sm text-fg">
                <span className="size-1.5 rounded-full bg-signal" aria-hidden="true" />
                {h}
              </li>
            ))}
          </ul>

          <ul className="mt-7 flex flex-wrap gap-2" aria-label="Tech stack">
            {project.stack.map((t) => (
              <li key={t} className="tag">{t}</li>
            ))}
          </ul>

          <div className="mt-auto pt-8">
            <ProjectLinks project={project} />
          </div>
        </div>
        <ProjectVisual type={project.visual} />
      </div>
    </Reveal>
  )
}

function ProjectCard({ project, delay }) {
  return (
    <Reveal
      as="article"
      delay={delay}
      className="surface surface-hover flex flex-col p-2"
      aria-labelledby={`${project.id}-title`}
    >
      <ProjectVisual type={project.visual} />
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="font-mono text-xs text-fg-subtle">{project.subtitle}</p>
        <h3 id={`${project.id}-title`} className="mt-2 font-display text-xl font-semibold tracking-tight text-fg">
          {project.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-fg-muted">{project.description}</p>
        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
          {project.stack.map((t) => (
            <li key={t} className="tag">{t}</li>
          ))}
        </ul>
        <div className="mt-auto pt-6">
          <ProjectLinks project={project} />
        </div>
      </div>
    </Reveal>
  )
}

export default function Projects() {
  const [featured, ...rest] = projects
  return (
    <section id="projects" aria-labelledby="projects-title" className="py-24 md:py-32">
      <div className="container-page">
        <SectionHeader
          id="projects-title"
          index="03"
          eyebrow="Selected work"
          title="Projects that ship real systems."
          lede="From award-winning AI advisory tools to production-style APIs — each one built around a real problem and a clean backend."
          align="split"
        />

        <div className="mt-14 space-y-4">
          <FeaturedProject project={featured} />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((p, i) => (
              <ProjectCard key={p.id} project={p} delay={0.06 * i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
