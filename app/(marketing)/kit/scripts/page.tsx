// app/kit/page.tsx
// Single-file modern UI for the Lead Magnet page.
// No external UI libs. Tailwind only. All tiny components are defined inline.
// If you already have a layout shell, remove <main className=...> wrapper accordingly.

'use client'

import { useMemo, useState } from 'react'

/**
 * ----------------------
 * Tiny Design Primitives
 * ----------------------
 */

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ')
}

const Section = ({ id, className, children }: { id?: string; className?: string; children: React.ReactNode }) => (
  <section id={id} className={cn('relative mx-auto w-full max-w-6xl px-4 md:px-6', className)}>{children}</section>
)

const Glass = ({ className, children }: { className?: string; children: React.ReactNode }) => (
  <div className={cn(
    'rounded-2xl border border-white/10 bg-white/5/50 backdrop-blur-md shadow-[0_2px_10px_rgba(0,0,0,.15)]',
    'dark:bg-white/[0.04] dark:border-white/10',
    className
  )}>
    {children}
  </div>
)

const Button = (
  { children, className, as = 'button', href, onClick, type = 'button' }:
  { children: React.ReactNode; className?: string; as?: 'a' | 'button'; href?: string; onClick?: any; type?: 'button' | 'submit' }
) => {
  const Cmp: any = as
  const base = cn(
    'inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold',
    'bg-[var(--brand-500)] text-white hover:bg-[color-mix(in_oklab,var(--brand-500),#000_15%)]',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--brand-300)]',
    'transition-colors'
  )
  return <Cmp className={cn(base, className)} href={href} onClick={onClick} type={type}>{children}</Cmp>
}

const Badge = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/80">
    {children}
  </span>
)

const Input = (
  { label, id, type = 'text', placeholder, required, value, onChange }:
  { label: string; id: string; type?: string; placeholder?: string; required?: boolean; value?: string; onChange?: any }
) => (
  <label htmlFor={id} className="grid gap-1">
    <span className="text-sm text-white/80">{label}{required && ' *'}</span>
    <input
      id={id}
      value={value}
      onChange={onChange}
      type={type}
      placeholder={placeholder}
      required={required}
      className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/40 outline-none focus:border-[var(--brand-400)] focus:ring-2 focus:ring-[var(--brand-300)]"
    />
  </label>
)

const Toggle = ({ label, helper, value, onChange, impact }: { label: string; helper?: string; value: boolean; onChange: (v: boolean) => void; impact?: string }) => (
  <Glass className="p-4">
    <div className="flex items-start justify-between gap-4">
      <div>
        <div className="text-sm font-medium text-white/90">{label}</div>
        {helper && <p className="text-xs text-white/60">{helper}</p>}
        {impact && <p className="mt-2 text-xs text-amber-300/90">{impact}</p>}
      </div>
      <button
        type="button"
        onClick={() => onChange(!value)}
        aria-pressed={value}
        className={cn(
          'relative h-8 w-14 rounded-full transition-colors',
          value ? 'bg-[var(--brand-500)]' : 'bg-white/15'
        )}
      >
        <span className={cn('absolute top-1 left-1 h-6 w-6 rounded-full bg-white transition-transform', value && 'translate-x-6')} />
      </button>
    </div>
  </Glass>
)

const Stat = ({ k, v, icon, hint }: { k: string; v: string; icon?: React.ReactNode; hint?: string }) => (
  <Glass className="p-5">
    <div className="flex items-center gap-3">
      {icon}
      <div>
        <div className="text-xs uppercase tracking-wide text-white/60">{k}</div>
        <div className="text-2xl font-extrabold text-white">{v}</div>
        {hint && <div className="text-xs text-white/60">{hint}</div>}
      </div>
    </div>
  </Glass>
)

/**
 * ----------------------
 * Page Implementation
 * ----------------------
 */

const brandVars = {
  // You can map these to your real palette in globals.css :root
  '--brand-300': '#8ab4ff',
  '--brand-400': '#6ea4ff',
  '--brand-500': '#4c8dff',
} as React.CSSProperties

