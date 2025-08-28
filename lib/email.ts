import { Resend } from 'resend';

const resendApiKey = process.env.RESEND_API_KEY;
const resend = resendApiKey && !resendApiKey.includes('your_resend_api_key_here') 
  ? new Resend(resendApiKey) 
  : null;

export async function sendKitEmail(email: string, name: string) {
  // If Resend is not configured, just log and return success
  if (!resend) {
    console.log(`Mock email sent to ${email} for ${name}`);
    return { id: 'mock-email-id' };
  }

  const googleSheetUrl = process.env.GOOGLE_SHEET_KIT_URL;
  const loomUrl = process.env.LOOM_URL;
  const scriptsUrl = `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/kit/scripts`;

  try {
    const { data, error } = await resend.emails.send({
      from: 'AI Frontdesk <noreply@yourdomain.com>',
      to: [email],
      subject: 'Your Missed Booking Revenue Kit is ready',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2>Hi ${name},</h2>
          <p>Your Missed Booking Revenue Kit is ready! Here are your assets:</p>
          
          <h3>📊 Calculator & Tracking</h3>
          <p><a href="${googleSheetUrl}" style="background: #007bff; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">Open Google Sheet Calculator</a></p>
          
          <h3>📝 Fast-Reply Scripts</h3>
          <p><a href="${scriptsUrl}" style="background: #28a745; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">View 7 Scripts</a></p>
          
          <h3>🎥 5-Minute Walkthrough</h3>
          <p><a href="${loomUrl}" style="background: #dc3545; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">Watch Loom Video</a></p>
          
          <hr style="margin: 30px 0;">
          
          <h3>Next Steps:</h3>
          <ol>
            <li>Plug your numbers into the calculator (Estimate Mode works with no data)</li>
            <li>Review the 7 scripts for phone, WhatsApp, and web chat</li>
            <li>Watch the 5-minute walkthrough</li>
            <li>Book your 15-min ROI audit to see if you qualify for the pilot</li>
          </ol>
          
          <p style="background: #fff3cd; padding: 15px; border-radius: 6px; border-left: 4px solid #ffc107;">
            <strong>Limited Time:</strong> Only 5 pilot slots available this month. Book your audit now to secure your spot.
          </p>
          
          <p>Best regards,<br>AI Frontdesk Team</p>
        </div>
      `,
    });

    if (error) {
      console.error('Error sending email:', error);
      throw error;
    }

    return data;
  } catch (error) {
    console.error('Failed to send email:', error);
    throw error;
  }
}
