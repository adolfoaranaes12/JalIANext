export async function trackEvent(leadEmail: string, event: string, meta?: any) {
  try {
    const response = await fetch('/api/track', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        lead_email: leadEmail,
        event,
        meta,
      }),
    });

    if (!response.ok) {
      console.error('Failed to track event:', event);
    }

    return response.ok;
  } catch (error) {
    console.error('Error tracking event:', error);
    return false;
  }
}

export const TRACKING_EVENTS = {
  OPT_IN: 'opt_in',
  DOWNLOAD_KIT: 'download_kit',
  VIEW_CALENDAR: 'view_calendar',
  BOOKED_CALL: 'booked_call',
} as const;
