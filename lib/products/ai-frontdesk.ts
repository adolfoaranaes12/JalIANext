import { ProductConfig } from './config';

export const aiFrontDeskConfig: ProductConfig = {
  id: 'ai-frontdesk',
  name: 'AI FrontDesk',
  description: 'More direct bookings in 30 days. Replies in 60 seconds.',
  
  colors: {
    primary: '#6f42c1',
    secondary: '#7c3aed',
    accent: '#8ab4ff',
    success: '#28a745',
    warning: '#ffc107',
    error: '#dc3545',
  },
  
  content: {
    hero: {
      eyebrow: "For Hotels",
      title: "More direct bookings in 30 days. Replies in 60 seconds.",
      subtitle: "We implement availability + speed upgrades across phone, WhatsApp, and web—and prove ROI in 7 days. Done for you.",
      primaryCta: { label: "Get the Calculator + 7 Fast‑Reply Scripts → Book 15‑min ROI Audit", href: "/kit" },
      secondaryCta: { label: "How it works", href: "#how-it-works" },
      badges: ["30-day pilot", "60-second replies", "ROI proven in 7 days", "Done for you"]
    },
    
    speedFacts: {
      title: "Why Speed Wins",
      facts: [
        { stat: "391%", label: "conversion lift contacting in 60s", source: "Velocify" },
        { stat: "7x", label: "more likely to book within 1 hour", source: "HBR" },
        { stat: "78%", label: "buy from first responder", source: "LeadConnect" }
      ]
    },
    
    baselineVsFast: {
      title: "Baseline vs Fast Path",
      baseline: { responseTime: "23 minutes", bookings: "12", revenue: "$2,400" },
      fast: { responseTime: "42 seconds", bookings: "30", revenue: "$6,000" },
      delta: { bookings: "+18", revenue: "+$3,600" }
    },
    
    features: [
      { title: "Step 1: 7-day baseline", body: "We measure your current response times and missed bookings across all channels.", icon: "QueryStats" },
      { title: "Step 2: Speed implementation", body: "Install availability + speed upgrades across phone, WhatsApp, and web chat.", icon: "Speed" },
      { title: "Step 3: ROI proof", body: "Prove the lift in 7 days with our dashboard showing saved bookings and revenue.", icon: "TrendingUp" }
    ],
    
    stats: [
      { value: "≤60s", label: "First response time" },
      { value: "+18", label: "Saved bookings (7 days)" },
      { value: "+$3,600", label: "Revenue lift (7 days)" },
      { value: "100%", label: "ROI proven" }
    ],
    
    testimonials: [
      { quote: "Inquiries are answered in seconds, quotes go out automatically, and only edge cases reach our team with full context.", author: "GM, Boutique Hotel", role: "30 rooms, city center" }
    ],
    
    offer: {
      title: "30-day pilot—lift booked & shown inquiries or you don't pay",
      description: "We install, you approve. Risk reversal increases conversions.",
      cta: { label: "Get the Calculator + 7 Fast‑Reply Scripts → Book 15‑min ROI Audit", href: "/kit" }
    },
    
    pricing: {
      blurb: "Kickstart Credit — $297 today. Results in 30 days.",
      plans: [
        { 
          name: "Kickstart Credit", 
          price: "$297", 
          note: "one-time today",
          description: "Buy $297 of minutes/messages. We install, run your 7‑day baseline, and lift booked & shown inquiries. If we don't, you don't pay—period.",
          features: [
            "Done-for-you setup: phone/WhatsApp/web, rules, human handoff, dashboards",
            "7‑day baseline → 30‑day optimization", 
            "$297 in usage credit to run your first month",
            "Rollover guarantee: any unused credits roll to your next billing cycle",
            "30‑day \"lift or you don't pay\" guarantee"
          ], 
          highlighted: true,
          cta: { label: "Start with $297 → Book 15‑min ROI Audit", href: "/kit" } 
        }
      ]
    },
    
    faq: [
      { q: "What if we don't see results in 30 days?", a: "You don't pay. We only succeed when you see more direct bookings and faster replies." },
      { q: "How do you measure the baseline?", a: "We track response times and missed bookings across phone, WhatsApp, and web for 7 days before implementation." },
      { q: "What channels do you cover?", a: "Phone, WhatsApp, web chat, email, and social—unified with your existing systems." }
    ],
    
    leadMagnet: {
      title: "Get the Calculator + 7 Fast‑Reply Scripts",
      description: "Book your 15‑min ROI Audit and get instant access to our booking calculator and response scripts.",
      cta: { label: "Get Free Access → Book Audit", href: "/kit" },
      form: {
        fields: [
          { name: "name", label: "Full Name", type: "text", required: true, placeholder: "Enter your full name" },
          { name: "email", label: "Email", type: "email", required: true, placeholder: "Enter your email" },
          { name: "hotel", label: "Hotel Name", type: "text", required: true, placeholder: "Enter your hotel name" },
          { name: "rooms", label: "Number of Rooms", type: "number", required: false, placeholder: "How many rooms?" }
        ],
        submitText: "Get Free Access & Book Audit",
        successMessage: "Thanks! Check your email for the calculator and scripts. We'll also send you a calendar link for the ROI audit."
      }
    }
  },
  
  assets: {
    heroImage: "/images/hero-dashboard.png",
    logo: "/images/logo.png",
    favicon: "/favicon.ico",
  },
  
  seo: {
    title: "AI FrontDesk - More Direct Bookings in 30 Days",
    description: "Implement availability + speed upgrades across phone, WhatsApp, and web—and prove ROI in 7 days.",
    keywords: ["hotel booking", "customer service", "AI", "automation"]
  }
};
