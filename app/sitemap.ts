import type { MetadataRoute } from "next";
import { SITE_URL, clubPages } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/membership", ...clubPages.map((p) => p.href), "/family-cc", "/reservation"];
  return paths.map((path) => ({ url: `${SITE_URL}${path}/` }));
}
