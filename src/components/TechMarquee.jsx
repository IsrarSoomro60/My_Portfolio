import { marqueeItems } from '../data/content'

/** Slow, edge-faded tech ticker between the hero and About. */
export default function TechMarquee() {
  const items = [...marqueeItems, ...marqueeItems]
  return (
    <div
      className="relative overflow-hidden border-y border-white/[0.06] py-5"
      style={{ maskImage: 'linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)' }}
      aria-label="Technologies I work with"
    >
      <ul className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
        {items.map((item, i) => (
          <li
            key={i}
            aria-hidden={i >= marqueeItems.length ? 'true' : undefined}
            className="flex items-center gap-10 font-display text-lg font-medium tracking-tight whitespace-nowrap text-fg-subtle"
          >
            {item}
            <span className="size-1 rounded-full bg-white/20" aria-hidden="true" />
          </li>
        ))}
      </ul>
    </div>
  )
}
