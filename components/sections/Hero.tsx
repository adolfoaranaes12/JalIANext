// components/sections/Hero.tsx
"use client";
import { Box, Button, Chip, Stack, Typography } from "@mui/material";
import Image from "next/image";
import { hero } from "@/content/marketing";
import Channels from "./Channels";

export default function Hero() {
  return (
    <Box component="section" sx={{ pt: { xs: 8, md: 14 }, pb: { xs: 8, md: 12 } }}>
      <Stack spacing={3} alignItems="center" textAlign="center">
        <Chip label={hero.eyebrow} color="secondary" variant="outlined" />
        <Typography variant="h1" component="h1" sx={{ maxWidth: 980, fontSize: { xs: "clamp(36px, 8vw, 56px)", md: "clamp(56px, 6vw, 88px)" } }}>
          {hero.title}
        </Typography>
        <Typography variant="h5" color="text.secondary" sx={{ maxWidth: 820 }}>
          {hero.subtitle}
        </Typography>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ pt: 1 }}>
          <Button variant="contained" size="large" href={hero.primaryCta.href} aria-label="See it on your property">
            {hero.primaryCta.label}
          </Button>
          <Button variant="outlined" size="large" href={hero.secondaryCta.href}>
            {hero.secondaryCta.label}
          </Button>
        </Stack>
        <Stack direction="row" spacing={1} sx={{ pt: 2, flexWrap: "wrap", justifyContent: "center" }}>
          {hero.badges.map((b) => <Chip key={b} label={b} size="small" />)}
        </Stack>
        <Channels />
        <Box sx={{ mt: 4, width: "100%", maxWidth: 1040, borderRadius: 4, overflow: "hidden", boxShadow: "0 16px 60px rgba(0,0,0,0.35)" }}>
          <Image src="/images/hero-dashboard.png" alt="AI FrontDesk omnichannel dashboard" width={2080} height={1168} priority style={{ width: "100%", height: "auto" }} />
        </Box>
      </Stack>
    </Box>
  );
}
