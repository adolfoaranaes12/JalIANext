# AI Frontdesk Landing

## Missed Booking Revenue Kit Funnel

This project includes a complete lead generation funnel for hotels to capture leads and book ROI audits.

### Features

- **Kit Opt-in Page** (`/kit`) - Lead capture with Estimate Mode calculator
- **Audit Booking Page** (`/audit`) - Calendar integration with scarcity elements
- **Scripts Page** (`/kit/scripts`) - 7 fast-reply scripts for hotels
- **Email Automation** - Automatic kit delivery via Resend
- **Lead Tracking** - Supabase database with funnel event tracking
- **Scarcity Marketing** - Countdown timer and limited pilot spots

### Setup

1. **Install dependencies:**
   ```bash
   pnpm install
   ```

2. **Environment variables:**
   Copy `env.example` to `.env.local` and fill in your values:
   ```bash
   cp env.example .env.local
   ```

3. **Database setup:**
   Create a Supabase project and run these SQL commands:
   ```sql
   create table if not exists leads (
     id uuid primary key default gen_random_uuid(),
     created_at timestamp with time zone default now(),
     name text,
     email text not null,
     role text,
     company text,
     phone text,
     niche text default 'hotels',
     utm_source text,
     utm_campaign text,
     consent boolean default true
   );

   create table if not exists funnel_events (
     id uuid primary key default gen_random_uuid(),
     created_at timestamp with time zone default now(),
     lead_email text,
     event text,
     meta jsonb
   );
   ```

4. **Configure services:**
   - **Resend**: Set up email delivery
   - **Cal.com**: Create booking calendar
   - **Google Sheets**: Create calculator template
   - **Loom**: Record walkthrough video

### Usage

1. **Test the funnel:**
   ```bash
   pnpm dev
   ```
   Visit `http://localhost:3000/kit`

2. **A/B test headlines:**
   - `/kit?hl=A` - "Missed Booking Calculator + 7 Fast-Reply Scripts"
   - `/kit?hl=B` - "Night Manager in a Box: cut response time and lift direct bookings"

3. **Track performance:**
   Monitor opt-ins, calendar bookings, and pilot conversions in Supabase.

### Customization

- **Copy**: Edit `content/kit/copy.ts` for headlines and messaging
- **Scripts**: Modify `content/kit/scripts.ts` for different reply templates
- **Calculator**: Adjust `lib/calculator.ts` for different estimation logic
- **Scarcity**: Update environment variables for different time windows

### Deployment

1. Build the project:
   ```bash
   pnpm build
   ```

2. Deploy to your hosting platform (Vercel, Netlify, etc.)

3. Set environment variables in your hosting platform

### Analytics

Track these key metrics:
- Opt-in rate on `/kit`
- Calendar view rate on `/audit`
- Booking conversion rate
- Pilot program signups

### Support

For questions about the funnel implementation, check the component files in `components/` and API routes in `app/api/`.
