export const hero = {
  eyebrow: "For Hotels",
  title: "More direct bookings in 30 days. Replies in 60 seconds.",
  subtitle:
    "We implement availability + speed upgrades across phone, WhatsApp, and web—and prove ROI in 7 days. Done for you.",
  primaryCta: { label: "Get the Calculator + 7 Fast‑Reply Scripts → Book 15‑min ROI Audit", href: "/kit" },
  secondaryCta: { label: "How it works", href: "#how-it-works" },
  badges: ["30-day pilot", "60-second replies", "ROI proven in 7 days", "Done for you"]
};

export const speedFacts = {
  title: "Why Speed Wins",
  facts: [
    { stat: "391%", label: "conversion lift contacting in 60s", source: "Velocify" },
    { stat: "7x", label: "more likely to book within 1 hour", source: "HBR" },
    { stat: "78%", label: "buy from first responder", source: "LeadConnect" }
  ]
};

export const baselineVsFast = {
  title: "Baseline vs Fast Path",
  baseline: { responseTime: "23 minutes", bookings: "12", revenue: "$2,400" },
  fast: { responseTime: "42 seconds", bookings: "30", revenue: "$6,000" },
  delta: { bookings: "+18", revenue: "+$3,600" }
};

export const features = [
  { title: "Step 1: 7-day baseline", body: "We measure your current response times and missed bookings across all channels.", icon: "QueryStats" },
  { title: "Step 2: Speed implementation", body: "Install availability + speed upgrades across phone, WhatsApp, and web chat.", icon: "Speed" },
  { title: "Step 3: ROI proof", body: "Prove the lift in 7 days with our dashboard showing saved bookings and revenue.", icon: "TrendingUp" }
];

export const stats = [
  { value: "≤60s", label: "First response time" },
  { value: "+18", label: "Saved bookings (7 days)" },
  { value: "+$3,600", label: "Revenue lift (7 days)" },
  { value: "100%", label: "ROI proven" }
];

export const testimonials = [
  { quote: "Inquiries are answered in seconds, quotes go out automatically, and only edge cases reach our team with full context.", author: "GM, Boutique Hotel", role: "30 rooms, city center" }
];

export const offer = {
  title: "30-day pilot—lift booked & shown inquiries or you don't pay",
  description: "We install, you approve. Risk reversal increases conversions.",
  cta: { label: "Get the Calculator + 7 Fast‑Reply Scripts → Book 15‑min ROI Audit", href: "/kit" }
};

export const pricing = {
  blurb: "Kickstart Credit — $297 today. Results in 30 days.",
  plans: [
    { 
      name: "Kickstart Credit", 
      price: "$297", 
      note: "one-time today",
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
};

export const faq = [
  { q: "What if we don't see results in 30 days?", a: "You don't pay. We only succeed when you see more direct bookings and faster replies." },
  { q: "How do you measure the baseline?", a: "We track response times and missed bookings across phone, WhatsApp, and web for 7 days before implementation." },
  { q: "What channels do you cover?", a: "Phone, WhatsApp, web chat, email, and social—unified with your existing systems." }
];
