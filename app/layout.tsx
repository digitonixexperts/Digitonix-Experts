import type { Metadata } from "next";
import Script from "next/script";
import { headers } from "next/headers";
import "./globals.css";
import SiteFooter from "./components/SiteFooter";
import MagneticGlowCursor from "./components/MagneticGlowCursor";
import SitePreloader from "./components/SitePreloader";
import TawkRobotLauncher from "./components/TawkRobotLauncher";

export async function generateMetadata(): Promise<Metadata> {
  const pathname = headers().get("x-pathname") || "/";
  return {
  title: "Digitonix Experts | Digital Solutions That Move Business Forward",
  description: "Digitonix Experts helps ambitious US businesses grow with website development, WordPress, Shopify, SEO, digital marketing, branding, graphic design, and app development.",
  metadataBase: new URL("https://digitonixexperts.com"),
  alternates: { canonical: pathname },
  verification: {
    google: "ucXbs6qJ_Xd3Byj2IBeyNOPej7pNQ5yW6aLYadUjcrY"
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml", sizes: "any" }],
    shortcut: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon.svg", type: "image/svg+xml" }]
  },
  openGraph: {
    title: "Digitonix Experts",
    description: "Digital solutions that move your business forward.",
    type: "website",
    url: "https://digitonixexperts.com",
    siteName: "Digitonix Experts"
  }
  };
}

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://digitonixexperts.com/#organization",
  name: "Digitonix Experts",
  url: "https://digitonixexperts.com",
  logo: "https://digitonixexperts.com/icon.svg",
  description: "Digital solutions for businesses, including website development, SEO, e-commerce, branding, and digital marketing."
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://digitonixexperts.com/#website",
  name: "Digitonix Experts",
  url: "https://digitonixexperts.com",
  publisher: { "@id": "https://digitonixexperts.com/#organization" },
  inLanguage: "en-US"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>\n        <style>{`#tawk-bubble-container{visibility:hidden!important;opacity:0!important;pointer-events:none!important}`}</style>
        <script id="digitonix-organization-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c") }} />
        <script id="digitonix-website-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema).replace(/</g, "\\u003c") }} />
        <Script id="gtm-data-layer" strategy="beforeInteractive">
          {`window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          gtag('js', new Date());`}
        </Script>
        <Script
          id="google-tag-manager"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-5F264TQS"
          strategy="afterInteractive"
        />
      </head>
      <body>
        {children}
        <TawkRobotLauncher />
        <Script id="tawk-to-chat" strategy="afterInteractive">
          {`var Tawk_API = Tawk_API || {}, Tawk_LoadStart = new Date();
          Tawk_API.onLoad = function () { if (typeof Tawk_API.hideWidget === "function") Tawk_API.hideWidget(); };
          (function () {
            var s1 = document.createElement("script");
            var s0 = document.getElementsByTagName("script")[0];
            s1.async = true;
            s1.src = "https://embed.tawk.to/6b1edc1c59572944033a0f56/1k9o8nleu";
            s1.charset = "UTF-8";
            s1.setAttribute("crossorigin", "*");
            s0.parentNode.insertBefore(s1, s0);
          })();`}
        </Script>
        <SiteFooter />
        <MagneticGlowCursor />
        <SitePreloader />
      </body>
    </html>
  );
}
