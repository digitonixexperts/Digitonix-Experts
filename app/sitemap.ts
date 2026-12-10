import type { MetadataRoute } from "next";

const siteUrl = "https://digitonixexperts.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/contact",
    "/services",
    "/packages",
    "/portfolio",
    "/privacy-policy",
    "/blog",
  ];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
