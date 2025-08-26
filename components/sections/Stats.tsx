// components/sections/Stats.tsx
"use client";
import { Grid, Card, CardContent, Typography } from "@mui/material";
import { stats } from "@/content/marketing";

export default function Stats() {
  return (
    <Grid container spacing={3}>
      {stats.map((s) => (
        <Grid key={s.label} item xs={12} sm={6} md={3}>
          <Card variant="outlined" className="glass-card" sx={{ bgcolor: "rgba(255,255,255,0.06)", borderColor: "rgba(255,255,255,0.14)", backdropFilter: "blur(4px)" }}>
            <CardContent sx={{ py: 3 }}>
              <Typography variant="h4" sx={{ fontWeight: 800, color: 'text.primary' }}>{s.value}</Typography>
              <Typography color="text.secondary">{s.label}</Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
