import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { services } from "@/lib/site-data";

export const dynamic = "force-static";

const staticPaths = ["/", "/services", "/work", "/about", "/insights", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const servicePaths = services.map((service) => `/services/${service.slug}`);

  return [...staticPaths, ...servicePaths].map((path) => ({
    url: absoluteUrl(path),
  }));
}
