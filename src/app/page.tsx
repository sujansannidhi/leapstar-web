import { getSchedule } from "@/lib/schedule";
import { getSpeakerLists } from "@/lib/speakers";
import Image from "next/image";
import { Hero } from "@/components/home/Hero";
import { BadgeToPoster } from "@/components/home/BadgeToPoster";
import { SpeakerBadge } from "@/components/home/SpeakerBadge";
import { NineWays } from "@/components/home/NineWays";
import { ClosingBand } from "@/components/home/ClosingBand";
import { PlayUpcoming } from "@/components/play/PlayUpcoming";
import { PlayLogos } from "@/components/play/PlayLogos";
import { LibraryTeaser } from "@/components/home/LibraryTeaser";
import { MomentsStrip } from "@/components/home/MomentsStrip";
import { flags } from "@/data/flags";
import { speakerProfiles } from "@/data/speakerProfiles";

/** Kept short on purpose: the tagline, what's next, who students meet, the nine ways to grow. */
export default async function Home() {
  const [{ upcoming, past }, { past: pastSpeakers }] = await Promise.all([getSchedule(), getSpeakerLists()]);
  const next = upcoming[0] ?? past.find((e) => e.speakers.length);
  const logo = next?.speakers[0] ? speakerProfiles[next.speakers[0].id]?.logo : undefined;
  // The badge only turns into a poster when that poster is on the page: the first upcoming session's flyer.
  const poster = next && next === upcoming[0] ? next.flyer : undefined;
  return (
    <main className="relative">
      {next ? (
        <BadgeToPoster>
          <SpeakerBadge
            next={next}
            logo={logo}
            back={
              poster ? (
                <span className="block -rotate-2 overflow-hidden rounded-lg border-[6px] border-white bg-white shadow-lift">
                  <Image src={poster.src} alt="" width={poster.width} height={poster.height} sizes="46vw" className="h-auto w-full" />
                </span>
              ) : undefined
            }
          />
        </BadgeToPoster>
      ) : null}
      <Hero next={next} logo={logo} />
      <PlayUpcoming events={upcoming} />
      <PlayLogos sessions={past.filter((e) => (e.kind ?? "mentorship") === "mentorship").slice(0, 8)} speakerCount={pastSpeakers.length} />
      {flags.library ? <LibraryTeaser /> : null}
      <NineWays />
      {flags.gallery ? <MomentsStrip /> : null}
      <ClosingBand />
    </main>
  );
}
