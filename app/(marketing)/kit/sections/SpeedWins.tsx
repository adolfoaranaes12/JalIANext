'use client'
import React from 'react'

/**
 * Tiny Design Primitives
 */
function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ')
}

const Section = ({ id, className, children }: { id?: string; className?: string; children: React.ReactNode }) => (
  <section id={id} className={cn('kit-section', className)}>{children}</section>
)

export function SpeedFact({ icon, title, caption }: { icon: React.ReactNode; title: string; caption: string }) {
  return (
    <div className="kit-glass kit-p-5">
      <div className="kit-flex kit-items-start kit-gap-3">
        <span aria-hidden className="kit-text-xl">{icon}</span>
        <div>
          <div className="kit-text-base kit-font-semibold kit-text-white-90">{title}</div>
          <div className="kit-mt-1 kit-text-sm kit-text-white-60">{caption}</div>
        </div>
      </div>
    </div>
  )
}

export default function SpeedWins() {
  return (
    <Section className="kit-py-10 kit-md-py-14">
      <h2 className="kit-text-center kit-text-2xl kit-md-text-3xl kit-font-bold kit-text-white kit-tracking-tight">Why Speed Wins</h2>
      <div className="kit-mx-auto kit-mt-6 kit-grid kit-max-w-5xl kit-grid-cols-1 kit-gap-4 kit-md-grid-cols-3">
        <SpeedFact icon={<span>⚡</span>} title="391% conversion lift contacting in 60s" caption="First contact in a minute dramatically boosts conversion." />
        <SpeedFact icon={<span>⏱️</span>} title="7× more likely within 1 hour" caption="Fast follow-up reduces drop-off and back-and-forth." />
        <SpeedFact icon={<span>🥇</span>} title="78% buy from the first responder" caption="Being first wins the conversation and the booking." />
      </div>
      <p className="kit-mx-auto kit-mt-3 kit-max-w-3xl kit-text-center kit-text-xs kit-text-white-50">
        Sources: Velocify, Harvard Business Review, LeadConnect. Your kit replaces estimates with your 7-day baseline.
      </p>
    </Section>
  )
}
