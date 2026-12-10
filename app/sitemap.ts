import type { MetadataRoute } from "next";
import { readdirSync, existsSync } from "node:fs";
import path from "node:path";
import { generateStaticParams as getServiceParams } from "./services/[slug]/page";

const siteUrl = "https://digitonixexperts.com";
const appDirectory = path.join(process.cwd(), "app");

function discoverStaticRoutes(directory = appDirectory, segments: string[] = []): string[] {
  if (!existsSync(directory)) return [];

  const entries = readdirSync(directory, { withFileTypes: true });
  const routes: string[] = [];

  if (entries.some((entry) => entry.isFile() && /^page\.(tsx|ts|jsx|js)$/.test(entry.name))) {
    const isDynamic = segments.some((segment) => segment.startsWith("[") && segment.endsWith("]"));
    if (!isDynamic && !segments.includes("api")) {
      routes.push(segments.length ? `/${segments.join("/")}` : "");
    }
  }

  for (const entry of entries) {
    if (!entry.isDirectory() || entry.name.startsWith("_") || entry.name === "api") continue;
    routes.push(...discoverStaticRoutes(path.join(directory, entry.name), [...segments, entry.name]));
  }

  return routes;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = discoverStaticRoutes();
  const serviceRoutes = getServiceParams().map(({ slug }) => `/services/${slug}`);
  const routes = [...new Set([...staticRoutes, ...serviceRoutes])];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/services/") ? 0.8 : 0.7,
  }));
}
