// components/sections/Pricing.tsx
"use client";
import { Box, Card, CardHeader, CardContent, Button, List, ListItem, Typography, Stack } from "@mui/material";
import { pricing } from "@/content/marketing";

export default function Pricing() {
  const plan = pricing.plans[0]; // Only show the pilot plan
  
  return (
    <Box id="pricing">
      <Typography variant="h4" textAlign="center" sx={{ mb: 2 }}>Pricing</Typography>
      <Typography color="text.secondary" textAlign="center" sx={{ mb: 4 }}>{pricing.blurb}</Typography>
      <Stack alignItems="center">
        <Card variant="elevation" sx={{ 
          width: "100%", 
          maxWidth: 500,
          bgcolor: "rgba(102,126,234,0.10)", 
          borderColor: "primary.main", 
          boxShadow: "0 10px 30px rgba(102,126,234,.35)" 
        }}>
          <CardHeader 
            title={plan.name} 
            subheader={
              <Stack direction="row" alignItems="center" spacing={1}>
                <Typography variant="h4" component="span" color="primary.main" sx={{ fontWeight: "bold" }}>
                  {plan.price}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {plan.note}
                </Typography>
              </Stack>
            }
          />
          <CardContent>
            <List dense>
              {plan.features.map((f) => (
                <ListItem key={f} sx={{ pl: 0 }}>
                  <Typography variant="body1">{f}</Typography>
                </ListItem>
              ))}
            </List>
            <Button 
              href={plan.cta.href} 
              variant="contained" 
              fullWidth 
              size="large"
              sx={{ 
                mt: 3, 
                py: 1.5,
                fontSize: "1.1rem",
                fontWeight: "bold",
                boxShadow: "0 6px 16px rgba(102,126,234,.45)" 
              }}
            >
              {plan.cta.label}
            </Button>
          </CardContent>
        </Card>
      </Stack>
    </Box>
  );
}
