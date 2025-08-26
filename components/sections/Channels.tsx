// components/sections/Channels.tsx
"use client";
import { Box, Stack, Typography } from "@mui/material";
import ChannelChip from "@/components/ui/ChannelChip";

export default function Channels() {
  return (
    <Box component="section" sx={{ pt: 2 }}>
      <Stack direction="row" spacing={1.2} justifyContent="center" flexWrap="wrap" sx={{ rowGap: 1, mb: 1 }}>
        <ChannelChip channel="whatsapp" />
        <ChannelChip channel="email" />
        <ChannelChip channel="voice" />
        <ChannelChip channel="web" />
        <ChannelChip channel="sms" />
        <ChannelChip channel="instagram" />
        <ChannelChip channel="facebook" />
        <ChannelChip channel="messenger" />
      </Stack>
      <Typography variant="body2" color="text.secondary" align="center" sx={{ mt: 1.5 }}>
        Omnichannel coverage — mapped to your brand tokens.
      </Typography>
    </Box>
  );
}
