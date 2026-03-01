import type { MetadataRoute } from "next";
import { NAV } from "@/content/site";
import { absoluteUrl } from "@/lib/site-url";

const EXTRA_ROUTES = ["/privacy", "/terms", "/accessibility", "/sitemap-page"];

export default function sitemap(): MetadataRoute.Sitemap {
  const allRoutes = [...new Set([...NAV.map((n) => n.href), ...EXTRA_ROUTES])];

  return allRoutes.map((href) => ({
    url: absoluteUrl(href),
    lastModified: new Date(),
  }));
}
