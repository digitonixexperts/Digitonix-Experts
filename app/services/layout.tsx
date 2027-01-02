import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Digital Services for US Businesses | Digitonix",
  description: "Explore website development, WordPress, Shopify, SEO, digital marketing, branding, graphic design, and app development from Digitonix Experts.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Website, SEO & Digital Marketing Services | Digitonix",
    description: "Discover digital services designed to help US businesses build their presence and reach customers.",
    url: "https://digitonixexperts.com/services",
    type: "website",
  },
};

export default function ServicesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
