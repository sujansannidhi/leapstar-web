import type { MetadataRoute } from "next";
import { events } from "@/data/events";
import { site } from "@/data/site";

const PAGES = ["", "/events", "/moments", "/pathways", "/about", "/speak", "/join", "/faq", "/contact", "/privacy", "/childrens-privacy", "/terms", "/cookies", "/acceptable-use"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PAGES.map((p) => ({ url: `${site.url}${p}` })),
    ...events.map((e) => ({ url: `${site.url}/events/${e.id}` })),
  ];
}
