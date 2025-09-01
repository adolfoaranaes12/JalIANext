import { Container, Box } from "@mui/material";
import Hero from "@/components/sections/Hero";
import SpeedFacts from "@/components/sections/SpeedFacts";
import BaselineVsFast from "@/components/sections/BaselineVsFast";
import FeatureGrid from "@/components/sections/FeatureGrid";
import Offer from "@/components/sections/Offer";
import Pricing from "@/components/sections/Pricing";
import FAQ from "@/components/sections/FAQ";
import LeadMagnet from "@/components/LeadMagnet";

export default function Page() {
  return (
    <main>
      <Hero />
      <SpeedFacts />
      <BaselineVsFast />
      <Box id="how-it-works" component="section" sx={{ py: { xs: 8, md: 12 } }}>
        <Container><FeatureGrid /></Container>
      </Box>
      <Offer />
      <Box component="section" sx={{ py: { xs: 8, md: 12 } }}>
        <Container><Pricing /></Container>
      </Box>
      <Box component="section" sx={{ py: { xs: 8, md: 12 }, bgcolor: "background.paper" }}>
        <Container><FAQ /></Container>
      </Box>
      <Box component="section" sx={{ py: { xs: 8, md: 12 } }}>
        <Container><LeadMagnet /></Container>
      </Box>
    </main>
  );
}
