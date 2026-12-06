import type { MetadataRoute } from "next";
import { events } from "@/data/events";
import { site } from "@/data/site";
import { speakers } from "@/data/speakers";

const PAGES = ["", "/events", "/events/archive", "/speakers", "/library", "/moments", "/pathways", "/about", "/speak", "/join", "/faq", "/contact", "/privacy", "/childrens-privacy", "/terms", "/cookies", "/acceptable-use"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PAGES.map((p) => ({ url: `${site.url}${p}` })),
    ...speakers.map((s) => ({ url: `${site.url}/speakers/${s.id}` })),
    ...events.map((e) => ({ url: `${site.url}/events/${e.id}` })),
  ];
}
