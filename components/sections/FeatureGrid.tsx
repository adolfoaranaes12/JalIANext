// components/sections/FeatureGrid.tsx
"use client";
import { Grid, Card, CardContent, Stack, Typography } from "@mui/material";
import * as Icons from "@mui/icons-material";
import { useProduct } from "@/lib/products/ProductContext";

export default function FeatureGrid() {
  const product = useProduct();
  const { features } = product.content;
  
  return (
    <Grid container spacing={3}>
      {features.map((f) => {
        const Icon = (Icons as any)[f.icon] ?? Icons.AutoAwesome;
        return (
          <Grid key={f.title} item xs={12} md={6} lg={4}>
            <Card variant="outlined" className="dashboard-card" sx={{ height: "100%", bgcolor: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.12)", boxShadow: "0 8px 24px rgba(0,0,0,0.25)" }}>
              <CardContent>
                <Stack spacing={1.5}>
                  <Icon fontSize="large" />
                  <Typography variant="h6" color="text.primary">{f.title}</Typography>
                  <Typography color="text.secondary">{f.body}</Typography>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        );
      })}
    </Grid>
  );
}
