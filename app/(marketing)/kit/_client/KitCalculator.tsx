'use client'

import { useMemo, useState } from 'react'

/**
 * Tiny Design Primitives
 */
function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ')
}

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

const Toggle = ({ label, helper, value, onChange, impact }: { label: string; helper?: string; value: boolean; onChange: (v: boolean) => void; impact?: string }) => (
  <Glass className="kit-p-4">
    <div className="kit-flex kit-items-start kit-justify-between kit-gap-4">
      <div>
        <div className="kit-text-sm kit-font-medium kit-text-white-90">{label}</div>
        {helper && <p className="kit-text-xs kit-text-white-60">{helper}</p>}
        {impact && <p className="kit-mt-2 kit-text-xs kit-text-amber">{impact}</p>}
      </div>
      <button
        type="button"
        onClick={() => onChange(!value)}
        aria-pressed={value}
        className="kit-toggle"
      >
        <span className={cn('kit-toggle-span', value && 'kit-toggle-active')} />
      </button>
    </div>
  </Glass>
)

const Stat = ({ k, v, icon, hint }: { k: string; v: string; icon?: React.ReactNode; hint?: string }) => (
  <Glass className="kit-p-5">
    <div className="kit-flex kit-items-center kit-gap-3">
      {icon}
      <div>
        <div className="kit-text-xs kit-text-white-60 kit-uppercase">{k}</div>
        <div className="kit-text-2xl kit-font-extrabold kit-text-white">{v}</div>
        {hint && <div className="kit-text-xs kit-text-white-60">{hint}</div>}
      </div>
    </div>
  </Glass>
)

export default function KitCalculator() {
  const [afterHours, setAfterHours] = useState(true)
  const [sub5, setSub5] = useState(true)
  const [selfSched, setSelfSched] = useState(true)
  const [pullForward, setPullForward] = useState(true)
  const [otaHeavy, setOtaHeavy] = useState(true)

  const baseInquiries = 200

  const lift = useMemo(() => {
    const w = (x: boolean, n: number) => (x ? n : 0)
    const total = w(afterHours, 0.08) + w(sub5, 0.12) + w(selfSched, 0.06) + w(pullForward, 0.07) + w(otaHeavy, 0.05)
    const low = Math.round(baseInquiries * (total * 0.5))
    const high = Math.round(baseInquiries * total)
    return { pct: Math.round(total * 100), low, high }
  }, [afterHours, sub5, selfSched, pullForward, otaHeavy])

  return (
    <div className="kit-grid kit-grid-cols-1 kit-gap-6 kit-lg-grid-cols-2">
      <Glass className="kit-p-6 kit-md-p-8">
        <div className="kit-mb-6">
          <h2 className="kit-text-2xl kit-font-bold kit-text-white">Interactive Calculator</h2>
          <p className="kit-text-sm kit-text-white-70">Answer a few questions to see your potential revenue lift (works even with no data).</p>
          <p className="kit-mt-2 kit-text-xs kit-text-white-50">{[afterHours, sub5, selfSched, pullForward, otaHeavy].filter(Boolean).length} of 5 optimizations selected</p>
        </div>
        <div className="kit-grid kit-gap-4">
          <Toggle label="After-hours coverage" helper="Handle inquiries outside business hours" value={afterHours} onChange={setAfterHours} impact="~8% impact" />
          <Toggle label="Under 5-minute response" helper="Faster replies reduce dropoff" value={sub5} onChange={setSub5} impact="~12% impact" />
          <Toggle label="Self-scheduling available" helper="Guests book in one tap" value={selfSched} onChange={setSelfSched} impact="~6% impact" />
          <Toggle label="Same/next-day slots" helper="Pull forward to today or tomorrow" value={pullForward} onChange={setPullForward} impact="~7% impact" />
          <Toggle label="OTA-heavy right now" helper="Recapture direct bookings" value={otaHeavy} onChange={setOtaHeavy} impact="~5% impact" />
        </div>
      </Glass>

      <div className="kit-grid kit-content-start kit-gap-4">
        <div aria-live="polite">
          <Stat k="Potential lift" v={`${lift.pct}%`} hint="Booking increase" />
          <Stat k="Extra booked inquiries/month" v={`${lift.low}–${lift.high}`} hint="Conservative range until baseline" />
        </div>
        <Glass className="kit-p-5">
          <p className="kit-text-sm kit-text-white-70">We will replace estimates with your 7-day baseline. Book the audit to see live math and qualify for the pilot.</p>
          <div className="kit-mt-4"><a href="#get-kit"><Button>Book 15-min ROI Audit</Button></a></div>
        </Glass>
      </div>
    </div>
  )
}
