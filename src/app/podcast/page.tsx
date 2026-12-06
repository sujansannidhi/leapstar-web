import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { flags } from "@/data/flags";

export const metadata: Metadata = { title: "Podcast", robots: { index: false } };

/** Podcast: a stub, hidden until flags.podcast is true (src/data/flags.ts). No links point here. */
export default function PodcastPage() {
  if (!flags.podcast) notFound();
  return (
    <main>
      {/* TODO(content): the podcast name, episodes and where it is published. */}
      <PageHeader kicker="Podcast" title="The Leapstar podcast" intro="Episodes will be listed here." />
    </main>
  );
}
