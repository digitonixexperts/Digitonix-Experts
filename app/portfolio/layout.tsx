import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Web Design & Branding Portfolio | Digitonix",
  description: "Explore Digitonix Experts portfolio projects across website design, e-commerce, logos, and branding for businesses and growing brands.",
  alternates: { canonical: "/portfolio" },
  openGraph: {
    title: "Our Digital Design Portfolio | Digitonix Experts",
    description: "View selected website, e-commerce, logo, and branding work by Digitonix Experts.",
    url: "https://digitonixexperts.com/portfolio",
    type: "website",
  },
};

export default function PortfolioLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
