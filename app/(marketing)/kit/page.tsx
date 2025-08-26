// app/kit/page.tsx
// Optimized Next.js App Router page with server component + client islands
// Static content renders on server, interactive parts hydrate on client

import './styles.css'
import KitCalculator from './_client/KitCalculator'
import KitLeadForm from './_client/KitLeadForm'
import KitPageWrapper from './_client/KitPageWrapper'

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
              <a href="#get-kit"><Button>Get the Kit</Button></a>
            </div>
          </Section>
        </div>

        {/* Hero */}
        <Section className="kit-py-14 kit-md-py-20">
          <div className="kit-mx-auto kit-max-w-3xl kit-text-center">
            <Badge className="kit-animate-bounce-in">Lead Magnet</Badge>
            <h1 className="kit-mt-4 kit-text-4xl kit-md-text-6xl kit-font-extrabold kit-text-white kit-animate-fade-in-up kit-animate-delay-200">
              Calculator + 7 Fast-Reply Scripts
            </h1>
            <p className="kit-mt-4 kit-text-white-70 kit-animate-fade-in-up kit-animate-delay-400">
              Get the kit, plug your numbers in minutes, then book a 15-min ROI audit to see if you qualify for the 30-day pilot.
            </p>
          </div>

          {/* Benefit pills */}
          <div className="kit-mx-auto kit-mt-8 kit-grid kit-max-w-3xl kit-grid-cols-1 kit-sm-grid-cols-2 kit-gap-3">
            {[
              'Estimate Mode works even if you have no data',
              '7 scripts to reply under 60 seconds on phone, WhatsApp, and web',
              'Baseline Kit to measure lift in 7 days',
              'Limited: 5 pilot slots this month'
            ].map((txt, index) => (
              <Glass key={txt} className={`kit-px-4 kit-py-3 kit-text-sm kit-text-white-80 kit-animate-fade-in-up kit-hover-lift kit-animate-delay-${(index + 1) * 100}`}>
                <div className="kit-flex kit-items-center kit-gap-2">
                  <span className="kit-h-2 kit-w-2 kit-rounded-full kit-bg-brand kit-animate-pulse"></span>
                  {txt}
                </div>
              </Glass>
            ))}
          </div>
        </Section>

        {/* Calculator - Client Component */}
        <Section className="kit-py-6 kit-md-py-10 kit-animate-fade-in-up kit-animate-delay-600">
          <KitCalculator />
        </Section>

        {/* Lead form + proof */}
        <Section id="get-kit" className="kit-py-10 kit-md-py-16 kit-animate-fade-in-up kit-animate-delay-800">
          <div className="kit-grid kit-grid-cols-1 kit-gap-6 kit-md-grid-cols-5">
            {/* Form - Client Component */}
            <KitLeadForm />

            {/* Proof cards - Server rendered */}
            <div className="kit-md-col-span-2 kit-grid kit-gap-4">
              <Glass className="kit-p-6 kit-animate-fade-in-up kit-hover-lift kit-animate-delay-900">
                <div className="kit-text-sm kit-text-white-80">Guarantee</div>
                <div className="kit-mt-1 kit-text-lg kit-font-bold kit-text-white">20% more booked and shown inquiries in 30 days or you do not pay</div>
              </Glass>
              <Glass className="kit-p-6 kit-animate-fade-in-up kit-hover-lift kit-animate-delay-1000">
                <div className="kit-text-sm kit-text-white-80">Pilot Availability</div>
                <div className="kit-mt-1 kit-text-lg kit-font-bold kit-text-white">5 pilot spots this month</div>
              </Glass>
              <Glass className="kit-p-6 kit-animate-fade-in-up kit-hover-lift kit-animate-delay-1100">
                <div className="kit-text-sm kit-text-white-80">What happens next</div>
                <ul className="kit-mt-2 kit-list-disc kit-pl-5 kit-text-sm kit-text-white-70">
                  <li>Instant access to the calculator sheet and 7 scripts</li>
                  <li>Thank-you page with calendar to book your 15-min ROI audit</li>
                  <li>We run a 7-day baseline and show your before/after stat card</li>
                </ul>
              </Glass>
            </div>
          </div>
        </Section>

        {/* Baseline steps */}
        <Section className="kit-py-14 kit-animate-fade-in-up kit-animate-delay-1200">
          <h3 className="kit-text-center kit-text-2xl kit-font-bold kit-text-white kit-animate-fade-in-up">Measure Your Lift in 7 Days</h3>
          <div className="kit-mt-6 kit-grid kit-gap-4 kit-md-grid-cols-2">
            {[
              'Create unique tracking per channel: phone, WhatsApp, web chat',
              'Log daily: inquiries, missed or unanswered, time to first contact, booked, shown, revenue',
              'Add self-scheduling link everywhere',
              'Offer same or next day options to pull forward',
              'Target under 60 seconds for first response where possible',
              'Document before and after with timestamps and screenshots',
              'Prepare a stat card: response time, saved calls → bookings, revenue delta'
            ].map((step, i) => (
              <Glass key={i} className={`kit-flex kit-items-center kit-gap-4 kit-p-5 kit-animate-fade-in-up kit-hover-lift kit-animate-delay-${1300 + (i * 100)}`}>
                <div className="kit-grid kit-h-10 kit-w-10 kit-place-items-center kit-rounded-xl kit-bg-brand kit-font-bold kit-text-white kit-animate-bounce-in">{i + 1}</div>
                <div className="kit-text-white-80">{step}</div>
              </Glass>
            ))}
          </div>
        </Section>

        <footer className="kit-pb-12 kit-pt-6 kit-text-center kit-text-sm kit-text-white-50">
          © {new Date().getFullYear()} AI FrontDesk · <a href="#" className="kit-link">Privacy</a> · <a href="#" className="kit-link">Terms</a> · <a href="#" className="kit-link">Contact</a>
        </footer>
      </main>
    </KitPageWrapper>
  )
}
