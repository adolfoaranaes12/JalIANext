// app/kit/page.tsx
// Single-strategy lead magnet page - outcome + proof substitutes + one CTA

'use client'

import { useState, useEffect } from 'react'
import './styles.css'
import KitCalculator from './_client/KitCalculator'
import KitLeadForm from './_client/KitLeadForm'
import KitPageWrapper from './_client/KitPageWrapper'
import StatCard from '@/components/StatCard'

// Scarcity logic & helpers
const SCARCITY_CONFIG = {
  totalSlots: 5,
  baseSlots: 3,
  timeBasedReduction: true,
  progressUpdateInterval: 30000, // 30 seconds
  urgencyThreshold: 2, // Show urgency when 2 or fewer slots left
}

const useScarcityLogic = () => {
  const [slotsLeft, setSlotsLeft] = useState(SCARCITY_CONFIG.totalSlots)
  const [progress, setProgress] = useState(0)
  const [isUrgent, setIsUrgent] = useState(false)
  const [timeLeft, setTimeLeft] = useState('')

  useEffect(() => {
    // Simulate dynamic scarcity
    const updateScarcity = () => {
      const now = new Date()
      const hour = now.getHours()
      const dayOfWeek = now.getDay()
      
      // Reduce slots during business hours and weekdays
      let dynamicSlots = SCARCITY_CONFIG.baseSlots
      if (hour >= 9 && hour <= 17 && dayOfWeek >= 1 && dayOfWeek <= 5) {
        dynamicSlots = Math.max(1, SCARCITY_CONFIG.baseSlots - Math.floor(Math.random() * 2))
      }
      
      setSlotsLeft(dynamicSlots)
      setIsUrgent(dynamicSlots <= SCARCITY_CONFIG.urgencyThreshold)
      
      // Calculate progress percentage
      const progressPercent = ((SCARCITY_CONFIG.totalSlots - dynamicSlots) / SCARCITY_CONFIG.totalSlots) * 100
      setProgress(progressPercent)
      
      // Calculate time urgency
      const endOfDay = new Date()
      endOfDay.setHours(23, 59, 59, 999)
      const timeDiff = endOfDay.getTime() - now.getTime()
      const hours = Math.floor(timeDiff / (1000 * 60 * 60))
      const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60))
      
      if (hours > 0) {
        setTimeLeft(`${hours}h ${minutes}m`)
      } else {
        setTimeLeft(`${minutes}m`)
      }
    }

    updateScarcity()
    const interval = setInterval(updateScarcity, SCARCITY_CONFIG.progressUpdateInterval)
    
    return () => clearInterval(interval)
  }, [])

  return { slotsLeft, progress, isUrgent, timeLeft }
}

// Client component - no revalidate needed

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
    isUrgent ? "kit-bg-gradient-to-r kit-from-red-500 kit-to-orange-500 kit-animate-pulse" : "kit-bg-gradient-to-r kit-from-amber-500 kit-to-orange-500"
  )}>
    <span className="kit-text-lg">⚡</span>
    {children}
  </div>
)

const ProgressBar = ({ progress, className }: { progress: number; className?: string }) => (
  <div className={cn("kit-w-full kit-bg-white-10 kit-rounded-full kit-h-2 kit-overflow-hidden", className)}>
    <div 
      className="kit-h-full kit-bg-gradient-to-r kit-from-brand kit-to-amber kit-transition-all kit-duration-1000"
      style={{ width: `${progress}%` }}
    />
  </div>
)

const GradientDivider = () => (
  <div className="kit-h-px kit-bg-gradient-to-r kit-from-transparent kit-via-white-20 kit-to-transparent kit-my-12"></div>
)

// Speed stats data with footnotes
const SPEED_STATS = [
  {
    value: "391% conversion lift",
    description: "contacting in 60s",
    icon: "⚡",
    footnote: "Velocify"
  },
  {
    value: "7x more likely",
    description: "to convert within 1 hour",
    icon: "📈",
    footnote: "HBR"
  },
  {
    value: "78% buy",
    description: "from first responder",
    icon: "🎯",
    footnote: "LeadConnect"
  }
]