export default function KitPage() {
  const [availabilityExpansion, setAvailabilityExpansion] = useState(false)
  const [speedToFirstContact, setSpeedToFirstContact] = useState(false)
  const [speedToFirstAppointment, setSpeedToFirstAppointment] = useState(false)
  const [selfScheduling, setSelfScheduling] = useState(false)
  const [directVsOta, setDirectVsOta] = useState(false)

  const baseInquiries = 200

  const lift = useMemo(() => {
    const w = (x: boolean, n: number) => (x ? n : 0)
    // Availability First, Speed Second - reweighted coefficients
    const total = w(availabilityExpansion, 0.15) + w(speedToFirstContact, 0.10) + w(speedToFirstAppointment, 0.08) + w(selfScheduling, 0.06) + w(directVsOta, 0.05)
    const low = Math.round(baseInquiries * (total * 0.5))
    const high = Math.round(baseInquiries * total)
    return { pct: Math.round(total * 100), low, high }
  }, [availabilityExpansion, speedToFirstContact, speedToFirstAppointment, selfScheduling, directVsOta])

  return (
    <main style={brandVars} className="min-h-dvh bg-[radial-gradient(1200px_600px_at_50%_-200px,rgba(76,141,255,.15),transparent)] text-white">
      {/* Sticky CTA */}
      <div className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-black/40 border-b border-white/10">
        <Section className="flex items-center justify-between py-3">
          <div className="text-sm font-semibold tracking-tight">AI FrontDesk</div>
          <div className="flex items-center gap-3">
            <Badge>Live Revenue Calculator</Badge>
            <a href="#get-kit"><Button>Get the Kit</Button></a>
          </div>
        </Section>
      </div>

      {/* Hero */}
      <Section className="py-14 md:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <Badge>Lead Magnet</Badge>
          <h1 className="mt-4 text-balance text-4xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-b from-white to-white/70 bg-clip-text text-transparent">
            Calculator + 7 Fast-Reply Scripts
          </h1>
          <p className="mt-4 text-white/70">
            Get the kit, plug your numbers in minutes, then book a 15-min ROI audit to see if you qualify for the 30-day pilot.
          </p>
        </div>

        {/* Benefit pills */}
        <div className="mx-auto mt-8 grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-2">
          {[
            'Estimate Mode works even if you have no data',
            '7 scripts to reply under 60 seconds on phone, WhatsApp, and web',
            'Baseline Kit to measure lift in 7 days',
            'Limited: 5 pilot slots this month'
          ].map((txt) => (
            <Glass key={txt} className="px-4 py-3 text-sm text-white/85">
              <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[var(--brand-500)]"></span>{txt}</div>
            </Glass>
          ))}
        </div>
      </Section>

      {/* Calculator */}
      <Section className="py-6 md:py-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Glass className="p-6 md:p-8">
            <div className="mb-6">
              <h2 className="text-2xl font-bold">Interactive Calculator</h2>
              <p className="text-sm text-white/70">Answer a few questions to see your potential revenue lift (works even with no data).</p>
              <p className="mt-2 text-xs text-white/50">{[availabilityExpansion, speedToFirstContact, speedToFirstAppointment, selfScheduling, directVsOta].filter(Boolean).length} of 5 optimizations selected</p>
            </div>
            <div className="grid gap-4">
              <Toggle 
                label="Availability Expansion" 
                helper="More days, hours, and slots + clear visibility" 
                value={availabilityExpansion} 
                onChange={setAvailabilityExpansion} 
                impact="~15% impact" 
              />
              <Toggle 
                label="Speed to First Contact" 
                helper="Sub-5 min; bonus under 60s" 
                value={speedToFirstContact} 
                onChange={setSpeedToFirstContact} 
                impact="~10% impact" 
              />
              <Toggle 
                label="Speed to First Appointment" 
                helper="Pull-forward: same/next day" 
                value={speedToFirstAppointment} 
                onChange={setSpeedToFirstAppointment} 
                impact="~8% impact" 
              />
              <Toggle 
                label="Self-Scheduling" 
                helper="Friction killer" 
                value={selfScheduling} 
                onChange={setSelfScheduling} 
                impact="~6% impact" 
              />
              <Toggle 
                label="Direct vs OTA Recapture" 
                helper="Hotel-specific add-on" 
                value={directVsOta} 
                onChange={setDirectVsOta} 
                impact="~5% impact" 
              />
            </div>
          </Glass>

          <div className="grid content-start gap-4">
            <Stat k="Potential lift" v={`${lift.pct}%`} hint="Booking increase" />
            <Stat k="Extra booked inquiries/month" v={`${lift.low}–${lift.high}`} hint="Conservative range until baseline" />
            <Glass className="p-5">
              <p className="text-sm text-white/70">We will replace estimates with your 7-day baseline. Book the audit to see live math and qualify for the pilot.</p>
              <div className="mt-4"><a href="#get-kit"><Button>Book 15-min ROI Audit</Button></a></div>
            </Glass>
          </div>
        </div>
      </Section>

      {/* Lead form + proof */}
      <Section id="get-kit" className="py-10 md:py-16">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-5">
          <Glass className="p-6 md:p-8 md:col-span-3">
            <h3 className="text-xl font-semibold">Get Your Kit Now</h3>
            <p className="mt-1 text-sm text-white/70">Fast reply plus more same-day slots increases shows and direct bookings. You keep your number, we handle the install and routing.</p>
            <form className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input id="name" label="Name" required placeholder="Your name" />
              <Input id="email" label="Email" required type="email" placeholder="you@hotel.com" />
              <Input id="company" label="Hotel/Company" placeholder="Hotel name" />
              <Input id="role" label="Role" placeholder="Owner, GM, etc." />
              <Input id="phone" label="Phone (optional)" placeholder="+1 (555) 123-4567" />
              <label className="col-span-full mt-2 flex items-start gap-2 text-sm text-white/80">
                <input type="checkbox" className="mt-1 h-4 w-4 rounded border-white/10 bg-white/5" defaultChecked />
                I agree to receive the Missed Booking Revenue Kit and related communications. I can unsubscribe at any time.
              </label>
              <div className="col-span-full mt-2"><Button type="submit" className="w-full sm:w-auto">Get the Kit</Button></div>
            </form>
          </Glass>

          <div className="md:col-span-2 grid gap-4">
            <Glass className="p-6">
              <div className="text-sm text-white/80">Guarantee</div>
              <div className="mt-1 text-lg font-bold">20% more booked and shown inquiries in 30 days or you do not pay</div>
            </Glass>
            <Glass className="p-6">
              <div className="text-sm text-white/80">Pilot Availability</div>
              <div className="mt-1 text-lg font-bold kit-glow-warning">5 pilot spots this month</div>
            </Glass>
            <Glass className="p-6">
              <div className="text-sm text-white/80">What happens next</div>
              <ul className="mt-2 list-disc pl-5 text-sm text-white/70">
                <li>Instant access to the calculator sheet and 7 scripts</li>
                <li>Thank-you page with calendar to book your 15-min ROI audit</li>
                <li>We run a 7-day baseline and show your before/after stat card</li>
              </ul>
            </Glass>
          </div>
        </div>
      </Section>

      {/* Baseline steps */}
      <Section className="py-14">
        <h3 className="text-center text-2xl font-bold">Measure Your Lift in 7 Days</h3>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {[
            'Create unique tracking per channel: phone, WhatsApp, web chat',
            'Log daily: inquiries, missed or unanswered, time to first contact, booked, shown, revenue',
            'Expand availability: more days, hours, and slots with clear visibility',
            'Target under 60 seconds for first response where possible',
            'Offer same or next day options to pull forward',
            'Add self-scheduling link everywhere',
            'Document before and after with timestamps and screenshots',
            'Prepare a stat card: response time, saved calls → bookings, revenue delta'
          ].map((step, i) => (
            <Glass key={i} className="flex items-center gap-4 p-5">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--brand-500)] font-bold">{i + 1}</div>
              <div className="text-white/85">{step}</div>
            </Glass>
          ))}
        </div>
      </Section>

      <footer className="pb-12 pt-6 text-center text-sm text-white/50">© {new Date().getFullYear()} AI FrontDesk · <a href="#" className="hover:text-white">Privacy</a> · <a href="#" className="hover:text-white">Terms</a> · <a href="#" className="hover:text-white">Contact</a></footer>
    </main>
  )
}
