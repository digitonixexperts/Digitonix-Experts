import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Website, SEO & Marketing Packages | Digitonix",
  description: "Compare Digitonix Experts packages for website development, SEO, social media marketing, and creative services. Find an option for your business goals.",
  alternates: { canonical: "/packages" },
  openGraph: {
    title: "Digital Service Packages | Digitonix Experts",
    description: "Explore website, SEO, social media, and creative service packages from Digitonix Experts.",
    url: "https://digitonixexperts.com/packages",
    type: "website",
  },
};

export default function PackagesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
