"use client";
import { Box, Container, Stack, Typography, Button, Paper } from "@mui/material";
import { useProduct } from "@/lib/products/ProductContext";

export default function Offer() {
  const product = useProduct();
  const { offer } = product.content;
  
  return (
    <Box component="section" sx={{ py: { xs: 8, md: 12 }, bgcolor: "background.paper" }}>
      <Container>
        <Paper sx={{ p: { xs: 4, md: 6 }, textAlign: "center", bgcolor: "primary.main", color: "primary.contrastText" }}>
          <Stack spacing={3} alignItems="center">
            <Typography variant="h3" component="h2" sx={{ maxWidth: 600, fontWeight: "bold" }}>
              {offer.title}
            </Typography>
            <Typography variant="h6" sx={{ maxWidth: 500, opacity: 0.9 }}>
              {offer.description}
            </Typography>
            <Button 
              variant="contained" 
              size="large" 
              href={offer.cta.href}
              sx={{ 
                bgcolor: "background.paper", 
                color: "primary.main",
                px: 4,
                py: 1.5,
                fontSize: "1.1rem",
                fontWeight: "bold",
                "&:hover": {
                  bgcolor: "background.default"
                }
              }}
            >
              {offer.cta.label}
            </Button>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}
