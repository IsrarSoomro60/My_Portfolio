/**
 * Lightweight, code-drawn illustrations for project cards.
 * No image downloads — they scale crisply and match the design system.
 */

function Frame({ children, className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden rounded-xl bg-ink-950/70 ring-1 ring-white/[0.06] ring-inset ${className}`}
    >
      {children}
    </div>
  )
}

function CropVisual() {
  const metrics = [
    ['Water use', 62, 81],
    ['Soil health', 74, 58],
    ['Income', 66, 70],
    ['Climate risk', 41, 28],
  ]
  return (
    <Frame className="h-full min-h-[260px]">
      {/* Field plots */}
      <svg className="absolute inset-0 size-full" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="rows-a" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
            <rect width="8" height="8" fill="#16200c" />
            <rect width="3" height="8" fill="#2a3d14" />
          </pattern>
          <pattern id="rows-b" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)">
            <rect width="7" height="7" fill="#1c1a10" />
            <rect width="2.5" height="7" fill="#3b3417" />
          </pattern>
          <pattern id="rows-c" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(62)">
            <rect width="9" height="9" fill="#101b14" />
            <rect width="3" height="9" fill="#1f3524" />
          </pattern>
        </defs>
        <path d="M0 0 H190 L160 140 H0Z" fill="url(#rows-a)" />
        <path d="M196 0 H400 V110 L168 150Z" fill="url(#rows-c)" />
        <path d="M0 148 H156 L132 300 H0Z" fill="url(#rows-b)" />
        <path d="M164 156 L400 116 V300 H140Z" fill="url(#rows-a)" opacity="0.8" />
        <path d="M0 144 L160 146 L400 112" stroke="#0a0b0d" strokeWidth="5" fill="none" />
        <path d="M193 0 L164 150 L137 300" stroke="#0a0b0d" strokeWidth="5" fill="none" />
        <circle cx="250" cy="196" r="34" fill="none" stroke="#c5f26b" strokeOpacity="0.35" strokeDasharray="3 5" />
        <circle cx="250" cy="196" r="5" fill="#c5f26b" />
      </svg>
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent" />

      {/* Comparison panel */}
      <div className="glass absolute right-3 bottom-3 left-3 rounded-xl p-4 sm:left-auto sm:w-64">
        <div className="mb-3 flex items-center justify-between font-mono text-[0.65rem] text-fg-subtle">
          <span>Rotation compare</span>
          <span className="flex gap-3">
            <span className="flex items-center gap-1"><i className="size-1.5 rounded-full bg-white/40" />Current</span>
            <span className="flex items-center gap-1"><i className="size-1.5 rounded-full bg-signal" />Alt. B</span>
          </span>
        </div>
        <ul className="space-y-2.5">
          {metrics.map(([label, a, b]) => (
            <li key={label}>
              <p className="mb-1 text-[0.68rem] text-fg-muted">{label}</p>
              <div className="space-y-1">
                <div className="h-1 rounded-full bg-white/[0.06]"><div className="h-full rounded-full bg-white/35" style={{ width: `${a}%` }} /></div>
                <div className="h-1 rounded-full bg-white/[0.06]"><div className="h-full rounded-full bg-signal" style={{ width: `${b}%` }} /></div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="glass absolute top-3 left-3 rounded-lg px-3 py-2 font-mono text-[0.65rem] text-fg-muted">
        <span className="text-fg">Multan, PK</span> · NASA POWER
      </div>
    </Frame>
  )
}

function VoiceVisual() {
  const bars = [0.4, 0.7, 1, 0.6, 0.85, 0.5, 0.95, 0.65, 0.8, 0.45, 0.9, 0.55, 0.75, 0.4, 0.6]
  return (
    <Frame className="flex h-48 flex-col justify-between p-4">
      <div className="space-y-2 text-[0.7rem]">
        <p className="w-fit max-w-[75%] rounded-2xl rounded-bl-sm bg-white/[0.06] px-3 py-1.5 text-fg-muted">Do you offer weekend appointments?</p>
        <p className="ml-auto w-fit max-w-[75%] rounded-2xl rounded-br-sm bg-signal/15 px-3 py-1.5 text-fg">Yes — Saturdays 10–4. Shall I book you in?</p>
      </div>
      <div className="flex items-center gap-3">
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-signal/15">
          <span className="size-2 rounded-full bg-signal" />
        </span>
        <div className="flex h-8 flex-1 items-center gap-[3px]">
          {bars.map((h, i) => (
            <span
              key={i}
              className="w-full origin-center animate-wave rounded-full bg-white/30"
              style={{ height: `${h * 100}%`, animationDelay: `${i * 0.08}s` }}
            />
          ))}
        </div>
        <span className="font-mono text-[0.65rem] text-fg-subtle">00:42</span>
      </div>
    </Frame>
  )
}

function WebhookVisual() {
  const rows = [
    ['order.created', 'PROCESSED', 'text-signal'],
    ['payment.failed', 'RETRY 2/5', 'text-amber'],
    ['user.updated', 'PROCESSED', 'text-signal'],
    ['order.created', 'DUPLICATE', 'text-fg-subtle'],
  ]
  return (
    <Frame className="h-48 p-4 font-mono text-[0.68rem]">
      <div className="mb-3 flex justify-between text-fg-subtle">
        <span>event</span>
        <span>status</span>
      </div>
      <ul className="space-y-2">
        {rows.map(([evt, status, color], i) => (
          <li key={i} className="flex items-center justify-between rounded-md bg-white/[0.03] px-2.5 py-1.5">
            <span className="text-fg-muted">
              <span className="mr-2 text-fg-subtle">#{1042 + i}</span>
              {evt}
            </span>
            <span className={color}>{status}</span>
          </li>
        ))}
      </ul>
    </Frame>
  )
}

function ApiVisual() {
  const routes = [
    ['POST', '/api/auth/token/', 'text-signal'],
    ['GET', '/api/products/?search=', 'text-sky'],
    ['POST', '/api/cart/items/', 'text-signal'],
    ['POST', '/api/orders/checkout/', 'text-signal'],
    ['PATCH', '/api/orders/{id}/status/', 'text-amber'],
  ]
  return (
    <Frame className="h-48 p-4 font-mono text-[0.68rem]">
      <ul className="space-y-2">
        {routes.map(([m, path, color]) => (
          <li key={path} className="flex items-center gap-3">
            <span className={`w-11 shrink-0 ${color}`}>{m}</span>
            <span className="truncate text-fg-muted">{path}</span>
          </li>
        ))}
      </ul>
      <p className="absolute right-4 bottom-3 text-fg-subtle">32+ tests passing</p>
    </Frame>
  )
}

const visuals = { crop: CropVisual, voice: VoiceVisual, webhook: WebhookVisual, api: ApiVisual }

export default function ProjectVisual({ type }) {
  const V = visuals[type]
  return V ? <V /> : null
}
