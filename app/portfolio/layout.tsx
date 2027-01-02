import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Website & Branding Portfolio | Digitonix",
  description: "Explore selected website design, e-commerce, branding, and creative work from Digitonix Experts.",
  alternates: { canonical: "/portfolio" },
  openGraph: {
    title: "Our Website & Branding Portfolio | Digitonix",
    description: "See examples of digital design and brand experiences from Digitonix Experts.",
    url: "https://digitonixexperts.com/portfolio",
    type: "website",
  },
};

export default function PortfolioLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
