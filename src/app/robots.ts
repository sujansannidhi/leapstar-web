import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/style-tile", "/admin", "/dashboard", "/recordings/", "/sign-in", "/sign-up", "/onboarding", "/students", "/podcast"] },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
