import { Container, Box } from "@mui/material";
import Hero from "@/components/sections/Hero";
import FeatureGrid from "@/components/sections/FeatureGrid";
import Stats from "@/components/sections/Stats";
import Testimonials from "@/components/sections/Testimonials";
import Pricing from "@/components/sections/Pricing";
import FAQ from "@/components/sections/FAQ";
import CTA from "@/components/sections/CTA";

export default function Page() {
  return (
    <main>
      <Hero />
      <Box id="features" component="section" sx={{ py: { xs: 8, md: 12 } }}>
        <Container><FeatureGrid /></Container>
      </Box>
      <Box component="section" sx={{ py: { xs: 6, md: 10 }, bgcolor: "background.paper" }}>
        <Container><Stats /></Container>
      </Box>
      <Box component="section" sx={{ py: { xs: 8, md: 12 } }}>
        <Container><Testimonials /></Container>
      </Box>
      <Box component="section" sx={{ py: { xs: 8, md: 12 }, bgcolor: "background.paper" }}>
        <Container><Pricing /></Container>
      </Box>
      <Box component="section" sx={{ py: { xs: 8, md: 12 } }}>
        <Container><FAQ /></Container>
      </Box>
      <CTA />
    </main>
  );
}
