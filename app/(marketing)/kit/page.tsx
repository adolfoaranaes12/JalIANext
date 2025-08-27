// app/kit/page.tsx
// Optimized Next.js App Router page with server component + client islands
// Static content renders on server, interactive parts hydrate on client

import './styles.css'
import KitCalculator from './_client/KitCalculator'
import KitLeadForm from './_client/KitLeadForm'
import KitPageWrapper from './_client/KitPageWrapper'
import StatCard from '@/components/StatCard'
import { HEADLINES, SUBHEAD, SUBHEAD_ALT, CTA_PRIMARY, PROOF_SNIPPETS, GUARANTEE, SPEED_FACTS } from '@/content/kit/copy'

// Static rendering for marketing content
export const revalidate = false

/**
 * Tiny Design Primitives (Server Components)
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

const ScarcityBadge = ({ children }: { children: React.ReactNode }) => (
  <div className="kit-inline-flex kit-items-center kit-gap-2 kit-bg-gradient-to-r kit-from-red-500 kit-to-orange-500 kit-text-white kit-px-4 kit-py-2 kit-rounded-full kit-text-sm kit-font-semibold kit-shadow-lg kit-animate-pulse">
    <span className="kit-text-lg">⚡</span>
    {children}
  </div>
)

const GradientDivider = () => (
  <div className="kit-h-px kit-bg-gradient-to-r kit-from-transparent kit-via-white-20 kit-to-transparent kit-my-12"></div>
)

const FAQ_ITEMS = [
  {
    question: "What if it doesn't work for my hotel?",
    answer: "That's exactly why we offer the 30-day pilot with guarantee. If you don't see 20% more booked and shown inquiries, you don't pay. We install, you approve, and we prove ROI together."
  },
  {
    question: "Do I lose control of my phone number?",
    answer: "No. You keep your existing number. We handle the routing and forwarding behind the scenes. You can always take back control or change settings instantly."
  },
  {
    question: "What happens if AI gives wrong answers?",
    answer: "We use proven scripts and escalation rules. If AI can't handle a request, it immediately escalates to your staff. Plus, you approve all responses before going live."
  },
  {
    question: "How do you handle handoffs to my team?",
    answer: "Seamless escalation. AI handles routine inquiries, books appointments, and escalates complex requests to your staff with full context. Your team stays in control."
  },
  {
    question: "What's included in the pilot?",
    answer: "Full setup, 7-day baseline measurement, 30-day optimization, before/after stat cards, and guarantee. If you don't see results, you don't pay. Simple."
  }
]

const TIMELINE_STEPS = [
  {
    step: 1,
    title: "Create unique tracking per channel",
    description: "Phone, WhatsApp, web chat",
    icon: "📞"
  },
  {
    step: 2,
    title: "Log daily metrics",
    description: "Inquiries, missed calls, time to first contact, booked, shown, revenue",
    icon: "📊"
  },
  {
    step: 3,
    title: "Expand availability",
    description: "More days, hours, and slots with clear visibility",
    icon: "📅"
  },
  {
    step: 4,
    title: "Target under 60 seconds",
    description: "For first response where possible",
    icon: "⚡"
  },
  {
    step: 5,
    title: "Offer same or next day options",
    description: "To pull forward bookings",
    icon: "🚀"
  },
  {
    step: 6,
    title: "Add self-scheduling link",
    description: "Everywhere for friction-free booking",
    icon: "✅"
  },
  {
    step: 7,
    title: "Document before and after",
    description: "With timestamps and screenshots",
    icon: "📸"
  },
  {
    step: 8,
    title: "Prepare stat card",
    description: "Response time, saved calls → bookings, revenue delta",
    icon: "📈"
  }
]

const LOGO_PLACEHOLDERS = [
  "🏨 Hotel Chain A",
  "🏨 Hotel Chain B", 
  "🏨 Hotel Chain C",
  "🏨 Hotel Chain D",
  "🏨 Hotel Chain E",
  "🏨 Hotel Chain F"
]

export default function KitPage() {
  return (
    <KitPageWrapper>
      <main className="kit-page kit-bg-gradient">
        {/* Sticky CTA */}
        <div className="kit-sticky kit-animate-fade-in-up">
          <Section className="kit-flex kit-items-center kit-justify-between kit-py-3">
            <div className="kit-text-sm kit-font-semibold">AI FrontDesk</div>
            <div className="kit-flex kit-items-center kit-gap-3">
              <Badge>Live Revenue Calculator</Badge>
              <a href="#get-kit"><Button>Book 15-min ROI Audit</Button></a>
            </div>
          </Section>
        </div>

        {/* Hero - Outcome First */}
        <Section className="kit-py-14 kit-md-py-20">
          <div className="kit-mx-auto kit-max-w-4xl kit-text-center">
            <Badge className="kit-animate-bounce-in">For Hotels</Badge>
            <h1 className="kit-mt-4 kit-text-4xl kit-md-text-6xl kit-font-extrabold kit-text-white kit-animate-fade-in-up kit-animate-delay-200">
              {HEADLINES.A}
            </h1>
            <p className="kit-mt-4 kit-text-xl kit-text-white-70 kit-animate-fade-in-up kit-animate-delay-400">
              {SUBHEAD}
            </p>
            <div className="kit-mt-6">
              <a href="#get-kit"><Button className="kit-text-lg kit-px-8 kit-py-4">Book 15-min ROI Audit</Button></a>
            </div>
            <div className="kit-mt-4 kit-animate-fade-in-up kit-animate-delay-600">
              <ScarcityBadge>5 pilot slots left this month</ScarcityBadge>
            </div>
          </div>
        </Section>

        <GradientDivider />

        {/* Proof Stat Cards - Above the fold */}
        <Section className="kit-py-8 kit-md-py-12 kit-animate-fade-in-up kit-animate-delay-600">
          <div className="kit-mx-auto kit-max-w-6xl">
            <h2 className="kit-text-center kit-text-2xl kit-font-bold kit-text-white kit-mb-8">Raw Results from Real Hotels</h2>
            <div className="kit-grid kit-grid-cols-1 kit-md-grid-cols-3 kit-gap-6 kit-mb-8">
              <StatCard 
                variant="kit"
                title="Response Time"
                value="Before: 23m → After: 42s"
                description="Saved 18 bookings in 7 days"
                icon="⏱"
              />
              <StatCard 
                variant="kit"
                title="Conversion Lift"
                value="78% buy from first responder"
                description="Contact in 60s → big conversion lift"
                icon="📈"
              />
              <StatCard 
                variant="kit"
                title="Guarantee"
                value="30-day pilot"
                description="Lift booked & shown inquiries or you don't pay"
                icon="🛡"
              />
            </div>

            {/* Testimonial Card */}
            <div className="kit-mx-auto kit-max-w-2xl">
              <Glass className="kit-p-6 kit-text-center kit-hover-lift kit-border kit-border-brand kit-border-opacity-30 kit-bg-gradient-to-r kit-from-brand kit-from-opacity-5 kit-to-transparent">
                <div className="kit-text-2xl kit-mb-3">💬</div>
                <p className="kit-text-lg kit-font-semibold kit-text-white kit-mb-2">"Hotel XYZ added +42 bookings in 30 days"</p>
                <p className="kit-text-sm kit-text-white-70">— Hotel Manager, 4-star property</p>
              </Glass>
            </div>
          </div>
        </Section>

        {/* Logo Strip */}
        <Section className="kit-py-8 kit-animate-fade-in-up kit-animate-delay-700">
          <div className="kit-mx-auto kit-max-w-4xl kit-text-center">
            <p className="kit-text-sm kit-text-white-60 kit-mb-6 kit-uppercase kit-tracking-wider">Trusted by hotels worldwide</p>
            <div className="kit-flex kit-flex-wrap kit-justify-center kit-items-center kit-gap-6 kit-opacity-60">
              {LOGO_PLACEHOLDERS.map((logo, index) => (
                <div key={index} className="kit-text-sm kit-text-white-70 kit-font-medium">{logo}</div>
              ))}
            </div>
          </div>
        </Section>

        <GradientDivider />

        {/* How it works in 3 steps */}
        <Section className="kit-py-12 kit-md-py-16 kit-animate-fade-in-up kit-animate-delay-800">
          <div className="kit-mx-auto kit-max-w-4xl">
            <h2 className="kit-text-center kit-text-3xl kit-font-bold kit-text-white kit-mb-12">How it works in 3 steps</h2>
            <div className="kit-grid kit-grid-cols-1 kit-md-grid-cols-3 kit-gap-8">
              <Glass className="kit-p-6 kit-text-center kit-hover-lift">
                <div className="kit-text-4xl kit-font-bold kit-text-brand kit-mb-4">1</div>
                <h3 className="kit-text-xl kit-font-bold kit-text-white kit-mb-3">Connect channels</h3>
                <p className="kit-text-white-70">Phone, WhatsApp, web chat, email—we handle the routing</p>
              </Glass>
              <Glass className="kit-p-6 kit-text-center kit-hover-lift">
                <div className="kit-text-4xl kit-font-bold kit-text-brand kit-mb-4">2</div>
                <h3 className="kit-text-xl kit-font-bold kit-text-white kit-mb-3">Set rules</h3>
                <p className="kit-text-white-70">Availability, escalation, booking preferences—all automated</p>
              </Glass>
              <Glass className="kit-p-6 kit-text-center kit-hover-lift">
                <div className="kit-text-4xl kit-font-bold kit-text-brand kit-mb-4">3</div>
                <h3 className="kit-text-xl kit-font-bold kit-text-white kit-mb-3">Go live in days</h3>
                <p className="kit-text-white-70">We install, you approve, start seeing results immediately</p>
              </Glass>
            </div>
          </div>
        </Section>

        {/* Why it works - Speed facts */}
        <Section className="kit-py-12 kit-md-py-16 kit-animate-fade-in-up kit-animate-delay-1000">
          <div className="kit-mx-auto kit-max-w-4xl">
            <h2 className="kit-text-center kit-text-3xl kit-font-bold kit-text-white kit-mb-12">Why speed matters</h2>
            <div className="kit-grid kit-grid-cols-1 kit-md-grid-cols-2 kit-gap-6">
              {SPEED_FACTS.map((fact, index) => (
                <Glass key={index} className="kit-p-6 kit-hover-lift">
                  <div className="kit-flex kit-items-center kit-gap-4">
                    <div className="kit-text-2xl">🚀</div>
                    <p className="kit-text-white-80">{fact}</p>
                  </div>
                </Glass>
              ))}
            </div>
          </div>
        </Section>

        {/* Calculator - Client Component */}
        <Section className="kit-py-6 kit-md-py-10 kit-animate-fade-in-up kit-animate-delay-1200">
          <KitCalculator />
        </Section>

        <GradientDivider />

        {/* Offer + Guarantee + CTA */}
        <Section className="kit-py-16 kit-md-py-20 kit-animate-fade-in-up kit-animate-delay-1400">
          <div className="kit-mx-auto kit-max-w-4xl kit-text-center">
            <Glass className="kit-p-10 kit-hover-lift kit-border kit-border-brand kit-border-opacity-30 kit-bg-gradient-to-r kit-from-brand kit-from-opacity-5 kit-to-transparent">
              <h2 className="kit-text-3xl kit-font-bold kit-text-white kit-mb-6">30-Day Pilot Offer</h2>
              <p className="kit-text-xl kit-text-white-70 kit-mb-8">{GUARANTEE}</p>
              <div className="kit-grid kit-grid-cols-1 kit-md-grid-cols-2 kit-gap-6 kit-mb-8">
                <div className="kit-text-center">
                  <div className="kit-text-2xl kit-font-bold kit-text-brand">$2,997</div>
                  <div className="kit-text-sm kit-text-white-60">30-day pilot</div>
                </div>
                <div className="kit-text-center">
                  <div className="kit-text-2xl kit-font-bold kit-text-brand">Credit toward annual</div>
                  <div className="kit-text-sm kit-text-white-60">If you continue after pilot</div>
                </div>
              </div>
              <a href="#get-kit"><Button className="kit-text-lg kit-px-8 kit-py-4">Book 15-min ROI Audit</Button></a>
              <p className="kit-mt-3 kit-text-sm kit-text-white-60">5 pilot slots left this month • 20% lift guarantee</p>
            </Glass>
          </div>
        </Section>

        <GradientDivider />

        {/* Lead form + proof */}
        <Section id="get-kit" className="kit-py-10 kit-md-py-16 kit-animate-fade-in-up kit-animate-delay-1600">
          <div className="kit-grid kit-grid-cols-1 kit-gap-6 kit-md-grid-cols-5">
            {/* Form - Client Component */}
            <KitLeadForm />

            {/* Proof cards - Server rendered */}
            <div className="kit-md-col-span-2 kit-grid kit-gap-4">
              <Glass className="kit-p-6 kit-animate-fade-in-up kit-hover-lift kit-animate-delay-900">
                <div className="kit-text-sm kit-text-white-80">What happens next</div>
                <ul className="kit-mt-2 kit-list-disc kit-pl-5 kit-text-sm kit-text-white-70">
                  <li>Instant access to the calculator sheet and 7 scripts</li>
                  <li>Thank-you page with calendar to book your 15-min ROI audit</li>
                  <li>We run a 7-day baseline and show your before/after stat card</li>
                </ul>
              </Glass>
              <Glass className="kit-p-6 kit-animate-fade-in-up kit-hover-lift kit-animate-delay-1000 kit-border kit-border-amber kit-border-opacity-30 kit-bg-gradient-to-r kit-from-amber kit-from-opacity-5 kit-to-transparent">
                <div className="kit-text-sm kit-text-white-80">Pilot Availability</div>
                <div className="kit-mt-1 kit-text-lg kit-font-bold kit-text-white">5 pilot spots this month</div>
                <div className="kit-mt-2 kit-text-xs kit-text-amber">⚡ Limited availability</div>
              </Glass>
            </div>
          </div>
        </Section>

        {/* Vertical Timeline - 7-Day Steps */}
        <Section className="kit-py-14 kit-animate-fade-in-up kit-animate-delay-1800">
          <h3 className="kit-text-center kit-text-2xl kit-font-bold kit-text-white kit-animate-fade-in-up kit-mb-12">Measure Your Lift in 7 Days</h3>
          <div className="kit-mx-auto kit-max-w-4xl">
            <div className="kit-relative">
              {/* Timeline line */}
              <div className="kit-absolute kit-left-8 kit-top-0 kit-bottom-0 kit-w-0.5 kit-bg-white-20 kit-hidden kit-md-block"></div>
              
              <div className="kit-space-y-8">
                {TIMELINE_STEPS.map((step, i) => (
                  <div key={i} className={`kit-flex kit-items-start kit-gap-6 kit-animate-fade-in-up kit-hover-lift kit-animate-delay-${1900 + (i * 100)}`}>
                    {/* Step number with icon */}
                    <div className="kit-relative kit-flex-shrink-0">
                      <div className="kit-grid kit-h-16 kit-w-16 kit-place-items-center kit-rounded-full kit-bg-brand kit-font-bold kit-text-white kit-text-lg kit-animate-bounce-in kit-border-4 kit-border-white-10">
                        <div className="kit-text-2xl">{step.icon}</div>
                      </div>
                      {/* Timeline connector */}
                      <div className="kit-absolute kit-left-1/2 kit-top-full kit-w-0.5 kit-h-8 kit-bg-white-20 kit-transform kit-translate-x-1/2 kit-hidden kit-md-block"></div>
                    </div>
                    
                    {/* Content */}
                    <div className="kit-flex-1 kit-pt-2">
                      <h4 className="kit-text-lg kit-font-semibold kit-text-white kit-mb-2">{step.step}. {step.title}</h4>
                      <p className="kit-text-white-70">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* FAQ Section */}
        <Section className="kit-py-14 kit-animate-fade-in-up kit-animate-delay-2000">
          <div className="kit-mx-auto kit-max-w-4xl">
            <h2 className="kit-text-center kit-text-3xl kit-font-bold kit-text-white kit-mb-12">Frequently Asked Questions</h2>
            <div className="kit-grid kit-gap-6">
              {FAQ_ITEMS.map((item, index) => (
                <Glass key={index} className="kit-p-6 kit-hover-lift">
                  <h3 className="kit-text-lg kit-font-semibold kit-text-white kit-mb-3">{item.question}</h3>
                  <p className="kit-text-white-70">{item.answer}</p>
                </Glass>
              ))}
            </div>
            <div className="kit-mt-8 kit-text-center">
              <a href="#get-kit"><Button className="kit-text-lg kit-px-8 kit-py-4">Book 15-min ROI Audit</Button></a>
              <p className="kit-mt-3 kit-text-sm kit-text-white-60">5 pilot slots left this month • 20% lift guarantee</p>
            </div>
          </div>
        </Section>

        {/* Floating Sticky CTA - Mobile */}
        <div className="kit-fixed kit-bottom-4 kit-left-4 kit-right-4 kit-z-50 kit-md-hidden">
          <a href="#get-kit">
            <Button className="kit-w-full kit-py-4 kit-text-lg kit-shadow-lg">Book 15-min ROI Audit</Button>
          </a>
        </div>

        {/* Floating Sticky CTA - Desktop */}
        <div className="kit-fixed kit-top-1/2 kit-right-4 kit-transform kit-translate-y-1/2 kit-z-50 kit-hidden kit-lg-block">
          <a href="#get-kit">
            <Button className="kit-py-6 kit-px-4 kit-text-lg kit-shadow-lg kit-writing-mode-vertical kit-writing-mode-vertical-rl">
              Book 15-min ROI Audit
            </Button>
          </a>
        </div>

        <footer className="kit-pb-12 kit-pt-6 kit-text-center kit-text-sm kit-text-white-50">
          © {new Date().getFullYear()} AI FrontDesk · <a href="#" className="kit-link">Privacy</a> · <a href="#" className="kit-link">Terms</a> · <a href="#" className="kit-link">Contact</a>
        </footer>
      </main>
    </KitPageWrapper>
  )
}
