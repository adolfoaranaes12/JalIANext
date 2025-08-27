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

function StepCard({ n, icon, title, desc }: { n: number; icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="kit-relative kit-glass kit-p-5 kit-text-center">
      <span className="kit-absolute kit--top-3 kit-left-1/2 kit--translate-x-1/2 kit-grid kit-h-10 kit-w-10 kit-place-items-center kit-rounded-full kit-bg-brand kit-text-white kit-text-lg kit-font-bold kit-shadow">
        {n}
      </span>
      <div className="kit-mt-4 kit-text-2xl" aria-hidden>{icon}</div>
      <div className="kit-mt-2 kit-font-semibold kit-text-white-90">{title}</div>
      <div className="kit-text-sm kit-text-white-70">{desc}</div>
    </div>
  )
}

export default function HowItWorks() {
  return (
    <Section className="kit-py-6 kit-md-py-10">
      <h3 className="kit-text-center kit-text-xl kit-md-text-2xl kit-font-bold">How it works in 3 steps</h3>
      <div className="kit-mx-auto kit-mt-6 kit-grid kit-max-w-4xl kit-grid-cols-3 kit-gap-4">
        <StepCard n={1} icon={<span>🔌</span>} title="Connect" desc="We set up tracking across phone, WhatsApp, and web." />
        <StepCard n={2} icon={<span>⚙️</span>} title="Set rules" desc="Availability + speed, handoffs, and escalation." />
        <StepCard n={3} icon={<span>🚀</span>} title="Go live" desc="Under 60s replies, pull-forward scheduling, live dashboard." />
      </div>
    </Section>
  )
}
