import { GraduationCap, Users } from 'lucide-react'
import { education, leadership } from '../data/content'
import Reveal from './ui/Reveal'
import SectionHeader from './ui/SectionHeader'

const DEGREE_START = new Date('2023-09-01')
const DEGREE_END = new Date('2027-06-30')

/** Percentage of the degree completed today, clamped to 0–100. */
function degreeProgress() {
  const pct = ((Date.now() - DEGREE_START) / (DEGREE_END - DEGREE_START)) * 100
  return Math.round(Math.min(100, Math.max(0, pct)))
}

export default function EducationLeadership() {
  return (
    <section id="education" aria-labelledby="education-title" className="py-24 md:py-32">
      <div className="container-page">
        <SectionHeader id="education-title" index="06" eyebrow="Education & Leadership" title="Learning, leading, organising." />

        <div className="mt-14 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal as="article" className="surface relative flex flex-col overflow-hidden p-7 sm:p-8">
            <div className="flex items-center gap-3 text-fg-subtle">
              <GraduationCap className="size-5" aria-hidden="true" />
              <span className="eyebrow">Education</span>
            </div>
            <h3 className="mt-8 font-display text-2xl font-semibold tracking-[-0.03em] text-fg">{education.degree}</h3>
            <p className="mt-2 text-fg-muted">{education.school}</p>
            <p className="text-fg-muted">{education.city}, Pakistan</p>
            <div className="mt-auto pt-10">
              <div className="flex items-center justify-between font-mono text-xs text-fg-subtle">
                <span>Sep 2023</span>
                <span>Jun 2027</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                <div className="h-full rounded-full bg-signal" style={{ width: `${degreeProgress()}%` }} />
              </div>
              <p className="mt-3 text-sm text-fg-subtle">{education.period}</p>
            </div>
          </Reveal>

          <Reveal as="article" delay={0.08} className="surface p-7 sm:p-8">
            <div className="flex items-center gap-3 text-fg-subtle">
              <Users className="size-5" aria-hidden="true" />
              <span className="eyebrow">Leadership & Activities</span>
            </div>
            <ul className="mt-6 divide-y divide-white/[0.06]">
              {leadership.map((item) => (
                <li key={item.org} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4">
                  <span className="font-medium text-fg">{item.org}</span>
                  <span className="text-sm text-fg-muted">{item.role}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
