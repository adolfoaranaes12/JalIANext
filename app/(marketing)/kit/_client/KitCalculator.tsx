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

const Toggle = ({ label, helper, value, onChange, impact, icon, isPrimary = false }: { 
  label: string; 
  helper?: string; 
  value: boolean; 
  onChange: (v: boolean) => void; 
  impact?: string;
  icon?: string;
  isPrimary?: boolean;
}) => (
  <Glass className={cn(
    "kit-p-4 kit-transition-all kit-duration-300", 
    isPrimary && "kit-border-2 kit-border-brand kit-border-opacity-50 kit-bg-gradient-to-r kit-from-brand kit-from-opacity-10 kit-to-blue-500 kit-to-opacity-5 kit-shadow-lg kit-shadow-brand kit-shadow-opacity-20"
  )}>
    <div className="kit-flex kit-items-start kit-justify-between kit-gap-4">
      <div className="kit-flex kit-items-start kit-gap-3">
        {icon && <span className={cn("kit-text-xl kit-mt-0.5", isPrimary && "kit-text-brand")}>{icon}</span>}
        <div>
          <div className={cn(
            "kit-text-sm kit-font-medium kit-transition-colors", 
            isPrimary ? "kit-text-white kit-font-semibold" : "kit-text-white-90"
          )}>{label}</div>
          {helper && <p className={cn("kit-text-xs", isPrimary ? "kit-text-white-80" : "kit-text-white-60")}>{helper}</p>}
          {impact && <p className={cn("kit-mt-2 kit-text-xs kit-font-medium", isPrimary ? "kit-text-amber-300" : "kit-text-amber")}>{impact}</p>}
        </div>
      </div>
      <button
        type="button"
        onClick={() => onChange(!value)}
        aria-pressed={value}
        className={cn(
          "kit-toggle kit-transition-all kit-duration-300",
          isPrimary && "kit-scale-110"
        )}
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
  const [hasInputData, setHasInputData] = useState(false)
  const [showInquiryInput, setShowInquiryInput] = useState(false)
  const [manualInquiries, setManualInquiries] = useState('')
  const [availabilityExpansion, setAvailabilityExpansion] = useState(true)
  const [speedToFirstContact, setSpeedToFirstContact] = useState(true)
  const [speedToFirstAppointment, setSpeedToFirstAppointment] = useState(true)
  const [selfScheduling, setSelfScheduling] = useState(true)
  const [directVsOta, setDirectVsOta] = useState(true)

  // Always use 200 as default, or user input if provided
  const baseInquiries = hasInputData && manualInquiries ? parseInt(manualInquiries) || 200 : 200

  const lift = useMemo(() => {
    const w = (x: boolean, n: number) => (x ? n : 0)
    // Availability First, Speed Second - reweighted coefficients (biggest levers)
    const total = w(availabilityExpansion, 0.25) + w(speedToFirstContact, 0.20) + w(speedToFirstAppointment, 0.15) + w(selfScheduling, 0.10) + w(directVsOta, 0.05)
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
    const fastPathTotal = w(true, 0.25) + w(true, 0.20) + w(true, 0.15) + w(true, 0.10) + w(true, 0.05)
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

  const handleInquiryChange = (value: string) => {
    setManualInquiries(value)
    if (value && parseInt(value) > 0) {
      setHasInputData(true)
    } else {
      setHasInputData(false)
    }
  }

  const handleToggleInput = (show: boolean) => {
    setShowInquiryInput(show)
    if (!show) {
      // When toggling off, reset to default and clear manual input
      setManualInquiries('')
      setHasInputData(false)
    }
  }

  return (
    <div className="kit-grid kit-grid-cols-1 kit-gap-6 kit-lg-grid-cols-2">
      <Glass className="kit-p-6 kit-md-p-8 kit-animate-slide-in-left kit-hover-lift">
        <div className="kit-mb-6">
          <h2 className="kit-text-2xl kit-font-bold kit-text-white kit-animate-fade-in-up">Your Revenue Calculator</h2>
          <p className="kit-text-sm kit-text-white-70 kit-animate-fade-in-up kit-animate-delay-100">
            {hasInputData ? 'Using your actual data for accurate results.' : 'Using conservative estimates. Enter your data for more accuracy.'}
          </p>
        </div>

        {/* Monthly Inquiries Toggle */}
        <div className="kit-mb-6">
          <Toggle 
            label="I have my monthly inquiry numbers" 
            helper="Toggle to enter your actual monthly inquiries, or use our default estimate of 200"
            value={showInquiryInput} 
            onChange={handleToggleInput}
            impact="More accurate results"
            icon="📊"
            isPrimary={false}
          />
        </div>

        {/* Monthly Inquiries Input (conditional) */}
        {showInquiryInput && (
          <div className="kit-mb-6">
            <Input
              label="Monthly Inquiries"
              value={manualInquiries}
              onChange={handleInquiryChange}
              placeholder="200"
              min={1}
              max={10000}
            />
            {!hasInputData && (
              <div className="kit-mt-2 kit-text-xs kit-text-amber kit-font-medium">
                💡 Enter your actual monthly inquiries for more accurate results.
              </div>
            )}
          </div>
        )}

        {!showInquiryInput && (
          <div className="kit-mb-6">
            <Glass className="kit-p-4 kit-text-center kit-border kit-border-amber kit-border-opacity-30 kit-bg-amber kit-bg-opacity-10">
              <p className="kit-text-sm kit-text-amber kit-font-medium">
                💡 Using default estimate of 200 inquiries. Toggle above to enter your actual numbers for more accurate results.
              </p>
            </Glass>
          </div>
        )}

        <div className="kit-grid kit-gap-4">
          <Toggle 
            label="Availability Expansion" 
            helper="More days, hours, and slots + clear visibility" 
            value={availabilityExpansion} 
            onChange={setAvailabilityExpansion} 
            impact="~25% impact - Biggest lever" 
            icon="📅"
            isPrimary={true}
          />
          <Toggle 
            label="Speed to First Contact" 
            helper="Sub-5 min; bonus under 60s" 
            value={speedToFirstContact} 
            onChange={setSpeedToFirstContact} 
            impact="~20% impact - Second biggest lever" 
            icon="⚡"
            isPrimary={true}
          />
          <Toggle 
            label="Speed to First Appointment" 
            helper="Pull-forward: same/next day" 
            value={speedToFirstAppointment} 
            onChange={setSpeedToFirstAppointment} 
            impact="~15% impact" 
            icon="🚀"
          />
          <Toggle 
            label="Self-Scheduling" 
            helper="Friction killer" 
            value={selfScheduling} 
            onChange={setSelfScheduling} 
            impact="~10% impact" 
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

      <div className="kit-grid kit-content-start kit-gap-4" aria-live="polite">
        <div>
          <Stat 
            k="Your Conservative Booking Lift" 
            v={`${animatedLiftPct}%`} 
            hint="Booking increase" 
            animate={true}
            icon="📈"
          />
          <Stat k="Extra booked inquiries/month" v={`${lift.low}–${lift.high}`} hint="Conservative range until baseline" />
          <Stat 
            k={hasInputData ? "Based on your data" : "Using estimate"} 
            v={`${baseInquiries} inquiries`} 
            hint={hasInputData ? "Your actual monthly volume" : "Conservative default estimate"} 
          />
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
              <div className="kit-text-xs kit-text-white-90 kit-mb-1 kit-font-medium">Fast Path</div>
              <div className="kit-text-xl kit-font-bold kit-text-white">{fastPathLift.fastPath.pct}%</div>
              <div className="kit-text-xs kit-text-white-80">{fastPathLift.fastPath.low}–{fastPathLift.fastPath.high} extra</div>
            </div>
          </div>
          <div className="kit-mt-4 kit-p-3 kit-bg-amber kit-bg-opacity-10 kit-rounded-lg kit-border kit-border-amber kit-border-opacity-20">
            <div className="kit-text-xs kit-text-amber kit-font-medium">
              {hasInputData ? "Your data → replaced by 7‑day baseline" : "Conservative defaults → replaced by 7‑day baseline"}
            </div>
          </div>
        </Glass>

        <Glass className="kit-p-5 kit-animate-slide-in-right kit-hover-lift">
          <p className="kit-text-sm kit-text-white-70">
            {hasInputData 
              ? "Great! Using your actual data gives us a more accurate picture. Book the audit to see live math and qualify for the pilot."
              : "This is a conservative estimate. Toggle above to enter your actual monthly inquiries for more accurate results, or book the audit for a free baseline setup."
            }
          </p>
          <div className="kit-mt-4"><a href="#get-kit"><Button className="kit-cta-glow">Get the Calculator + 7 Fast‑Reply Scripts → Book 15‑min ROI Audit</Button></a></div>
        </Glass>
      </div>
    </div>
  )
}