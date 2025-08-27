'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { submitLead } from '../actions'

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

const Input = (
  { label, id, type = 'text', placeholder, required, value, onChange }:
  { label: string; id: string; type?: string; placeholder?: string; required?: boolean; value?: string; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void }
) => (
  <label htmlFor={id} className="kit-grid kit-gap-1">
    <span className="kit-text-sm kit-text-white-80">{label}{required && ' *'}</span>
    <input
      id={id}
      value={value}
      onChange={onChange}
      type={type}
      placeholder={placeholder}
      required={required}
      className="kit-input"
    />
  </label>
)

const ScarcityBadge = ({ children }: { children: React.ReactNode }) => (
  <div className="kit-inline-flex kit-items-center kit-gap-2 kit-bg-gradient-to-r kit-from-red-500 kit-to-orange-500 kit-text-white kit-px-3 kit-py-1 kit-rounded-full kit-text-xs kit-font-semibold kit-shadow-md kit-scarcity-urgent">
    <span className="kit-text-sm">⚡</span>
    {children}
  </div>
)

export default function KitLeadForm() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    role: '',
    phone: ''
  })
  const [showMoreDetails, setShowMoreDetails] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      const formDataObj = new FormData()
      Object.entries(formData).forEach(([key, value]) => {
        if (value) formDataObj.append(key, value)
      })
      
      const result = await submitLead(formDataObj)
      
      if (result.success) {
        // Reset form on success
        setFormData({ name: '', email: '', company: '', role: '', phone: '' })
        setIsSuccess(true)
        
        // Redirect to thank you page after a brief delay
        setTimeout(() => {
          router.push('/kit/thank-you')
        }, 1000)
      } else {
        // TODO: Show error message
        console.error('Submission failed:', result.error)
      }
    } catch (error) {
      console.error('Form submission error:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Glass className="kit-p-6 kit-md-p-8 kit-md-col-span-3">
      <h3 className="kit-text-xl kit-font-semibold kit-text-white">Get Your Kit Now</h3>
      <p className="kit-mt-1 kit-text-sm kit-text-white-70">Fast reply plus more same-day slots increases shows and direct bookings. You keep your number, we handle the install and routing.</p>
      <form onSubmit={handleSubmit} className="kit-mt-6 kit-grid kit-grid-cols-1 kit-gap-4 kit-sm-grid-cols-2">
        <Input 
          id="name" 
          label="Name" 
          required 
          placeholder="Your name" 
          value={formData.name}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange('name', e.target.value)}
        />
        <Input 
          id="email" 
          label="Email" 
          required 
          type="email" 
          placeholder="you@hotel.com" 
          value={formData.email}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange('email', e.target.value)}
        />
        
        {/* More Details Toggle */}
        <div className="kit-col-span-full">
          <button
            type="button"
            onClick={() => setShowMoreDetails(!showMoreDetails)}
            className="kit-text-sm kit-text-brand kit-flex kit-items-center kit-gap-2 kit-hover:kit-text-white-80 kit-transition-colors"
          >
            <span>{showMoreDetails ? '−' : '+'}</span>
            More details (optional)
          </button>
        </div>

        {/* Collapsible More Details */}
        {showMoreDetails && (
          <>
            <Input 
              id="company" 
              label="Hotel/Company" 
              placeholder="Hotel name" 
              value={formData.company}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange('company', e.target.value)}
            />
            <Input 
              id="role" 
              label="Role" 
              placeholder="Owner, GM, etc." 
              value={formData.role}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange('role', e.target.value)}
            />
            <Input 
              id="phone" 
              label="Phone (optional)" 
              placeholder="+1 (555) 123-4567" 
              value={formData.phone}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange('phone', e.target.value)}
            />
          </>
        )}

        <label className="kit-col-span-full kit-mt-2 kit-flex kit-items-start kit-gap-2 kit-text-sm kit-text-white-80">
          <input type="checkbox" className="kit-mt-1 kit-h-4 kit-w-4 kit-rounded kit-border-white-10 kit-bg-white-5" defaultChecked />
          I agree to receive the Missed Booking Calculator + 7 Fast‑Reply Scripts and related communications. I can unsubscribe at any time.
        </label>
        
        <div className="kit-col-span-full kit-mt-2">
          <div className="kit-flex kit-items-center kit-gap-3 kit-mb-3">
            <Button 
              type="submit" 
              className={`kit-flex-1 kit-sm-w-auto kit-cta-glow ${isSuccess ? 'kit-success-pulse' : ''}`}
            >
              {isSubmitting ? 'Submitting...' : isSuccess ? 'Success! Redirecting... ✓' : 'Get the Calculator + 7 Fast‑Reply Scripts → Book 15‑min ROI Audit'}
            </Button>
            <ScarcityBadge>5 slots left</ScarcityBadge>
          </div>
          <p className="kit-text-xs kit-text-white-60 kit-text-center kit-glow-attention">5 pilot slots left this month • 30-day guarantee</p>
        </div>
      </form>
    </Glass>
  )
}
