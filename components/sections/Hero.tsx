// components/sections/Hero.tsx
"use client";
import { Box, Button, Chip, Stack, Typography } from "@mui/material";
import Image from "next/image";
import { useProduct } from "@/lib/products/ProductContext";
import Channels from "./Channels";

export default function Hero() {
  const product = useProduct();
  const { hero } = product.content;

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
        <Button 
          variant="contained" 
          size="large" 
          href={hero.primaryCta.href}
          sx={{ 
            px: 4,
            py: 1.5,
            fontSize: "1.1rem",
            fontWeight: "bold"
          }}
        >
          {hero.primaryCta.label}
        </Button>
        <Stack direction="row" spacing={1} sx={{ pt: 2, flexWrap: "wrap", justifyContent: "center" }}>
          {hero.badges.map((b) => <Chip key={b} label={b} size="small" />)}
        </Stack>
        <Channels />
        <Box sx={{ mt: 4, width: "100%", maxWidth: 1040, borderRadius: 4, overflow: "hidden", boxShadow: "0 16px 60px rgba(0,0,0,0.35)" }}>
          <Image 
            src={product.assets.heroImage} 
            alt={`${product.name} dashboard`} 
            width={2080} 
            height={1168} 
            priority 
            style={{ width: "100%", height: "auto" }} 
          />
        </Box>
      </Stack>
    </Box>
  );
}