// 7-day baseline checklist
const BASELINE_CHECKLIST = [
  { text: "Create tracking per channel", icon: "📞" },
  { text: "Log daily metrics (inquiries, missed, booked, shown, revenue)", icon: "📊" },
  { text: "Expand availability: more days/hours/slots", icon: "📅" },
  { text: "Target <60s for first response", icon: "⚡" },
  { text: "Offer same/next-day slots", icon: "🚀" },
  { text: "Add self-scheduling link", icon: "✅" },
  { text: "Document before/after with timestamps", icon: "📸" },
  { text: "Prepare stat card (response → bookings → revenue delta)", icon: "📈" }
]

// How it works in 3 steps
const HOW_IT_WORKS = [
  {
    step: 1,
    title: "Connect channels",
    description: "Phone, WhatsApp, web chat, email—we handle the routing",
    icon: "🔗"
  },
  {
    step: 2,
    title: "Set rules",
    description: "Availability, escalation, booking preferences—all automated",
    icon: "⚙️"
  },
  {
    step: 3,
    title: "Go live in days",
    description: "We install, you approve, start seeing results immediately",
    icon: "🚀"
  }
]

// Who this is for / Not for
const WHO_THIS_IS_FOR = {
  for: [
    "Hotels with 50+ monthly inquiries",
    "Teams wanting faster response times",
    "Properties losing bookings to delays",
    "Hotels ready to measure and optimize"
  ],
  notFor: [
    "Hotels with <20 monthly inquiries",
    "Teams unwilling to change processes",
    "Properties not ready to measure results",
    "Hotels expecting instant magic"
  ]
}

// FAQ items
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

