import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Website, SEO & Marketing Packages | Digitonix",
  description: "Explore Digitonix Experts service packages for website development, WordPress, Shopify, SEO, social media, branding, and digital growth.",
  alternates: { canonical: "/packages" },
  openGraph: {
    title: "Website, SEO & Marketing Packages | Digitonix",
    description: "Find a digital service package that fits your business goals and next stage of growth.",
    url: "https://digitonixexperts.com/packages",
    type: "website",
  },
};

export default function PackagesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
