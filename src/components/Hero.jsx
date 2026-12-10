import { useEffect, useRef, useState } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react'
import { ArrowDown, ArrowRight, MapPin } from 'lucide-react'
import { profile } from '../data/content'
import { GitHubIcon, LinkedInIcon } from './ui/BrandIcons'
import TerminalCard from './TerminalCard'

const ease = [0.16, 1, 0.3, 1]
const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease },
})

export default function Hero() {
  const ref = useRef(null)
  const [canHover, setCanHover] = useState(false)

  // Pointer-following spotlight (desktop only).
  const mx = useMotionValue(-400)
  const my = useMotionValue(-400)
  const sx = useSpring(mx, { stiffness: 120, damping: 20 })
  const sy = useSpring(my, { stiffness: 120, damping: 20 })
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${sx}px ${sy}px, rgb(197 242 107 / 0.07), transparent 60%)`

  useEffect(() => {
    setCanHover(window.matchMedia('(hover: hover) and (pointer: fine)').matches)
  }, [])

  const onMove = (e) => {
    if (!canHover || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    mx.set(e.clientX - rect.left)
    my.set(e.clientY - rect.top)
  }

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={onMove}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20 md:pt-32"
    >
      {/* Ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-[620px] w-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(197_242_107/0.09),transparent)] blur-2xl" />
        <div className="absolute top-1/3 -right-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgb(124_196_250/0.07),transparent)] blur-2xl" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink-950" />
      </div>
      {canHover && (
        <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" style={{ background: spotlight }} />
      )}

      <div className="container-page grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        {/* Copy */}
        <div>
          <motion.p {...fadeUp(0.05)} className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="text-fg-muted">{profile.title}</span>
            <span className="h-px w-6 bg-white/15" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-3.5" aria-hidden="true" /> {profile.location}
            </span>
          </motion.p>

          <motion.h1
            id="hero-title"
            {...fadeUp(0.12)}
            className="mt-6 font-display text-[2.6rem] leading-[1.02] font-semibold tracking-[-0.045em] text-fg sm:text-6xl lg:text-[4.5rem]"
          >
            Building intelligent backends{' '}
            <span className="text-fg-subtle">&amp; AI-powered solutions.</span>
          </motion.h1>

          <motion.p {...fadeUp(0.2)} className="mt-7 max-w-xl text-base leading-relaxed text-fg-muted sm:text-lg">
            I’m <span className="text-fg">Israr Ahmed</span> — {profile.intro.charAt(0).toLowerCase() + profile.intro.slice(1)}
          </motion.p>

          <motion.div {...fadeUp(0.28)} className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary group">
              Explore My Work
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            <a href="#contact" className="btn-secondary">
              Let’s Connect
            </a>
            <span className="mx-1 hidden h-6 w-px bg-white/10 sm:block" aria-hidden="true" />
            <a href={profile.socials.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub profile">
              <GitHubIcon className="size-[18px]" />
            </a>
            <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn profile">
              <LinkedInIcon className="size-[17px]" />
            </a>
          </motion.div>

          <motion.dl {...fadeUp(0.36)} className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-white/[0.07] pt-6">
            {[
              ['Python', 'Primary language'],
              ['Django · FastAPI', 'Backend stack'],
              ['Agents · RAG', 'AI focus'],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="font-display text-sm font-semibold tracking-tight text-fg sm:text-base">{value}</dd>
                <dd className="mt-1 text-xs text-fg-subtle">{label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Portrait + terminal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.15, ease }}
          className="relative mx-auto w-full max-w-[420px] lg:mr-0"
        >
          <div className="surface relative overflow-hidden rounded-[28px] p-2">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-ink-800">
              <img
                src={profile.photo.large}
                srcSet={`${profile.photo.small} 480w, ${profile.photo.large} 800w`}
                sizes="(min-width: 1024px) 420px, 90vw"
                alt="Portrait of Israr Ahmed"
                width="800"
                height="1000"
                fetchpriority="high"
                className="size-full object-cover object-[50%_30%]"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink-950/90 via-ink-950/30 to-transparent" />
              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                <div>
                  <p className="font-display text-lg font-semibold tracking-tight text-white">{profile.name}</p>
                  <p className="text-xs text-white/70">Python · Django · FastAPI · AI</p>
                </div>
                <span className="glass inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-1.5 text-[0.7rem] font-medium text-fg">
                  <span className="size-1.5 rounded-full bg-signal" aria-hidden="true" />
                  Open to work
                </span>
              </div>
            </div>
          </div>

          <TerminalCard className="absolute -bottom-10 -left-4 w-[290px] sm:-left-16 sm:w-[320px]" />
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs text-fg-subtle transition-colors hover:text-fg md:flex"
      >
        <ArrowDown className="size-3.5 animate-bounce" aria-hidden="true" /> Scroll
      </a>
    </section>
  )
}
