import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Digitonix Experts | Start Your Project",
  description: "Contact Digitonix Experts to discuss your website, SEO, branding, e-commerce, or digital marketing project. Let's plan your next move.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Digitonix Experts | Start Your Project",
    description: "Tell us about your project and connect with Digitonix Experts.",
    url: "https://digitonixexperts.com/contact",
    type: "website",
  },
};

export default function ContactLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
