import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://digitonixexperts.com/sitemap.xml",
    host: "https://digitonixexperts.com",
  };
}
