"use client";
import * as React from "react";
import Chip from "@mui/material/Chip";

type Channel = "whatsapp" | "email" | "voice" | "web" | "sms" | "instagram" | "facebook" | "messenger";
const LABELS: Record<Channel, string> = {
  whatsapp: "WhatsApp", email: "Email", voice: "Voice", web: "Web Chat",
  sms: "SMS", instagram: "Instagram", facebook: "Facebook", messenger: "Messenger"
};

function cssVarChain(vars: string[], fallback: string): string {
  if (!vars.length) return fallback;
  const [head, ...tail] = vars;
  return `var(${head}${tail.length ? ", " + cssVarChain(tail, fallback) : ", " + fallback})`;
}

export default function ChannelChip({ channel, size = "small" }: { channel: Channel; size?: "small" | "medium" }) {
  const bg = cssVarChain(
    {
      whatsapp: ["--filter-whatsapp","--color-channel-whatsapp","--whatsapp-color","--accent-green"],
      email:    ["--filter-email","--color-channel-email","--email-color","--accent-amber"],
      voice:    ["--filter-voice","--color-channel-voice","--voice-color","--primary-color"],
      web:      ["--filter-web","--color-channel-web","--web-color","--secondary-color"],
      sms:      ["--filter-sms","--color-channel-sms","--sms-color","--accent-cyan"],
      instagram:["--filter-instagram","--color-channel-instagram","--instagram-color","--accent-pink"],
      facebook: ["--filter-facebook","--color-channel-facebook","--facebook-color","--accent-blue"],
      messenger:["--filter-messenger","--color-channel-messenger","--messenger-color","--accent-blue"]
    }[channel],
    "rgba(255,255,255,0.08)"
  );
  const text = cssVarChain(["--on-accent","--text-on-accent","--text-primary"], "#0b0b12");
  const border = cssVarChain(["--border-on-accent","--border-color"], "transparent");
  return <Chip label={LABELS[channel]} size={size} className={`channel-chip ${channel}`} sx={{ bgcolor: bg, color: text, borderColor: border, borderWidth: 1, borderStyle: "solid", fontWeight: 700 }} />;
}
