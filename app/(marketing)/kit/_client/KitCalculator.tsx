'use client'

import { useMemo, useState, useEffect } from 'react'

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

const Toggle = ({ label, helper, value, onChange, impact, icon }: { 
  label: string; 
  helper?: string; 
  value: boolean; 
  onChange: (v: boolean) => void; 
  impact?: string;
  icon?: string;
}) => (
  <Glass className="kit-p-4">
    <div className="kit-flex kit-items-start kit-justify-between kit-gap-4">
      <div className="kit-flex kit-items-start kit-gap-3">
        {icon && <span className="kit-text-xl kit-mt-0.5">{icon}</span>}
        <div>
          <div className="kit-text-sm kit-font-medium kit-text-white-90">{label}</div>
          {helper && <p className="kit-text-xs kit-text-white-60">{helper}</p>}
          {impact && <p className="kit-mt-2 kit-text-xs kit-text-amber">{impact}</p>}
        </div>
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

const Stat = ({ k, v, icon, hint, animate = false }: { 
  k: string; 
  v: string; 
  icon?: React.ReactNode; 
  hint?: string;
  animate?: boolean;
}) => (
  <Glass className="kit-p-5 kit-hover-lift kit-animate-scale-in">
    <div className="kit-flex kit-items-center kit-gap-3">
      {icon}
      <div>
        <div className="kit-text-xs kit-text-white-60 kit-uppercase">{k}</div>
        <div className={cn("kit-text-2xl kit-font-extrabold kit-text-white", animate && "kit-count-up")}>
          {v}
          {animate && v.includes('%') && parseInt(v) > 0 && (
            <span className="kit-text-green-400 kit-ml-2">↑</span>
          )}
        </div>
        {hint && <div className="kit-text-xs kit-text-white-60">{hint}</div>}
      </div>
    </div>
  </Glass>
)

// Count-up animation hook
const useCountUp = (end: number, duration: number = 2000) => {
  const [count, setCount] = useState(0)
  
  useEffect(() => {
    let startTime: number
    let animationFrame: number
    
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)
      const currentCount = Math.floor(progress * end)
      
      setCount(currentCount)
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }
    
    animationFrame = requestAnimationFrame(animate)
    
    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame)
      }
    }
  }, [end, duration])
  
  return count
}

