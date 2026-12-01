import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Loader2, Mail, Send } from 'lucide-react'
import { profile } from '../data/content'
import { GitHubIcon, LinkedInIcon } from './ui/BrandIcons'
import Reveal from './ui/Reveal'
import SectionHeader from './ui/SectionHeader'

const encode = (data) =>
  Object.keys(data)
    .map((k) => `${encodeURIComponent(k)}=${encodeURIComponent(data[k])}`)
    .join('&')

const initial = { name: '', email: '', subject: '', message: '' }

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Please enter a valid email address.'
  if (!values.subject.trim()) errors.subject = 'Please add a subject.'
  if (values.message.trim().length < 10) errors.message = 'Message should be at least 10 characters.'
  return errors
}

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm text-fg-muted">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs text-amber">
          {error}
        </p>
      )}
    </div>
  )
}

export default function Contact() {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [copied, setCopied] = useState(false)

  const onChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) return

    setStatus('sending')
    try {
      // Netlify Forms: POST url-encoded data to the site root.
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({ 'form-name': 'contact', 'bot-field': e.target['bot-field'].value, ...values }),
      })
      if (!res.ok) throw new Error(`Request failed: ${res.status}`)
      setStatus('sent')
      setValues(initial)
    } catch {
      setStatus('error')
    }
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      /* clipboard unavailable — the mailto link still works */
    }
  }

  const mailtoFallback = `mailto:${profile.email}?subject=${encodeURIComponent(values.subject || 'Hello Israr')}&body=${encodeURIComponent(values.message)}`

  const fieldProps = (name) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    onChange,
    'aria-invalid': errors[name] ? 'true' : undefined,
    'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
    className: 'field',
  })

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative py-24 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[600px] bg-[radial-gradient(60%_60%_at_50%_100%,rgb(197_242_107/0.06),transparent)]"
      />
      <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeader
            id="contact-title"
            index="07"
            eyebrow="Contact"
            title="Let’s build something intelligent."
            lede="I’m open to backend, AI engineering and full-stack roles, internships and freelance collaborations. Send a message — I usually reply within a day."
          />

          <Reveal delay={0.1} className="mt-10 space-y-3">
            <div className="surface flex items-center gap-4 p-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-signal/12">
                <Mail className="size-5 text-signal" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-fg-subtle">Email</p>
                <a href={`mailto:${profile.email}`} className="block truncate text-fg transition-colors hover:text-signal">
                  {profile.email}
                </a>
              </div>
              <button type="button" onClick={copyEmail} className="icon-btn" aria-label="Copy email address">
                {copied ? <Check className="size-4 text-signal" /> : <Copy className="size-4" />}
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="surface surface-hover group flex items-center gap-4 p-4">
                <span className="grid size-11 place-items-center rounded-xl bg-white/[0.05]">
                  <LinkedInIcon className="size-[18px] text-fg-muted group-hover:text-fg" />
                </span>
                <span className="flex-1">
                  <span className="block text-xs text-fg-subtle">LinkedIn</span>
                  <span className="text-fg">israrahmedsoomro</span>
                </span>
                <ArrowUpRight className="size-4 text-fg-subtle" aria-hidden="true" />
              </a>
              <a href={profile.socials.github} target="_blank" rel="noreferrer" className="surface surface-hover group flex items-center gap-4 p-4">
                <span className="grid size-11 place-items-center rounded-xl bg-white/[0.05]">
                  <GitHubIcon className="size-[18px] text-fg-muted group-hover:text-fg" />
                </span>
                <span className="flex-1">
                  <span className="block text-xs text-fg-subtle">GitHub</span>
                  <span className="text-fg">IsrarSoomro60</span>
                </span>
                <ArrowUpRight className="size-4 text-fg-subtle" aria-hidden="true" />
              </a>
            </div>

            <p className="flex items-center gap-2 pt-3 text-sm text-fg-muted">
              <span className="size-1.5 rounded-full bg-signal" aria-hidden="true" />
              Available now · Karachi (PKT, UTC+5) · Remote friendly
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="surface p-6 sm:p-8">
          {status === 'sent' ? (
            <div className="flex min-h-[420px] flex-col items-center justify-center text-center" role="status">
              <span className="grid size-14 place-items-center rounded-full bg-signal/15">
                <Check className="size-6 text-signal" aria-hidden="true" />
              </span>
              <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight text-fg">Message sent</h3>
              <p className="mt-2 max-w-sm text-fg-muted">Thanks for reaching out — I’ll get back to you soon.</p>
              <button type="button" onClick={() => setStatus('idle')} className="btn-secondary mt-8">
                Send another
              </button>
            </div>
          ) : (
            <form name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={onSubmit} noValidate className="space-y-5">
              <input type="hidden" name="form-name" value="contact" />
              <p className="hidden">
                <label>
                  Don’t fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" />
                </label>
              </p>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="contact-name" label="Name" error={errors.name}>
                  <input type="text" autoComplete="name" placeholder="Your name" {...fieldProps('name')} />
                </Field>
                <Field id="contact-email" label="Email" error={errors.email}>
                  <input type="email" autoComplete="email" placeholder="you@company.com" {...fieldProps('email')} />
                </Field>
              </div>
              <Field id="contact-subject" label="Subject" error={errors.subject}>
                <input type="text" placeholder="Backend role, project, collaboration…" {...fieldProps('subject')} />
              </Field>
              <Field id="contact-message" label="Message" error={errors.message}>
                <textarea rows={6} placeholder="Tell me a little about what you have in mind." {...fieldProps('message')} className="field resize-y" />
              </Field>

              {status === 'error' && (
                <p role="alert" className="rounded-xl bg-amber/10 px-4 py-3 text-sm text-amber">
                  Something went wrong sending your message.{' '}
                  <a href={mailtoFallback} className="underline underline-offset-2">
                    Email me directly instead
                  </a>
                  .
                </p>
              )}

              <button type="submit" disabled={status === 'sending'} className="btn-primary w-full !py-3.5 disabled:opacity-70">
                {status === 'sending' ? (
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" /> Sending…
                  </>
                ) : (
                  <>
                    Send message <Send className="size-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}
