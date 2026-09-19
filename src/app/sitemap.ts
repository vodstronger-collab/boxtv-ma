import type { MetadataRoute } from "next";
import { absolutePublicUrl, publicRoutes } from "@/lib/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.map((route) => ({
    url: absolutePublicUrl(route.path),
    lastModified: new Date(route.lastmod),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
