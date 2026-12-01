import Reveal from './Reveal'

/**
 * Consistent section heading: numbered mono eyebrow, title, optional lede.
 * `align="split"` puts the lede to the right on large screens.
 */
export default function SectionHeader({ index, eyebrow, title, lede, align = 'left', id }) {
  const split = align === 'split'
  return (
    <div className={split ? 'grid gap-6 md:grid-cols-[1.1fr_1fr] md:items-end' : 'max-w-2xl'}>
      <Reveal>
        <p className="eyebrow mb-4 flex items-center gap-3">
          <span className="text-signal">{index}</span>
          <span className="h-px w-8 bg-white/15" aria-hidden="true" />
          {eyebrow}
        </p>
        <h2 id={id} className="section-title">
          {title}
        </h2>
      </Reveal>
      {lede && (
        <Reveal delay={0.08}>
          <p className={`text-base leading-relaxed text-fg-muted md:text-lg ${split ? '' : 'mt-5'}`}>{lede}</p>
        </Reveal>
      )}
    </div>
  )
}
