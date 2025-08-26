export const hero = {
  eyebrow: "Beyond the chatbot",
  title: "AI FrontDesk: instant guest answers on every channel",
  subtitle:
    "Answers, books, routes to staff, and proves ROI across phone, WhatsApp, web chat, email, and social.",
  primaryCta: { label: "See it on your property", href: "#demo" },
  secondaryCta: { label: "How it works", href: "#features" },
  badges: ["24/7 coverage", "Voice + WhatsApp + Web", "Human handoff", "Analytics"]
};

export const features = [
  { title: "Omnichannel coverage", body: "Phone, WhatsApp, SMS, web chat, email, and social — unified.", icon: "Language" },
  { title: "Policy-aware answers", body: "Property-specific rules with safe fallbacks and escalations.", icon: "Rule" },
  { title: "Booking & lead capture", body: "Qualify, capture, and push to CRM or PMS with approvals.", icon: "ShoppingCartCheckout" },
  { title: "Human in the loop", body: "Route exceptions with full context; track resolution & SLA.", icon: "SupportAgent" },
  { title: "Analytics & ROI", body: "Conversion, saved calls, volume by channel — live dashboard.", icon: "QueryStats" },
  { title: "Secure & governed", body: "Access control, audit logs, content versioning.", icon: "Security" }
];

export const stats = [
  { value: "≤2s", label: "Median first response" },
  { value: "+22%", label: "Direct bookings (typical uplift)" },
  { value: "-35%", label: "After-hours missed calls" },
  { value: "100%", label: "Conversations attributed" }
];

export const testimonials = [
  { quote: "Inquiries are answered in seconds, quotes go out automatically, and only edge cases reach our team with full context.", author: "GM, Boutique Hotel", role: "30 rooms, city center" }
];

export const pricing = {
  blurb: "Simple usage-based pricing. Pay for minutes and messages handled. Scale after ROI is visible.",
  plans: [
    { name: "Starter", price: "$0/mo + usage", features: ["Web chat + WhatsApp", "Policy-aware answers", "Basic analytics"], cta: { label: "Get started", href: "#demo" } },
    { name: "Voice + Pro", price: "$499/mo + usage", features: ["Phone & IVR", "Human handoff", "ROI dashboard", "CRM/PMS hooks"], highlighted: true, cta: { label: "Book a demo", href: "#demo" } },
    { name: "Enterprise", price: "Custom", features: ["SLA & SSO", "Custom integrations", "Onboarding & training"], cta: { label: "Talk to sales", href: "#demo" } }
  ]
};

export const faq = [
  { q: "How is this different from a chatbot?", a: "AI FrontDesk also calls, routes, enforces policies, and attributes revenue." },
  { q: "Can staff stay in control?", a: "Yes. Approvals, escalation rules, and full visibility are built in." },
  { q: "How long to go live?", a: "Most properties connect channels and publish policies in days." }
];
