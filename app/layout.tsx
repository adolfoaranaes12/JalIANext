import type { Metadata } from "next";
import { defaultMetadata } from "@/lib/seo";
import MuiRegistry from "@/lib/mui/registry";
import "./globals.css";
import "./styles/product-theme.css";
import { Inter } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ProductProvider } from "@/lib/products/ProductContext";
import { getCurrentProduct } from "@/lib/products/product-switcher";
import ProductSwitcher from "@/components/ProductSwitcher";
import ProductThemeProvider from "@/lib/mui/ProductThemeProvider";

export const metadata: Metadata = defaultMetadata;
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

function ThemeScript() {
  return (
    <script
      suppressHydrationWarning
      dangerouslySetInnerHTML={{
        __html: `
          (function() {
            if (typeof window !== 'undefined') {
              try {
                var theme = localStorage.getItem('theme');
                var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                var shouldUseDark = theme === 'dark' || (theme === null && prefersDark);
                var el = document.documentElement;
                if (shouldUseDark) {
                  el.classList.add('dark');
                } else {
                  el.classList.remove('dark');
                }
              } catch (e) {
                // Fallback to system preference
                var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                if (prefersDark) {
                  document.documentElement.classList.add('dark');
                }
              }
            }
          })();
        `
      }}
    />
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const product = getCurrentProduct();
  
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head><ThemeScript /></head>
      <body>
        <MuiRegistry>
          <ProductProvider config={product}>
            <ProductThemeProvider>
              <Header />
              {children}
              <Footer />
              <ProductSwitcher />
            </ProductThemeProvider>
          </ProductProvider>
        </MuiRegistry>
      </body>
    </html>
  );
}
