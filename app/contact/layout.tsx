import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Digitonix Experts | Start a Project",
  description: "Contact Digitonix Experts to discuss website design, development, SEO, branding, or digital marketing for your business in the USA.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Our Digital Agency | Digitonix Experts",
    description: "Tell Digitonix Experts about your project and connect with our team to plan the next step.",
    url: "https://digitonixexperts.com/contact",
    type: "website",
  },
};

export default function ContactLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
