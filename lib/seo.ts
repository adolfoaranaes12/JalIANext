import type { Metadata } from "next";

export const defaultMetadata: Metadata = {
  title: "AI FrontDesk — Instant guest answers on every channel",
  description: "Answers, books, routes, and reports across phone, WhatsApp, web, email, and social.",
  openGraph: {
    title: "AI FrontDesk",
    description: "Beyond chatbots: voice, WhatsApp, web, email, routing to humans, and ROI analytics.",
    images: ["/images/og-card.png"]
  },
  robots: { index: true, follow: true }
};
