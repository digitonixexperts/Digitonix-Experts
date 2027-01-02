import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Digitonix Experts | US Digital Agency",
  description: "Learn about Digitonix Experts, a US digital agency helping businesses build better websites, stronger brands, and effective online marketing strategies.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Our Digital Agency | Digitonix Experts",
    description: "Meet Digitonix Experts and learn how our digital team approaches websites, branding, and online growth.",
    url: "https://digitonixexperts.com/about",
    type: "website",
  },
};

export default function AboutLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
