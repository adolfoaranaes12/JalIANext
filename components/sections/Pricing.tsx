// components/sections/Pricing.tsx
"use client";
import { Box, Grid, Card, CardHeader, CardContent, Button, List, ListItem, Typography } from "@mui/material";
import { pricing } from "@/content/marketing";

export default function Pricing() {
  return (
    <Box id="pricing">
      <Typography variant="h4" textAlign="center" sx={{ mb: 2 }}>Pricing</Typography>
      <Typography color="text.secondary" textAlign="center" sx={{ mb: 4 }}>{pricing.blurb}</Typography>
      <Grid container spacing={3}>
        {pricing.plans.map((p) => (
          <Grid key={p.name} item xs={12} md={4}>
            <Card variant={p.highlighted ? "elevation" : "outlined"} sx={{ height: "100%", bgcolor: p.highlighted ? "rgba(102,126,234,0.10)" : "background.paper", borderColor: p.highlighted ? "primary.main" : "rgba(255,255,255,0.12)", boxShadow: p.highlighted ? "0 10px 30px rgba(102,126,234,.35)" : "none" }}>
              <CardHeader title={p.name} subheader={p.price} />
              <CardContent>
                <List dense>
                  {p.features.map((f) => (<ListItem key={f} sx={{ pl: 0 }}>{f}</ListItem>))}
                </List>
                <Button href={p.cta.href} variant={p.highlighted ? "contained" : "outlined"} fullWidth sx={{ mt: 2, ...(p.highlighted ? { boxShadow: "0 6px 16px rgba(102,126,234,.45)" } : {}) }}>
                  {p.cta.label}
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
