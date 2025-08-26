'use client';

import { useEffect } from 'react';
import ScarcityBar from '@/components/ScarcityBar';
import CalendarEmbed from '@/components/CalendarEmbed';
import StatCard from '@/components/StatCard';
import { trackEvent, TRACKING_EVENTS } from '@/lib/track';

export default function AuditPage() {
  useEffect(() => {
    // Track calendar view
    trackEvent('anonymous', TRACKING_EVENTS.VIEW_CALENDAR);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Scarcity Bar */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <ScarcityBar />
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Book Your 15-min ROI Audit
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Let's review your numbers, run a quick baseline, and see if you qualify for the 30-day pilot program.
            </p>
            <div className="bg-blue-50 rounded-lg p-6 max-w-2xl mx-auto">
              <h3 className="text-lg font-semibold text-blue-900 mb-2">
                What to expect:
              </h3>
              <ul className="text-left space-y-2 text-blue-800">
                <li>• Review your current inquiry volume and response times</li>
                <li>• Run a 7-day baseline to measure current performance</li>
                <li>• Calculate your potential revenue lift</li>
                <li>• Discuss pilot program eligibility and next steps</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Calendar Section */}
      <div className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <CalendarEmbed />
        </div>
      </div>

      {/* Proof Stats Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Results from Recent Pilots
            </h2>
            <p className="text-xl text-gray-600">
              See what other hotels have achieved with our solution
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <StatCard
              title="Response Time"
              value="< 60s"
              description="Average time to first response"
              icon="⚡"
            />
            <StatCard
              title="Booking Rate"
              value="+23%"
              description="Increase in inquiry to booking conversion"
              icon="📈"
            />
            <StatCard
              title="Revenue Lift"
              value="$12K/mo"
              description="Average additional monthly revenue"
              icon="💰"
            />
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Don't have the kit yet?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Get the calculator and scripts first, then come back to book your audit.
          </p>
          <a
            href="/kit"
            className="inline-block bg-blue-600 text-white py-3 px-8 rounded-lg hover:bg-blue-700 transition-colors text-lg font-semibold"
          >
            Get the Kit
          </a>
        </div>
      </div>
    </div>
  );
}
