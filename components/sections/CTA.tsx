"use client";
import { Box, Button, Container, Stack, Typography } from "@mui/material";
export default function CTA() {
  return (
    <Box component="section" id="demo" sx={{ py: { xs: 8, md: 12 } }}>
      <Container>
        <Stack spacing={2} alignItems="center" textAlign="center">
          <Typography variant="h4" sx={{ maxWidth: 760 }}>
            Stop losing direct bookings to slow replies. See AI FrontDesk on your property.
          </Typography>
          <Button size="large" variant="contained" href="mailto:sales@example.com?subject=AI%20FrontDesk%20Demo">
            Book a demo
          </Button>
        </Stack>
      </Container>
    </Box>
  );
}
