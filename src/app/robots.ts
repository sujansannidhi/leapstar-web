import type { MetadataRoute } from "next";
import { site } from "@/data/site";

/** A review copy on a vercel.app address is kept out of search engines. */
const reviewCopy = Boolean(process.env.VERCEL) && !(process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "").endsWith("theleapstar.com");

export default function robots(): MetadataRoute.Robots {
  if (reviewCopy) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/style-tile", "/admin", "/dashboard", "/recordings/", "/sign-in", "/sign-up", "/onboarding", "/students", "/library"] },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
