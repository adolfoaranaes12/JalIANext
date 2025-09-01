"use client";
import { Box, Container, Stack, Typography, Paper, Grid } from "@mui/material";
import { useProduct } from "@/lib/products/ProductContext";

export default function BaselineVsFast() {
  const product = useProduct();
  const { baselineVsFast } = product.content;
  
  return (
    <Box component="section" sx={{ py: { xs: 6, md: 10 } }}>
      <Container>
        <Stack spacing={4} alignItems="center" textAlign="center">
          <Typography variant="h3" component="h2" sx={{ maxWidth: 600 }}>
            {baselineVsFast.title}
          </Typography>
          <Grid container spacing={3} sx={{ width: "100%", maxWidth: 800 }}>
            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 3, textAlign: "center", bgcolor: "grey.100" }}>
                <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
                  Before
                </Typography>
                <Typography variant="h4" component="div" sx={{ mb: 1, fontWeight: "bold" }}>
                  {baselineVsFast.baseline.responseTime}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  response time
                </Typography>
                <Typography variant="h5" component="div" sx={{ mb: 1 }}>
                  {baselineVsFast.baseline.bookings} bookings
                </Typography>
                <Typography variant="h6" component="div" color="text.secondary">
                  {baselineVsFast.baseline.revenue}
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 3, textAlign: "center", bgcolor: "primary.light", color: "primary.contrastText" }}>
                <Typography variant="h6" sx={{ mb: 2, opacity: 0.9 }}>
                  After
                </Typography>
                <Typography variant="h4" component="div" sx={{ mb: 1, fontWeight: "bold" }}>
                  {baselineVsFast.fast.responseTime}
                </Typography>
                <Typography variant="body2" sx={{ mb: 2, opacity: 0.9 }}>
                  response time
                </Typography>
                <Typography variant="h5" component="div" sx={{ mb: 1 }}>
                  {baselineVsFast.fast.bookings} bookings
                </Typography>
                <Typography variant="h6" component="div">
                  {baselineVsFast.fast.revenue}
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 3, textAlign: "center", bgcolor: "success.light", color: "success.contrastText" }}>
                <Typography variant="h6" sx={{ mb: 2, opacity: 0.9 }}>
                  Lift
                </Typography>
                <Typography variant="h4" component="div" sx={{ mb: 1, fontWeight: "bold" }}>
                  {baselineVsFast.delta.bookings}
                </Typography>
                <Typography variant="body2" sx={{ mb: 2, opacity: 0.9 }}>
                  more bookings
                </Typography>
                <Typography variant="h5" component="div" sx={{ mb: 1 }}>
                  {baselineVsFast.delta.revenue}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  in 7 days
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Stack>
      </Container>
    </Box>
  );
}
