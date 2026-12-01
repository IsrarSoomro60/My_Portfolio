import { experience } from '../data/content'
import Reveal from './ui/Reveal'
import SectionHeader from './ui/SectionHeader'

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="py-24 md:py-32">
      <div className="container-page grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeader
            id="experience-title"
            index="04"
            eyebrow="Experience"
            title="Where I’ve built and learned."
            lede="Hands-on roles across backend AI engineering, full-stack development and frontend teams."
          />
        </div>

        <ol className="relative">
          <span aria-hidden="true" className="absolute top-2 bottom-2 left-[7px] w-px bg-gradient-to-b from-signal/50 via-white/10 to-transparent" />
          {experience.map((job, i) => (
            <Reveal as="li" key={job.company} delay={0.06 * i} className="relative pb-10 pl-10 last:pb-0">
              <span
                aria-hidden="true"
                className={`absolute top-1.5 left-0 grid size-[15px] place-items-center rounded-full ${
                  i === 0 ? 'bg-signal/20' : 'bg-white/[0.08]'
                }`}
              >
                <span className={`size-[7px] rounded-full ${i === 0 ? 'bg-signal' : 'bg-white/40'}`} />
              </span>

              <article className="surface surface-hover p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
                  <div>
                    <h3 className="font-display text-xl font-semibold tracking-tight text-fg">{job.role}</h3>
                    <p className="mt-1 text-fg-muted">{job.company}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 font-mono text-xs text-fg-subtle">
                    <span className="rounded-md bg-white/[0.04] px-2 py-1">{job.type}</span>
                    <span className="rounded-md bg-white/[0.04] px-2 py-1">{job.period}</span>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-fg-muted sm:text-[0.95rem]">{job.summary}</p>
                <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Skills used">
                  {job.tags.map((t) => (
                    <li key={t} className="tag">{t}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
