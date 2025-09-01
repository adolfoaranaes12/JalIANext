"use client";
import { Box, Container, Stack, Typography, Chip } from "@mui/material";
import { useProduct } from "@/lib/products/ProductContext";

export default function SpeedFacts() {
  const product = useProduct();
  const { speedFacts } = product.content;
  
  return (
    <Box component="section" sx={{ py: { xs: 6, md: 10 }, bgcolor: "background.paper" }}>
      <Container>
        <Stack spacing={4} alignItems="center" textAlign="center">
          <Typography variant="h3" component="h2" sx={{ maxWidth: 600 }}>
            {speedFacts.title}
          </Typography>
          <Stack direction={{ xs: "column", md: "row" }} spacing={4} sx={{ width: "100%" }}>
            {speedFacts.facts.map((fact, index) => (
              <Box key={index} sx={{ flex: 1, p: 3, borderRadius: 2, bgcolor: "background.default" }}>
                <Typography variant="h2" component="div" color="primary.main" sx={{ fontWeight: "bold", mb: 1 }}>
                  {fact.stat}
                </Typography>
                <Typography variant="body1" sx={{ mb: 2 }}>
                  {fact.label}
                </Typography>
                <Chip label={fact.source} size="small" variant="outlined" />
              </Box>
            ))}
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
