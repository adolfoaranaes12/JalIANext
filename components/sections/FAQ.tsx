// components/sections/FAQ.tsx
"use client";
import { Accordion, AccordionDetails, AccordionSummary, Box, Typography } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useProduct } from "@/lib/products/ProductContext";

export default function FAQ() {
  const product = useProduct();
  const { faq } = product.content;
  
  return (
    <Box id="faq">
      <Typography variant="h4" textAlign="center" sx={{ mb: 2 }}>FAQ</Typography>
      {faq.map((f, i) => (
        <Accordion key={i} sx={{ bgcolor: "background.paper", color: "text.primary", border: "1px solid rgba(255,255,255,0.12)", "&:before": { display: "none" } }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{f.q}</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography color="text.secondary">{f.a}</Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
}
