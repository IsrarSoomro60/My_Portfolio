import { ArrowUpRight, Award, Trophy } from 'lucide-react'
import { certifications, highlightAchievement } from '../data/content'
import Reveal from './ui/Reveal'
import SectionHeader from './ui/SectionHeader'

function CertCard({ cert, delay }) {
  const Tag = cert.url ? 'a' : 'div'
  const linkProps = cert.url ? { href: cert.url, target: '_blank', rel: 'noreferrer' } : {}
  return (
    <Reveal as="li" delay={delay}>
      <Tag {...linkProps} className="surface surface-hover group flex h-full items-start gap-4 p-5">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/[0.05] ring-1 ring-white/[0.07] ring-inset">
          <Award className="size-[18px] text-fg-muted transition-colors group-hover:text-signal" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[0.68rem] tracking-wide text-fg-subtle uppercase">{cert.issuer}</p>
          <p className="mt-1.5 text-[0.95rem] leading-snug font-medium text-fg">{cert.name}</p>
        </div>
        {cert.url && <ArrowUpRight className="size-4 shrink-0 text-fg-subtle" aria-hidden="true" />}
      </Tag>
    </Reveal>
  )
}

export default function Achievements() {
  return (
    <section id="achievements" aria-labelledby="achievements-title" className="py-24 md:py-32">
      <div className="container-page">
        <SectionHeader
          id="achievements-title"
          index="05"
          eyebrow="Achievements & Certifications"
          title="Recognition and continuous learning."
          align="split"
          lede="Competing, certifying and learning in public — from NASA’s global hackathon to structured programs in Python, data science and AI."
        />

        <Reveal className="surface relative mt-14 overflow-hidden p-7 sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-40 -right-20 size-[480px] rounded-full bg-[radial-gradient(closest-side,rgb(243_185_95/0.13),transparent)]"
          />
          <div className="relative grid items-center gap-8 md:grid-cols-[auto_1fr_auto]">
            <span className="grid size-16 place-items-center rounded-2xl bg-amber/12 ring-1 ring-amber/20 ring-inset">
              <Trophy className="size-7 text-amber" aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono text-xs tracking-[0.16em] text-amber uppercase">{highlightAchievement.result}</p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.03em] text-fg sm:text-3xl">
                {highlightAchievement.title}
              </h3>
              <p className="mt-3 max-w-2xl leading-relaxed text-fg-muted">{highlightAchievement.description}</p>
            </div>
            <a href="#crop-watch-title" className="btn-secondary justify-self-start md:justify-self-end">
              View project <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((c, i) => (
            <CertCard key={c.name} cert={c} delay={0.04 * (i % 4)} />
          ))}
        </ul>
      </div>
    </section>
  )
}
