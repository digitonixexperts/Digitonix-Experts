import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Digitonix Experts | Our Digital Agency",
  description: "Meet Digitonix Experts, a digital agency helping US businesses grow through website development, branding, SEO, e-commerce, and digital marketing.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Digitonix Experts | Our Digital Agency",
    description: "Get to know the team and approach behind Digitonix Experts.",
    url: "https://digitonixexperts.com/about",
    type: "website",
  },
};

export default function AboutLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
