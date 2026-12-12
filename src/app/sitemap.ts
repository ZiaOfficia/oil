import type { MetadataRoute } from "next";
import { isLive, services, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/about", "/services", "/industries", "/products", "/projects", "/contact"];
  const urls = [...pages, ...services.map((s) => `/services/${s.slug}`)].filter(isLive);
  return urls.map((p) => ({
    url: `${site.url}${p === "/" ? "" : p}`,
    changeFrequency: "monthly" as const,
    priority: p === "/" ? 1 : p.split("/").length > 2 ? 0.7 : 0.8,
  }));
}
