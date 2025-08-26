"use client";
import { Card, CardContent, Typography, Stack } from "@mui/material";
import { testimonials } from "@/content/marketing";

export default function Testimonials() {
  return (
    <Stack spacing={3}>
      {testimonials.map((t, i) => (
        <Card key={i} variant="outlined">
          <CardContent>
            <Typography variant="h6" sx={{ fontStyle: "italic" }}>"{t.quote}"</Typography>
            <Typography sx={{ mt: 1.5 }} color="text.secondary">{t.author} — {t.role}</Typography>
          </CardContent>
        </Card>
      ))}
    </Stack>
  );
}
