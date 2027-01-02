import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Digital Services for Growing Businesses | Digitonix",
  description: "Explore website development, WordPress, Shopify, SEO, digital marketing, branding, graphic design, and app development services from Digitonix Experts.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Digital Services for Growing Businesses | Digitonix",
    description: "Discover connected digital services designed to support your business goals.",
    url: "https://digitonixexperts.com/services",
    type: "website",
  },
};

export default function ServicesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
