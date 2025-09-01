import { createTheme } from "@mui/material/styles";
import { ProductConfig } from '../products/config';

export function createProductTheme(config: ProductConfig) {
  return createTheme({
    palette: {
      primary: { main: config.colors.primary },
      secondary: { main: config.colors.secondary },
      success: { main: config.colors.success },
      warning: { main: config.colors.warning },
      error: { main: config.colors.error },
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
}
