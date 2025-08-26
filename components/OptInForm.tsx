'use client';

import { useState } from 'react';
import { z } from 'zod';
import { trackEvent, TRACKING_EVENTS } from '@/lib/track';

const formSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Valid email is required'),
  role: z.string().optional(),
  company: z.string().optional(),
  phone: z.string().optional(),
  consent: z.boolean().refine(val => val, 'You must agree to receive the kit'),
});

type FormData = z.infer<typeof formSchema>;

export default function OptInForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    role: '',
    company: '',
    phone: '',
    consent: false,
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [leadEmail, setLeadEmail] = useState('');

  const handleInputChange = (field: keyof FormData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});

    try {
      const validatedData = formSchema.parse(formData);
      
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validatedData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to submit');
      }

      setLeadEmail(validatedData.email);
      setIsSuccess(true);
      
      // Track the opt-in event
      await trackEvent(validatedData.email, TRACKING_EVENTS.OPT_IN, {
        name: validatedData.name,
        company: validatedData.company,
        role: validatedData.role,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors: Record<string, string> = {};
        error.issues.forEach(err => {
          if (err.path[0]) {
            fieldErrors[err.path[0] as string] = err.message;
          }
        });
        setErrors(fieldErrors);
      } else {
        setErrors({ email: 'Failed to submit. Please try again.' });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAssetClick = async (assetType: string) => {
    if (leadEmail) {
      await trackEvent(leadEmail, TRACKING_EVENTS.DOWNLOAD_KIT, { asset_type: assetType });
    }
  };

  if (isSuccess) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-green-800 mb-4">
          ✅ Your kit is on the way!
        </h3>
        <p className="text-green-700 mb-6">
          Check your email for the calculator, scripts, and walkthrough video.
        </p>
        
        <div className="space-y-3">
          <a
            href={process.env.NEXT_PUBLIC_GOOGLE_SHEET_KIT_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => handleAssetClick('calculator')}
            className="block w-full bg-blue-600 text-white text-center py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors"
          >
            📊 Open Calculator
          </a>
          
          <a
            href="/kit/scripts"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => handleAssetClick('scripts')}
            className="block w-full bg-green-600 text-white text-center py-3 px-4 rounded-lg hover:bg-green-700 transition-colors"
          >
            📝 View 7 Scripts
          </a>
          
          <a
            href={process.env.NEXT_PUBLIC_LOOM_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => handleAssetClick('video')}
            className="block w-full bg-red-600 text-white text-center py-3 px-4 rounded-lg hover:bg-red-700 transition-colors"
          >
            🎥 Watch Walkthrough
          </a>
          
          <a
            href="/audit"
            className="block w-full bg-purple-600 text-white text-center py-3 px-4 rounded-lg hover:bg-purple-700 transition-colors"
          >
            📅 Book 15-min ROI Audit
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
          Name *
        </label>
        <input
          type="text"
          id="name"
          value={formData.name}
          onChange={(e) => handleInputChange('name', e.target.value)}
          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
            errors.name ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Your name"
        />
        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
          Email *
        </label>
        <input
          type="email"
          id="email"
          value={formData.email}
          onChange={(e) => handleInputChange('email', e.target.value)}
          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
            errors.email ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="your@email.com"
        />
        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">
          Hotel/Company
        </label>
        <input
          type="text"
          id="company"
          value={formData.company}
          onChange={(e) => handleInputChange('company', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Your hotel name"
        />
      </div>

      <div>
        <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">
          Role
        </label>
        <input
          type="text"
          id="role"
          value={formData.role}
          onChange={(e) => handleInputChange('role', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Manager, Owner, etc."
        />
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
          Phone (optional)
        </label>
        <input
          type="tel"
          id="phone"
          value={formData.phone}
          onChange={(e) => handleInputChange('phone', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="+1 (555) 123-4567"
        />
      </div>

      <div className="flex items-start">
        <input
          type="checkbox"
          id="consent"
          checked={formData.consent}
          onChange={(e) => handleInputChange('consent', e.target.checked)}
          className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
        />
        <label htmlFor="consent" className="ml-2 text-sm text-gray-700">
          I agree to receive the Missed Booking Revenue Kit and related communications. I can unsubscribe at any time.
        </label>
      </div>
      {errors.consent && <p className="text-red-500 text-sm">{errors.consent}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {isSubmitting ? 'Sending...' : 'Get the Kit'}
      </button>
    </form>
  );
}
