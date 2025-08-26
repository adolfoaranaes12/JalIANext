import type { Metadata } from "next";
import { defaultMetadata } from "@/lib/seo";
import MuiRegistry from "@/lib/mui/registry";
import "../globals.css";
import { Inter } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = defaultMetadata;
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

function ThemeScript() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `(function(){try{var t=localStorage.getItem('theme');var m=window.matchMedia('(prefers-color-scheme: dark)').matches;var dark=(t? t==='dark' : true || m);var el=document.documentElement;el.classList[dark?'add':'remove']('dark');}catch(e){}})();`
      }}
    />
  );
}

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <head><ThemeScript /></head>
      <body>
        <MuiRegistry>
          <Header />
          {children}
          <Footer />
        </MuiRegistry>
      </body>
    </html>
  );
}
