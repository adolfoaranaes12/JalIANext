"use client";
import * as React from "react";
import { AppBar, Toolbar, Button, Container, Stack, IconButton, Typography } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const [open, setOpen] = React.useState(false);
  return (
    <AppBar position="sticky" color="transparent" elevation={0} sx={{ backdropFilter: 'saturate(180%) blur(8px)', backgroundColor: 'rgba(15,15,24,0.55)', borderBottom: '1px solid var(--border-color)' }}>
      <Container>
        <Toolbar disableGutters sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Typography variant="h6" component="a" href="/" sx={{ textDecoration: "none", color: "text.primary", fontWeight: 800 }}>
            AI FrontDesk
          </Typography>
          <Stack direction="row" spacing={1} className="hide-on-mobile">
            <Button href="#features">Features</Button>
            <Button href="#pricing">Pricing</Button>
            <Button href="#faq">FAQ</Button>
            <Button href="#demo" variant="contained">Book a demo</Button>
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center">
            <ThemeToggle />
            <IconButton className="hide-on-desktop" onClick={() => setOpen(!open)} aria-label="menu"><MenuIcon /></IconButton>
          </Stack>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
