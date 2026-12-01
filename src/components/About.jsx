import { Download } from 'lucide-react'
import { about, profile } from '../data/content'
import Reveal from './ui/Reveal'
import SectionHeader from './ui/SectionHeader'

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-24 md:py-32">
      <div className="container-page">
        <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div>
            <SectionHeader id="about-title" index="01" eyebrow="About" title="Engineer first. Curious always." />
            <div className="mt-8 space-y-5 text-base leading-relaxed text-fg-muted md:text-lg">
              {about.paragraphs.map((p, i) => (
                <Reveal key={i} delay={0.06 * i}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.15}>
              <a href={profile.resume} download className="btn-secondary mt-9">
                <Download className="size-4" aria-hidden="true" /> Download résumé
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="surface self-start p-2">
            <dl className="divide-y divide-white/[0.06]">
              {about.facts.map((f) => (
                <div key={f.label} className="flex items-baseline justify-between gap-6 px-5 py-4">
                  <dt className="eyebrow !tracking-[0.14em]">{f.label}</dt>
                  <dd className="text-right text-sm text-fg">{f.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {about.stats.map((s) => (
                <div key={s.label} className="rounded-xl bg-white/[0.025] px-5 py-5 ring-1 ring-white/[0.05] ring-inset">
                  <p className="font-display text-3xl font-semibold tracking-[-0.04em] text-fg">{s.value}</p>
                  <p className="mt-1 text-xs text-fg-subtle">{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
