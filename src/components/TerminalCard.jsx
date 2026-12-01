import { useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'

/**
 * A small "live API call" card that types out a request and streams a JSON
 * response line by line — a visual nod to backend + AI work.
 */
const lines = [
  { t: 'cmd', text: 'POST /v1/agent/ask' },
  { t: 'dim', text: '{ "query": "Who is Israr?" }' },
  { t: 'ok', text: '200 OK · 142 ms' },
  { t: 'json', k: 'role', v: '"Backend AI Engineer"' },
  { t: 'json', k: 'stack', v: '["Python", "Django", "FastAPI"]' },
  { t: 'json', k: 'building', v: '"AI agents & REST APIs"' },
  { t: 'json', k: 'status', v: '"open_to_work"', last: true },
]

export default function TerminalCard({ className = '' }) {
  const reduce = useReducedMotion()
  const [count, setCount] = useState(reduce ? lines.length : 0)

  useEffect(() => {
    if (reduce) return
    if (count >= lines.length) {
      const reset = setTimeout(() => setCount(0), 6000)
      return () => clearTimeout(reset)
    }
    const next = setTimeout(() => setCount((c) => c + 1), count === 0 ? 900 : count === 2 ? 700 : 380)
    return () => clearTimeout(next)
  }, [count, reduce])

  const jsonStarted = count > 3

  return (
    <div className={`glass rounded-2xl p-4 font-mono text-[0.7rem] leading-relaxed sm:text-xs ${className}`} aria-hidden="true">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
        </div>
        <span className="text-[0.65rem] text-fg-subtle">agent.api</span>
      </div>

      <div className="min-h-[148px] space-y-0.5 text-fg-muted">
        {lines.slice(0, Math.min(count, 3)).map((l, i) => (
          <p key={i} className={l.t === 'cmd' ? 'text-fg' : l.t === 'ok' ? 'text-signal' : 'text-fg-subtle'}>
            {l.t === 'cmd' && <span className="mr-2 text-signal">›</span>}
            {l.t === 'ok' && <span className="mr-2">←</span>}
            {l.text}
          </p>
        ))}
        {jsonStarted && (
          <div className="pt-1">
            <p>{'{'}</p>
            {lines.slice(3, count).map((l) => (
              <p key={l.k} className="pl-3">
                <span className="text-sky">"{l.k}"</span>: <span className="text-amber">{l.v}</span>
                {!l.last && ','}
              </p>
            ))}
            {count >= lines.length && <p>{'}'}</p>}
          </div>
        )}
        {count < lines.length && <span className="inline-block h-3.5 w-1.5 animate-blink bg-signal align-middle" />}
      </div>
    </div>
  )
}
