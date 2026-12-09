import type { Metadata } from "next";
import "./globals.css";
import SiteFooter from "./components/SiteFooter";
import MagneticGlowCursor from "./components/MagneticGlowCursor";
import SitePreloader from "./components/SitePreloader";
import SiteSoundEffects from "./components/SiteSoundEffects";

export const metadata: Metadata = {
  title: "Digitonix Experts | Digital Solutions That Move Business Forward",
  description: "Digitonix Experts helps ambitious US businesses grow with website development, WordPress, Shopify, SEO, digital marketing, branding, graphic design, and app development.",
  metadataBase: new URL("https://digitonixexperts.com"),
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml", sizes: "any" }],
    shortcut: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon.svg", type: "image/svg+xml" }]
  },
  openGraph: {
    title: "Digitonix Experts",
    description: "Digital solutions that move your business forward.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}<SiteFooter /><MagneticGlowCursor /><SitePreloader /><SiteSoundEffects /></body>
    </html>
  );
}
