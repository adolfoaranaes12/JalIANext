import './styles.css'
import KitPageWrapper from '../_client/KitPageWrapper'
import CalendarEmbed from '@/components/CalendarEmbed'

export default function ThankYouPage() {
  return (
    <KitPageWrapper>
      <main className="kit-page kit-bg-gradient">
        <div className="kit-mx-auto kit-max-w-4xl kit-py-14 kit-md-py-20">
          <div className="kit-text-center kit-mb-12">
            <h1 className="kit-text-4xl kit-md-text-5xl kit-font-extrabold kit-text-white kit-mb-6">
              Thank You! 🎉
            </h1>
            <p className="kit-text-xl kit-text-white-70 kit-mb-4">
              Your Missed Booking Calculator and 7 Fast-Reply Scripts are on their way to your email.
            </p>
            <p className="kit-text-lg kit-text-white-80">
              Next step: Book your 15-minute ROI audit to see live math and qualify for the 30-day pilot.
            </p>
          </div>

          <div className="kit-glass kit-p-8 kit-rounded-xl">
            <h2 className="kit-text-2xl kit-font-bold kit-text-white kit-text-center kit-mb-6">
              Book Your 15-Min ROI Audit
            </h2>
            <p className="kit-text-white-70 kit-text-center kit-mb-8">
              We'll run a 7-day baseline, show your before/after stat card, and determine if you qualify for the pilot.
            </p>
            <CalendarEmbed className="kit-w-full" />
          </div>

          <div className="kit-mt-8 kit-text-center">
            <p className="kit-text-sm kit-text-white-60">
              Can't find the email? Check your spam folder or contact us at support@aifrontdesk.com
            </p>
          </div>
        </div>
      </main>
    </KitPageWrapper>
  )
}
