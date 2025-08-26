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

const Input = ({ label, value, onChange, placeholder, type = 'number', min = 0, max = 10000 }: { 
  label: string; 
  value: string; 
  onChange: (v: string) => void; 
  placeholder?: string;
  type?: string;
  min?: number;
  max?: number;
}) => (
  <Glass className="kit-p-4">
    <div className="kit-flex kit-items-center kit-justify-between kit-gap-4">
      <div>
        <div className="kit-text-sm kit-font-medium kit-text-white-90">{label}</div>
        <p className="kit-text-xs kit-text-white-60">Your actual monthly inquiries</p>
      </div>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        min={min}
        max={max}
        className="kit-input kit-w-24 kit-text-right kit-font-bold kit-text-white kit-bg-white-10 kit-border kit-border-white-20 kit-rounded-lg kit-px-3 kit-py-2 kit-text-sm focus:kit-outline-none focus:kit-ring-2 focus:kit-ring-brand"
      />
    </div>
  </Glass>
)

const Stat = ({ k, v, icon, hint }: { k: string; v: string; icon?: React.ReactNode; hint?: string }) => (
  <Glass className="kit-p-5 kit-hover-lift kit-animate-scale-in">
    <div className="kit-flex kit-items-center kit-gap-3">
      {icon}
      <div>
        <div className="kit-text-xs kit-text-white-60 kit-uppercase">{k}</div>
        <div className="kit-text-2xl kit-font-extrabold kit-text-white kit-count-up">{v}</div>
        {hint && <div className="kit-text-xs kit-text-white-60">{hint}</div>}
      </div>
    </div>
  </Glass>
)

export default function KitCalculator() {
  const [useManualInput, setUseManualInput] = useState(false)
  const [manualInquiries, setManualInquiries] = useState('200')
  const [afterHours, setAfterHours] = useState(true)
  const [sub5, setSub5] = useState(true)
  const [selfSched, setSelfSched] = useState(true)
  const [pullForward, setPullForward] = useState(true)
  const [otaHeavy, setOtaHeavy] = useState(true)

  const baseInquiries = useManualInput ? parseInt(manualInquiries) || 200 : 200

  const lift = useMemo(() => {
    const w = (x: boolean, n: number) => (x ? n : 0)
    const total = w(afterHours, 0.08) + w(sub5, 0.12) + w(selfSched, 0.06) + w(pullForward, 0.07) + w(otaHeavy, 0.05)
    const low = Math.round(baseInquiries * (total * 0.5))
    const high = Math.round(baseInquiries * total)
    return { pct: Math.round(total * 100), low, high }
  }, [afterHours, sub5, selfSched, pullForward, otaHeavy, baseInquiries])

  return (
    <div className="kit-grid kit-grid-cols-1 kit-gap-6 kit-lg-grid-cols-2">
      <Glass className="kit-p-6 kit-md-p-8 kit-animate-slide-in-left kit-hover-lift">
        <div className="kit-mb-6">
          <h2 className="kit-text-2xl kit-font-bold kit-text-white kit-animate-fade-in-up">Interactive Calculator</h2>
          <p className="kit-text-sm kit-text-white-70 kit-animate-fade-in-up kit-animate-delay-100">
            {useManualInput 
              ? 'Use your actual data for more accurate estimates.' 
              : 'Answer a few questions to see your potential revenue lift (works even with no data).'
            }
          </p>
          <p className="kit-mt-2 kit-text-xs kit-text-white-50 kit-animate-fade-in-up kit-animate-delay-200">
            {[afterHours, sub5, selfSched, pullForward, otaHeavy].filter(Boolean).length} of 5 optimizations selected
          </p>
        </div>

        {/* Manual Input Toggle */}
        <div className="kit-mb-6">
          <Toggle 
            label="I have my monthly inquiry data" 
            helper="Toggle to input your actual monthly inquiries instead of using the default estimate" 
            value={useManualInput} 
            onChange={setUseManualInput}
            impact="More accurate calculations"
          />
        </div>

        {/* Manual Input Field */}
        {useManualInput && (
          <div className="kit-mb-6">
            <Input
              label="Monthly Inquiries"
              value={manualInquiries}
              onChange={setManualInquiries}
              placeholder="200"
              min={1}
              max={10000}
            />
          </div>
        )}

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
          {useManualInput && (
            <Stat 
              k="Based on your data" 
              v={`${baseInquiries} inquiries`} 
              hint={`Instead of default ${200}`} 
            />
          )}
        </div>
        <Glass className="kit-p-5 kit-animate-slide-in-right kit-hover-lift">
          <p className="kit-text-sm kit-text-white-70">
            {useManualInput 
              ? 'Great! Using your actual data gives us a more accurate picture. Book the audit to see live math and qualify for the pilot.'
              : 'We will replace estimates with your 7-day baseline. Book the audit to see live math and qualify for the pilot.'
            }
          </p>
          <div className="kit-mt-4"><a href="#get-kit"><Button>Book 15-min ROI Audit</Button></a></div>
        </Glass>
      </div>
    </div>
  )
}