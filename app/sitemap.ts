import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Add new pages here.
const paths = [
  "/",
  "/services/landscaping",
  // "/services/hardscaping",
  "/services/landscape-design",
  "/services/planting",
  "/services/cleanups",
  "/services/maintenance",
  "/services/on-demand",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: new URL(path, site.url).href }));
}
