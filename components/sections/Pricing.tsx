// components/sections/Pricing.tsx
"use client";
import { 
  Box, 
  Card, 
  CardHeader, 
  CardContent, 
  Button, 
  List, 
  ListItem, 
  Typography, 
  Stack, 
  Divider,
  Chip,
  Container,
  Paper
} from "@mui/material";
import { CheckCircle, Star, Shield } from "@mui/icons-material";

export default function Pricing() {
  return (
    <Box id="pricing" sx={{ py: { xs: 6, md: 10 }, bgcolor: "background.default" }}>
      <Container>
        {/* Main Headline */}
        <Stack spacing={3} alignItems="center" sx={{ mb: 6, textAlign: "center" }}>
          <Typography variant="h2" component="h2" sx={{ fontWeight: "bold", maxWidth: 800 }}>
            Kickstart Credit — $297 today. Results in 30 days.
          </Typography>
          <Typography variant="h5" color="text.secondary" sx={{ maxWidth: 700, lineHeight: 1.4 }}>
            Buy $297 of minutes/messages. We install, run your 7‑day baseline, and lift booked & shown inquiries. 
            If we don't, you don't pay—period.
          </Typography>
        </Stack>

        {/* Main Pricing Card */}
        <Stack alignItems="center" sx={{ mb: 8 }}>
          <Card variant="elevation" sx={{ 
            width: "100%", 
            maxWidth: 600,
            bgcolor: "rgba(102,126,234,0.10)", 
            borderColor: "primary.main", 
            boxShadow: "0 20px 40px rgba(102,126,234,.25)",
            position: "relative",
            overflow: "visible"
          }}>
            {/* Featured Badge */}
            <Box sx={{ 
              position: "absolute", 
              top: -12, 
              left: "50%", 
              transform: "translateX(-50%)",
              zIndex: 1
            }}>
              <Chip 
                icon={<Star sx={{ color: "warning.main" }} />}
                label="Most Popular"
                sx={{ 
                  bgcolor: "warning.main", 
                  color: "white",
                  fontWeight: "bold",
                  px: 2
                }}
              />
            </Box>

            <CardHeader 
              title={
                <Typography variant="h3" component="h3" sx={{ fontWeight: "bold", textAlign: "center" }}>
                  Kickstart Credit
                </Typography>
              }
              subheader={
                <Stack direction="row" alignItems="baseline" justifyContent="center" spacing={1} sx={{ mt: 2 }}>
                  <Typography variant="h2" component="span" color="primary.main" sx={{ fontWeight: "bold" }}>
                    $297
                  </Typography>
                  <Typography variant="h5" color="text.secondary">
                    one-time today
                  </Typography>
                </Stack>
              }
              sx={{ textAlign: "center", pt: 4 }}
            />
            
            <CardContent>
              {/* What You Get Section */}
              <Box sx={{ mb: 4 }}>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold", color: "primary.main" }}>
                  What you get:
                </Typography>
                <List dense sx={{ mb: 2 }}>
                  {[
                    "Done-for-you setup: phone/WhatsApp/web, rules, human handoff, dashboards",
                    "7‑day baseline → 30‑day optimization",
                    "$297 in usage credit to run your first month",
                    "Rollover guarantee: any unused credits roll to your next billing cycle"
                  ].map((feature, index) => (
                    <ListItem key={index} sx={{ pl: 0, py: 0.5 }}>
                      <CheckCircle sx={{ color: "success.main", mr: 2, fontSize: 20 }} />
                      <Typography variant="body1">{feature}</Typography>
                    </ListItem>
                  ))}
                </List>
              </Box>

              <Divider sx={{ my: 3 }} />

              {/* Fair Billing Section */}
              <Box sx={{ mb: 4 }}>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold", color: "primary.main" }}>
                  Fair billing (how it works):
                </Typography>
                <List dense sx={{ mb: 2 }}>
                  {[
                    "You prepay $297 as usage credits",
                    "We prove ROI in 30 days (baseline vs fast path stat card)",
                    "If you continue, unused credits roll over automatically; if you don't, you didn't lose a dime to monthly fees",
                    "\"No results, no risk\": if we don't lift booked & shown inquiries in 30 days, we credit back your $297 or keep working free until we hit it (your choice)"
                  ].map((item, index) => (
                    <ListItem key={index} sx={{ pl: 0, py: 0.5 }}>
                      <Typography variant="body1" sx={{ "&:before": { content: '"•"', mr: 2, color: "primary.main", fontWeight: "bold" } }}>
                        {item}
                      </Typography>
                    </ListItem>
                  ))}
                </List>
              </Box>

              <Divider sx={{ my: 3 }} />

              {/* Why Better Than Free Trial */}
              <Box sx={{ mb: 4 }}>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold", color: "primary.main" }}>
                  Why this is better than a "free trial":
                </Typography>
                <List dense sx={{ mb: 2 }}>
                  {[
                    "You're funding outcomes, not software—risk reversed, skin in the game",
                    "Clear unit economics from day one",
                    "Simple path into usage-based continuity—no second sale later"
                  ].map((benefit, index) => (
                    <ListItem key={index} sx={{ pl: 0, py: 0.5 }}>
                      <Typography variant="body1" sx={{ "&:before": { content: '"✓"', mr: 2, color: "success.main", fontWeight: "bold" } }}>
                        {benefit}
                      </Typography>
                    </ListItem>
                  ))}
                </List>
              </Box>

              {/* CTA Button */}
              <Button 
                href="/kit" 
                variant="contained" 
                fullWidth 
                size="large"
                sx={{ 
                  mt: 3, 
                  py: 2,
                  fontSize: "1.1rem",
                  fontWeight: "bold",
                  boxShadow: "0 8px 20px rgba(102,126,234,.4)",
                  "&:hover": {
                    boxShadow: "0 12px 25px rgba(102,126,234,.5)"
                  }
                }}
              >
                Start with $297 → Book 15‑min ROI Audit
              </Button>
            </CardContent>
          </Card>
        </Stack>

        {/* Trust Builders */}
        <Paper sx={{ p: { xs: 3, md: 4 }, bgcolor: "background.paper", maxWidth: 800, mx: "auto" }}>
          <Stack spacing={3}>
            <Typography variant="h6" sx={{ textAlign: "center", fontWeight: "bold", color: "primary.main" }}>
              Trust Builders
            </Typography>
            <Stack spacing={2}>
              {[
                "Conservative estimates. We replace with your 7‑day baseline.",
                "Credits are applied to minutes/messages; any unused credits roll to the next 4‑week cycle.",
                "Guarantee applies to booked & shown inquiries vs baseline."
              ].map((trustItem, index) => (
                <Box key={index} sx={{ display: "flex", alignItems: "flex-start" }}>
                  <Shield sx={{ color: "primary.main", mr: 2, mt: 0.2, fontSize: 20 }} />
                  <Typography variant="body2" color="text.secondary" sx={{ fontStyle: "italic" }}>
                    {trustItem}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Stack>
        </Paper>

        {/* Ongoing Pricing Section */}
        <Box sx={{ mt: 8 }}>
          <Typography variant="h3" component="h3" textAlign="center" sx={{ mb: 6, fontWeight: "bold" }}>
            Ongoing Pricing
          </Typography>
          
          <Stack spacing={6} sx={{ maxWidth: 1200, mx: "auto" }}>
            {/* Voicebot Minutes */}
            <Paper sx={{ p: { xs: 3, md: 4 }, bgcolor: "background.paper" }}>
              <Typography variant="h5" component="h4" sx={{ mb: 3, fontWeight: "bold", color: "primary.main" }}>
                1. Voicebot Minutes
              </Typography>
              <Box sx={{ 
                display: "grid", 
                gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, 
                gap: 3 
              }}>
                <Card variant="outlined" sx={{ p: 3, textAlign: "center" }}>
                  <Typography variant="h6" sx={{ mb: 1, fontWeight: "bold" }}>
                    1–100 minutes
                  </Typography>
                  <Typography variant="h4" color="primary.main" sx={{ fontWeight: "bold" }}>
                    USD $0.85
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    per minute
                  </Typography>
                </Card>
                <Card variant="outlined" sx={{ p: 3, textAlign: "center" }}>
                  <Typography variant="h6" sx={{ mb: 1, fontWeight: "bold" }}>
                    101–1000 minutes
                  </Typography>
                  <Typography variant="h4" color="primary.main" sx={{ fontWeight: "bold" }}>
                    USD $0.75
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    per minute
                  </Typography>
                </Card>
              </Box>
              <Box sx={{ mt: 3, p: 3, bgcolor: "rgba(102,126,234,0.05)", borderRadius: 2, border: "1px solid", borderColor: "primary.main" }}>
                <Typography variant="h6" sx={{ fontWeight: "bold", color: "primary.main" }}>
                  1000+ minutes
                </Typography>
                <Typography variant="body1">
                  Custom pricing (to be agreed in writing)
                </Typography>
              </Box>
            </Paper>

            {/* Chatbot Messages */}
            <Paper sx={{ p: { xs: 3, md: 4 }, bgcolor: "background.paper" }}>
              <Typography variant="h5" component="h4" sx={{ mb: 3, fontWeight: "bold", color: "primary.main" }}>
                2. Chatbot Messages
              </Typography>
              <Box sx={{ 
                display: "grid", 
                gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, 
                gap: 3 
              }}>
                <Card variant="outlined" sx={{ p: 3, textAlign: "center" }}>
                  <Typography variant="h6" sx={{ mb: 1, fontWeight: "bold" }}>
                    1–1000 direct messages
                  </Typography>
                  <Typography variant="h4" color="primary.main" sx={{ fontWeight: "bold" }}>
                    USD $0.30
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    per DM
                  </Typography>
                </Card>
                <Card variant="outlined" sx={{ p: 3, textAlign: "center" }}>
                  <Typography variant="h6" sx={{ mb: 1, fontWeight: "bold" }}>
                    1000–2500 DMs
                  </Typography>
                  <Typography variant="h4" color="primary.main" sx={{ fontWeight: "bold" }}>
                    USD $0.25
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    per DM
                  </Typography>
                </Card>
              </Box>
              <Box sx={{ mt: 3, p: 3, bgcolor: "rgba(102,126,234,0.05)", borderRadius: 2, border: "1px solid", borderColor: "primary.main" }}>
                <Typography variant="h6" sx={{ fontWeight: "bold", color: "primary.main" }}>
                  2500+ DMs
                </Typography>
                <Typography variant="body1">
                  Custom pricing (to be agreed in writing)
                </Typography>
              </Box>
            </Paper>

            {/* Transaction Pricing */}
            <Paper sx={{ p: { xs: 3, md: 4 }, bgcolor: "background.paper" }}>
              <Typography variant="h5" component="h4" sx={{ mb: 3, fontWeight: "bold", color: "primary.main" }}>
                3. Transaction Pricing
              </Typography>
              <Typography variant="body1" sx={{ mb: 3, textAlign: "center", color: "text.secondary" }}>
                Pricing for successful transactions
              </Typography>
              <Box sx={{ 
                display: "grid", 
                gridTemplateColumns: { xs: "1fr", md: "repeat(auto-fit, minmax(200px, 1fr))" }, 
                gap: 2 
              }}>
                {[
                  { range: "First 20,000", price: "$0.400", unit: "per transaction" },
                  { range: "Next 50,000", price: "$0.300", unit: "per transaction" },
                  { range: "Next 150,000", price: "$0.260", unit: "per transaction" },
                  { range: "Next 250,000", price: "$0.200", unit: "per transaction" },
                  { range: "Next 500,000", price: "$0.140", unit: "per transaction" },
                  { range: "Above 1,000,000", price: "$0.100", unit: "per transaction" }
                ].map((tier, index) => (
                  <Card key={index} variant="outlined" sx={{ p: 2, textAlign: "center" }}>
                    <Typography variant="body2" sx={{ mb: 1, fontWeight: "bold" }}>
                      {tier.range}
                    </Typography>
                    <Typography variant="h6" color="primary.main" sx={{ fontWeight: "bold" }}>
                      USD {tier.price}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {tier.unit}
                    </Typography>
                  </Card>
                ))}
              </Box>
            </Paper>

            {/* Additional Info */}
            <Paper sx={{ p: { xs: 3, md: 4 }, bgcolor: "rgba(102,126,234,0.05)", textAlign: "center" }}>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold", color: "primary.main" }}>
                Need Custom Pricing?
              </Typography>
              <Typography variant="body1" sx={{ mb: 3 }}>
                For enterprise volumes or custom requirements, we'll work with you to create the perfect pricing structure.
              </Typography>
              <Button 
                href="/kit" 
                variant="outlined" 
                size="large"
                sx={{ 
                  borderColor: "primary.main",
                  color: "primary.main",
                  "&:hover": {
                    borderColor: "primary.dark",
                    bgcolor: "primary.main",
                    color: "white"
                  }
                }}
              >
                Contact Sales Team
              </Button>
            </Paper>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
