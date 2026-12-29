import type { MetadataRoute } from "next";
import { navItems, posts, SITE_URL } from "@/lib/site-data";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...navItems.map((n) => n.href), ...posts.map((p) => `/blog/${p.slug}`)].map((path) => ({ url: SITE_URL + path }));
}
