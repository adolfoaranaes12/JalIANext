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

const Glass = ({ className, children }: { className?: string; children: React.ReactNode }) => (
  <div className={cn('kit-glass', className)}>
    {children}
  </div>
)

const Button = (
  { children, className, as = 'button', href, onClick, type = 'button' }:
  { children: React.ReactNode; className?: string; as?: 'a' | 'button'; href?: string; onClick?: any; type?: 'button' | 'submit' }
) => {
  const Cmp: any = as
  return <Cmp className={cn('kit-button', className)} href={href} onClick={onClick} type={type}>{children}</Cmp>
}

const Badge = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <span className={cn('kit-badge', className)}>
    {children}
  </span>
)

const ScarcityBadge = ({ children, isUrgent = false }: { children: React.ReactNode; isUrgent?: boolean }) => (
  <div className={cn(
    "kit-inline-flex kit-items-center kit-gap-2 kit-text-white kit-px-4 kit-py-2 kit-rounded-full kit-text-sm kit-font-semibold kit-shadow-lg",
    isUrgent ? "kit-bg-gradient-to-r kit-from-red-500 kit-to-orange-500 kit-scarcity-urgent" : "kit-bg-gradient-to-r kit-from-amber-500 kit-to-orange-500 kit-scarcity-warning"
  )}>
    <span className="kit-text-lg">⚡</span>
    {children}
  </div>
)

interface PilotOfferProps {
  slotsLeft: number
  isUrgent: boolean
}

export default function PilotOffer({ slotsLeft, isUrgent }: PilotOfferProps) {
  return (
    <Section className="kit-py-16 kit-md-py-20 kit-animate-fade-in-up kit-animate-delay-1200">
      <div className="kit-mx-auto kit-max-w-4xl kit-text-center">
        <Glass className="kit-p-10 kit-hover-lift kit-border kit-border-brand kit-border-opacity-30 kit-bg-gradient-to-r kit-from-brand kit-from-opacity-5 kit-to-transparent kit-glow-border">
          {/* Main Offer Headline */}
          <h2 className="kit-text-2xl kit-md-text-3xl kit-font-bold kit-text-white kit-mb-6">
            Kickstart Credit — $297 today. Results in 30 days.
          </h2>
          
          {/* Subhead */}
          <p className="kit-text-lg kit-text-white-70 kit-mb-8">
            Buy $297 of minutes/messages. We install, run your 7‑day baseline, and lift booked & shown inquiries. 
            If we don't, you don't pay—period.
          </p>
          
          {/* Pricing Section */}
          <div className="kit-mb-8">
            <h3 className="kit-text-2xl kit-font-bold kit-text-white kit-mb-4">Kickstart Credit</h3>
            <div className="kit-text-4xl kit-font-bold kit-text-brand kit-mb-2 kit-glow-attention">$297</div>
            <p className="kit-text-lg kit-text-white-70">one-time today</p>
          </div>
          
          {/* What You Get */}
          <div className="kit-mb-8 kit-text-left kit-max-w-2xl kit-mx-auto">
            <h4 className="kit-text-lg kit-font-semibold kit-text-white kit-mb-3">What you get:</h4>
            <ul className="kit-space-y-2 kit-text-white-70">
              {[
                "Done-for-you setup: phone/WhatsApp/web, rules, human handoff, dashboards",
                "7‑day baseline → 30‑day optimization",
                "$297 in usage credit to run your first month",
                "Rollover guarantee: any unused credits roll to your next billing cycle"
              ].map((feature, index) => (
                <li key={index} className="kit-flex kit-items-start">
                  <span className="kit-text-green-400 kit-mr-2 kit-mt-1">✓</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Ongoing Pricing Preview */}
          <div className="kit-mb-8 kit-text-left kit-max-w-2xl kit-mx-auto">
            <h4 className="kit-text-lg kit-font-semibold kit-text-white kit-mb-3">Then ongoing pricing:</h4>
            <div className="kit-grid kit-grid-cols-2 kit-gap-4 kit-text-sm">
              <div className="kit-bg-white kit-bg-opacity-10 kit-p-3 kit-rounded kit-text-center">
                <div className="kit-text-brand kit-font-semibold">Voicebot</div>
                <div className="kit-text-white-70">$0.75-0.85/min</div>
              </div>
              <div className="kit-bg-white kit-bg-opacity-10 kit-p-3 kit-rounded kit-text-center">
                <div className="kit-text-brand kit-font-semibold">Chatbot</div>
                <div className="kit-text-white-70">$0.25-0.30/DM</div>
              </div>
            </div>
          </div>
          
          {/* Badges */}
          <div className="kit-flex kit-flex-wrap kit-justify-center kit-gap-3 kit-mb-8">
            <Badge className="kit-bg-green-500 kit-text-white kit-guarantee-glow">✅ 30-day guarantee</Badge>
            <Badge className="kit-bg-blue-500 kit-text-white">🔄 Credit rollover</Badge>
            <ScarcityBadge isUrgent={isUrgent}>
              {slotsLeft} pilot slots left this month
            </ScarcityBadge>
          </div>
          
          {/* Call to Action */}
          <a href="#get-kit">
            <Button className="kit-text-lg kit-px-8 kit-py-4 kit-cta-glow">
              Start with $297 → Book 15‑min ROI Audit
            </Button>
          </a>
        </Glass>
      </div>
    </Section>
  )
}
