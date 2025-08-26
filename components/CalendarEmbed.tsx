'use client';

import { useEffect, useRef } from 'react';

interface CalendarEmbedProps {
  url?: string;
  className?: string;
}

export default function CalendarEmbed({ url, className = '' }: CalendarEmbedProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    // Track calendar view
    const trackCalendarView = async () => {
      try {
        await fetch('/api/track', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            lead_email: 'anonymous', // Will be updated when we have the email
            event: 'view_calendar',
            meta: { url }
          }),
        });
      } catch (error) {
        console.error('Failed to track calendar view:', error);
      }
    };

    trackCalendarView();
  }, [url]);

  const calUrl = url || process.env.NEXT_PUBLIC_CAL_COM_URL;

  if (!calUrl) {
    return (
      <div className={`bg-gray-100 rounded-lg p-8 text-center ${className}`}>
        <p className="text-gray-600">Calendar not configured</p>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-lg shadow-lg overflow-hidden ${className}`}>
      <iframe
        ref={iframeRef}
        src={calUrl}
        width="100%"
        height="700"
        frameBorder="0"
        className="w-full"
        title="Book your 15-min ROI audit"
      />
    </div>
  );
}
