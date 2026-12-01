import { BrainCircuit, LayoutTemplate, Server, Wrench } from 'lucide-react'
import { skillGroups } from '../data/content'
import Reveal from './ui/Reveal'
import SectionHeader from './ui/SectionHeader'

const icons = { server: Server, brain: BrainCircuit, layout: LayoutTemplate, wrench: Wrench }

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="py-24 md:py-32">
      <div className="container-page">
        <SectionHeader
          id="skills-title"
          index="02"
          eyebrow="Skills"
          title="A backend core, with AI on top."
          lede="The tools I reach for to design APIs, model data, build intelligent features and ship them reliably."
          align="split"
        />

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {skillGroups.map((group, i) => {
            const Icon = icons[group.icon]
            const primary = i < 2
            return (
              <Reveal key={group.id} delay={0.06 * i} className="surface surface-hover group relative overflow-hidden p-6 sm:p-8">
                {primary && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-[radial-gradient(closest-side,rgb(197_242_107/0.08),transparent)] opacity-60 transition-opacity duration-500 group-hover:opacity-100"
                  />
                )}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span className="grid size-11 place-items-center rounded-xl bg-white/[0.05] ring-1 ring-white/[0.08] ring-inset">
                      <Icon className={`size-5 ${primary ? 'text-signal' : 'text-fg-muted'}`} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold tracking-tight text-fg">{group.title}</h3>
                      <p className="mt-0.5 text-sm text-fg-subtle">{group.blurb}</p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-fg-subtle">{String(group.skills.length).padStart(2, '0')}</span>
                </div>

                <ul className="mt-7 flex flex-wrap gap-2">
                  {group.skills.map((s) => (
                    <li
                      key={s}
                      className="rounded-lg bg-white/[0.035] px-3 py-1.5 text-sm text-fg-muted ring-1 ring-white/[0.06] transition-colors duration-300 ring-inset hover:bg-white/[0.07] hover:text-fg"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