export default function KitPage() {
  const { slotsLeft, progress, isUrgent, timeLeft } = useScarcityLogic()

  return (
    <KitPageWrapper>
      <main className="kit-page kit-bg-gradient">
        {/* Hero Section */}
        <Section className="kit-py-14 kit-md-py-20">
          <div className="kit-mx-auto kit-max-w-4xl kit-text-center">
            <Badge className="kit-animate-bounce-in">For Hotels</Badge>
            <h1 className="kit-mt-4 kit-text-4xl kit-md-text-6xl kit-font-extrabold kit-text-white kit-animate-fade-in-up kit-animate-delay-200">
              More direct bookings in 30 days. Replies in 60 seconds.
            </h1>
            <p className="kit-mt-4 kit-text-xl kit-text-white-70 kit-animate-fade-in-up kit-animate-delay-400">
              We implement availability + speed upgrades across phone, WhatsApp, and web—then prove ROI in 7 days. Done for you.
            </p>
            <div className="kit-mt-6">
              <a href="#get-kit">
                <Button className="kit-text-lg kit-px-8 kit-py-4">
                  Get the Calculator + 7 Fast‑Reply Scripts → Book 15‑min ROI Audit
                </Button>
              </a>
            </div>
            <p className="kit-mt-3 kit-text-sm kit-text-amber kit-animate-fade-in-up kit-animate-delay-600">
              ⚡ Results guaranteed in 30 days or you don't pay
            </p>
          </div>
        </Section>

        <GradientDivider />

        {/* Proof Block - Why Speed Wins */}
        <Section className="kit-py-12 kit-md-py-16 kit-animate-fade-in-up kit-animate-delay-600">
          <div className="kit-mx-auto kit-max-w-6xl">
            <h2 className="kit-text-center kit-text-3xl kit-font-bold kit-text-white kit-mb-12">Why Speed Wins</h2>
            <div className="kit-grid kit-grid-cols-1 kit-md-grid-cols-3 kit-gap-6">
              {SPEED_STATS.map((stat, index) => (
                <Glass key={index} className="kit-p-6 kit-text-center kit-hover-lift">
                  <div className="kit-text-3xl kit-mb-3">{stat.icon}</div>
                  <div className="kit-text-2xl kit-font-bold kit-text-brand kit-mb-2">{stat.value}</div>
                  <p className="kit-text-white-70 kit-mb-2">{stat.description}</p>
                  <p className="kit-text-xs kit-text-white-50">Source: {stat.footnote}</p>
                </Glass>
              ))}
            </div>
          </div>
        </Section>

        <GradientDivider />

        {/* Calculator + Baseline vs Fast Path */}
        <Section className="kit-py-12 kit-md-py-16 kit-animate-fade-in-up kit-animate-delay-800">
          <div className="kit-mx-auto kit-max-w-4xl">
            <h2 className="kit-text-center kit-text-3xl kit-font-bold kit-text-white kit-mb-8">
              Your Conservative Booking Lift (works with zero data)
            </h2>
            <p className="kit-text-center kit-text-sm kit-text-white-60 kit-mb-8">
              We replace estimates with your 7‑day baseline.
            </p>
            
            {/* Calculator */}
            <KitCalculator />
          </div>
        </Section>

        <GradientDivider />

        {/* How it works in 3 steps */}
        <Section className="kit-py-12 kit-md-py-16 kit-animate-fade-in-up kit-animate-delay-1000">
          <div className="kit-mx-auto kit-max-w-4xl">
            <h2 className="kit-text-center kit-text-3xl kit-font-bold kit-text-white kit-mb-12">How it works in 3 steps</h2>
            <div className="kit-grid kit-grid-cols-1 kit-md-grid-cols-3 kit-gap-8">
              {HOW_IT_WORKS.map((step, index) => (
                <Glass key={index} className="kit-p-6 kit-text-center kit-hover-lift">
                  <div className="kit-text-4xl kit-font-bold kit-text-brand kit-mb-4">{step.step}</div>
                  <div className="kit-text-2xl kit-mb-3">{step.icon}</div>
                  <h3 className="kit-text-xl kit-font-bold kit-text-white kit-mb-3">{step.title}</h3>
                  <p className="kit-text-white-70">{step.description}</p>
                </Glass>
              ))}
            </div>
          </div>
        </Section>

        <GradientDivider />

        {/* Who this is for / Not for */}
        <Section className="kit-py-12 kit-md-py-16 kit-animate-fade-in-up kit-animate-delay-1100">
          <div className="kit-mx-auto kit-max-w-6xl">
            <h2 className="kit-text-center kit-text-3xl kit-font-bold kit-text-white kit-mb-12">Who this is for</h2>
            <div className="kit-grid kit-grid-cols-1 kit-md-grid-cols-2 kit-gap-8">
              <Glass className="kit-p-6 kit-hover-lift kit-border kit-border-green-500 kit-border-opacity-30">
                <h3 className="kit-text-xl kit-font-bold kit-text-green-400 kit-mb-4">✅ Perfect for</h3>
                <ul className="kit-space-y-2">
                  {WHO_THIS_IS_FOR.for.map((item, index) => (
                    <li key={index} className="kit-flex kit-items-center kit-gap-2 kit-text-white-80">
                      <span className="kit-text-green-400">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </Glass>
              <Glass className="kit-p-6 kit-hover-lift kit-border kit-border-red-500 kit-border-opacity-30">
                <h3 className="kit-text-xl kit-font-bold kit-text-red-400 kit-mb-4">❌ Not for</h3>
                <ul className="kit-space-y-2">
                  {WHO_THIS_IS_FOR.notFor.map((item, index) => (
                    <li key={index} className="kit-flex kit-items-center kit-gap-2 kit-text-white-80">
                      <span className="kit-text-red-400">✗</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </Glass>
            </div>
          </div>
        </Section>

        <GradientDivider />

        {/* Offer strip */}
        <Section className="kit-py-12 kit-md-py-16 kit-animate-fade-in-up kit-animate-delay-1200">
          <div className="kit-mx-auto kit-max-w-4xl kit-text-center">
            <Glass className="kit-p-8 kit-hover-lift kit-border kit-border-brand kit-border-opacity-30 kit-bg-gradient-to-r kit-from-brand kit-from-opacity-5 kit-to-transparent">
              <h2 className="kit-text-2xl kit-font-bold kit-text-white kit-mb-4">30‑day pilot—lift booked & shown inquiries or you don't pay</h2>
              <a href="#get-kit">
                <Button className="kit-text-lg kit-px-8 kit-py-4 kit-mt-4">
                  Get the Calculator + 7 Fast‑Reply Scripts → Book 15‑min ROI Audit
                </Button>
              </a>
            </Glass>
          </div>
        </Section>

        <GradientDivider />

        {/* 7-Day Baseline Plan */}
        <Section className="kit-py-12 kit-md-py-16 kit-animate-fade-in-up kit-animate-delay-1300">
          <div className="kit-mx-auto kit-max-w-4xl">
            <h2 className="kit-text-center kit-text-3xl kit-font-bold kit-text-white kit-mb-12">What We Measure in 7 Days</h2>
            <div className="kit-grid kit-gap-4">
              {BASELINE_CHECKLIST.map((item, index) => (
                <Glass key={index} className="kit-p-4 kit-hover-lift">
                  <div className="kit-flex kit-items-center kit-gap-3">
                    <div className="kit-text-lg kit-text-brand">✓</div>
                    <div className="kit-text-lg kit-mr-2">{item.icon}</div>
                    <p className="kit-text-white-80">{item.text}</p>
                  </div>
                </Glass>
              ))}
            </div>
          </div>
        </Section>

        <GradientDivider />

        {/* Pricing (moved to bottom) */}
        <Section className="kit-py-16 kit-md-py-20 kit-animate-fade-in-up kit-animate-delay-1400">
          <div className="kit-mx-auto kit-max-w-4xl kit-text-center">
            <Glass className="kit-p-10 kit-hover-lift kit-border kit-border-brand kit-border-opacity-30 kit-bg-gradient-to-r kit-from-brand kit-from-opacity-5 kit-to-transparent">
              <h2 className="kit-text-3xl kit-font-bold kit-text-white kit-mb-6">30-Day Pilot</h2>
              <div className="kit-text-4xl kit-font-bold kit-text-brand kit-mb-2">$2,997</div>
              <p className="kit-text-lg kit-text-white-70 kit-mb-6">→ credited to annual</p>
              
              <div className="kit-flex kit-flex-wrap kit-justify-center kit-gap-3 kit-mb-8">
                <Badge className="kit-bg-green-500 kit-text-white">✅ 30-day guarantee</Badge>
                <ScarcityBadge isUrgent={isUrgent}>
                  {slotsLeft} pilot slots left this month
                </ScarcityBadge>
              </div>
              
              <a href="#get-kit">
                <Button className="kit-text-lg kit-px-8 kit-py-4">
                  Get the Calculator + 7 Fast‑Reply Scripts → Book 15‑min ROI Audit
                </Button>
              </a>
            </Glass>
          </div>
        </Section>

        <GradientDivider />

        {/* FAQ Section */}
        <Section className="kit-py-14 kit-animate-fade-in-up kit-animate-delay-1500">
          <div className="kit-mx-auto kit-max-w-4xl">
            <h2 className="kit-text-center kit-text-3xl kit-font-bold kit-text-white kit-mb-12">Frequently Asked Questions</h2>
            <div className="kit-space-y-4">
              {FAQ_ITEMS.map((item, index) => (
                <details key={index} className="kit-glass kit-overflow-hidden kit-transition-all kit-duration-300" open={index === 0}>
                  <summary className="kit-w-full kit-text-left kit-p-6 kit-flex kit-items-center kit-justify-between kit-hover-lift kit-cursor-pointer">
                    <div className="kit-flex kit-items-center kit-gap-3">
                      {index === 0 && <span className="kit-text-red-400">🛡</span>}
                      <h3 className="kit-text-lg kit-font-semibold kit-text-white">{item.question}</h3>
                    </div>
                    <span className="kit-text-2xl kit-text-white-70 kit-transition-transform kit-duration-300">+</span>
                  </summary>
                  <div className="kit-px-6 kit-pb-6 kit-text-white-70">{item.answer}</div>
                </details>
              ))}
            </div>
          </div>
        </Section>

        {/* Lead Form */}
        <Section id="get-kit" className="kit-py-10 kit-md-py-16 kit-animate-fade-in-up kit-animate-delay-1600">
          <div className="kit-mx-auto kit-max-w-2xl">
            <KitLeadForm />
          </div>
        </Section>

        {/* Sticky Footer CTA */}
        <div className="kit-fixed kit-bottom-0 kit-left-0 kit-right-0 kit-z-50 kit-bg-black kit-bg-opacity-90 kit-backdrop-blur-sm kit-border-t kit-border-white-10">
          <div className="kit-p-4">
            <div className="kit-flex kit-items-center kit-justify-between kit-max-w-4xl kit-mx-auto">
              <div className="kit-text-sm kit-text-white-70">
                ⚡ {slotsLeft} slots left this month · 30-day guarantee
              </div>
              <a href="#get-kit">
                <Button className="kit-text-sm kit-px-6 kit-py-2">
                  Get the Calculator + 7 Fast‑Reply Scripts → Book 15‑min ROI Audit
                </Button>
              </a>
            </div>
          </div>
        </div>

        <footer className="kit-pb-20 kit-pt-6 kit-text-center kit-text-sm kit-text-white-50">
          © {new Date().getFullYear()} AI FrontDesk · <a href="#" className="kit-link">Privacy</a> · <a href="#" className="kit-link">Terms</a> · <a href="#" className="kit-link">Contact</a>
        </footer>
      </main>
    </KitPageWrapper>
  )
}