export default function KitCalculator() {
  const [useManualInput, setUseManualInput] = useState(false)
  const [manualInquiries, setManualInquiries] = useState('200')
  const [availabilityExpansion, setAvailabilityExpansion] = useState(true)
  const [speedToFirstContact, setSpeedToFirstContact] = useState(true)
  const [speedToFirstAppointment, setSpeedToFirstAppointment] = useState(true)
  const [selfScheduling, setSelfScheduling] = useState(true)
  const [directVsOta, setDirectVsOta] = useState(true)

  const baseInquiries = useManualInput ? parseInt(manualInquiries) || 200 : 200

  const lift = useMemo(() => {
    const w = (x: boolean, n: number) => (x ? n : 0)
    // Availability First, Speed Second - reweighted coefficients
    const total = w(availabilityExpansion, 0.15) + w(speedToFirstContact, 0.10) + w(speedToFirstAppointment, 0.08) + w(selfScheduling, 0.06) + w(directVsOta, 0.05)
    const low = Math.round(baseInquiries * (total * 0.5))
    const high = Math.round(baseInquiries * total)
    return { pct: Math.round(total * 100), low, high }
  }, [availabilityExpansion, speedToFirstContact, speedToFirstAppointment, selfScheduling, directVsOta, baseInquiries])

  // Animated count-up for lift percentage
  const animatedLiftPct = useCountUp(lift.pct, 1500)

  // Calculate Fast Path vs Baseline comparison
  const fastPathLift = useMemo(() => {
    const w = (x: boolean, n: number) => (x ? n : 0)
    // Fast Path: All optimizations enabled
    const fastPathTotal = w(true, 0.15) + w(true, 0.10) + w(true, 0.08) + w(true, 0.06) + w(true, 0.05)
    const fastPathLow = Math.round(baseInquiries * (fastPathTotal * 0.5))
    const fastPathHigh = Math.round(baseInquiries * fastPathTotal)
    
    // Baseline: No optimizations
    const baselineTotal = 0
    const baselineLow = Math.round(baseInquiries * (baselineTotal * 0.5))
    const baselineHigh = Math.round(baseInquiries * baselineTotal)
    
    return { 
      fastPath: { pct: Math.round(fastPathTotal * 100), low: fastPathLow, high: fastPathHigh },
      baseline: { pct: Math.round(baselineTotal * 100), low: baselineLow, high: baselineHigh }
    }
  }, [baseInquiries])

  return (
    <div className="kit-grid kit-grid-cols-1 kit-gap-6 kit-lg-grid-cols-2">
      <Glass className="kit-p-6 kit-md-p-8 kit-animate-slide-in-left kit-hover-lift">
        <div className="kit-mb-6">
          <h2 className="kit-text-2xl kit-font-bold kit-text-white kit-animate-fade-in-up">Your Revenue Calculator</h2>
          <p className="kit-text-sm kit-text-white-70 kit-animate-fade-in-up kit-animate-delay-100">
            {useManualInput 
              ? 'Using your actual data for precise estimates.' 
              : 'See your potential booking increase with AI FrontDesk (works even with no data).'
            }
          </p>
          <p className="kit-mt-2 kit-text-xs kit-text-white-50 kit-animate-fade-in-up kit-animate-delay-200">
            {[availabilityExpansion, speedToFirstContact, speedToFirstAppointment, selfScheduling, directVsOta].filter(Boolean).length} of 5 optimizations selected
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
            icon="📊"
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
          <Toggle 
            label="Availability Expansion" 
            helper="More days, hours, and slots + clear visibility" 
            value={availabilityExpansion} 
            onChange={setAvailabilityExpansion} 
            impact="~15% impact" 
            icon="📅"
          />
          <Toggle 
            label="Speed to First Contact" 
            helper="Sub-5 min; bonus under 60s" 
            value={speedToFirstContact} 
            onChange={setSpeedToFirstContact} 
            impact="~10% impact" 
            icon="⚡"
          />
          <Toggle 
            label="Speed to First Appointment" 
            helper="Pull-forward: same/next day" 
            value={speedToFirstAppointment} 
            onChange={setSpeedToFirstAppointment} 
            impact="~8% impact" 
            icon="🚀"
          />
          <Toggle 
            label="Self-Scheduling" 
            helper="Friction killer" 
            value={selfScheduling} 
            onChange={setSelfScheduling} 
            impact="~6% impact" 
            icon="✅"
          />
          <Toggle 
            label="Direct vs OTA Recapture" 
            helper="Hotel-specific add-on" 
            value={directVsOta} 
            onChange={setDirectVsOta} 
            impact="~5% impact" 
            icon="🏨"
          />
        </div>
      </Glass>

      <div className="kit-grid kit-content-start kit-gap-4">
        <div aria-live="polite">
          <Stat 
            k="Potential lift" 
            v={`${animatedLiftPct}%`} 
            hint="Booking increase" 
            animate={true}
            icon="📈"
          />
          <Stat k="Extra booked inquiries/month" v={`${lift.low}–${lift.high}`} hint="Conservative range until baseline" />
          {useManualInput && (
            <Stat 
              k="Based on your data" 
              v={`${baseInquiries} inquiries`} 
              hint={`Instead of default ${200}`} 
            />
          )}
        </div>

        {/* Redesigned Fast Path vs Baseline Stat Card */}
        <Glass className="kit-p-6 kit-animate-slide-in-right kit-hover-lift">
          <div className="kit-mb-4">
            <div className="kit-text-sm kit-font-medium kit-text-white-90">Baseline vs Fast Path</div>
            <div className="kit-text-xs kit-text-white-60">Maximum potential with all optimizations</div>
          </div>
          <div className="kit-grid kit-grid-cols-2 kit-gap-4">
            <div className="kit-text-center kit-p-3 kit-bg-white-5 kit-rounded-lg">
              <div className="kit-text-xs kit-text-white-60 kit-mb-1">Baseline</div>
              <div className="kit-text-xl kit-font-bold kit-text-white-50">{fastPathLift.baseline.pct}%</div>
              <div className="kit-text-xs kit-text-white-60">{fastPathLift.baseline.low}–{fastPathLift.baseline.high} extra</div>
            </div>
            <div className="kit-text-center kit-p-3 kit-bg-brand kit-bg-opacity-20 kit-rounded-lg kit-border kit-border-brand kit-border-opacity-30">
              <div className="kit-text-xs kit-text-white-60 kit-mb-1">Fast Path</div>
              <div className="kit-text-xl kit-font-bold kit-text-brand">{fastPathLift.fastPath.pct}%</div>
              <div className="kit-text-xs kit-text-white-60">{fastPathLift.fastPath.low}–{fastPathLift.fastPath.high} extra</div>
            </div>
          </div>
          <div className="kit-mt-4 kit-p-3 kit-bg-amber kit-bg-opacity-10 kit-rounded-lg kit-border kit-border-amber kit-border-opacity-20">
            <div className="kit-text-xs kit-text-amber kit-font-medium">5 pilot slots left this month—results guaranteed in 30 days.</div>
          </div>
        </Glass>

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