import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary:   { main: "#667eea" },
    secondary: { main: "#764ba2" },
    success:   { main: "#22c55e" },
    warning:   { main: "#f59e0b" },
    error:     { main: "#ef4444" },
    background: { default: "#0b0b12", paper: "#0f0f18" },
    text: { primary: "#f5f7ff", secondary: "#c7c9d9" }
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: "var(--font-inter, Inter, system-ui, Avenir, Helvetica, Arial, sans-serif)",
    h1: { fontWeight: 800, letterSpacing: -0.6 },
    h2: { fontWeight: 800, letterSpacing: -0.4 },
    button: { textTransform: "none", fontWeight: 700 }
  },
  components: { MuiContainer: { defaultProps: { maxWidth: "lg" } } }
});

export default theme;
