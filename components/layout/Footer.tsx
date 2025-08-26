"use client";
import { Box, Container, Link, Stack, Typography } from "@mui/material";
export default function Footer() {
  return (
    <Box component="footer" sx={{ py: 6, borderTop: "1px solid var(--border-color)" }}>
      <Container>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} alignItems="center" justifyContent="space-between">
          <Typography variant="body2">© {new Date().getFullYear()} AI FrontDesk</Typography>
          <Stack direction="row" spacing={2}>
            <Link href="#" underline="hover">Privacy</Link>
            <Link href="#" underline="hover">Terms</Link>
            <Link href="#demo" underline="hover">Contact</Link>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
