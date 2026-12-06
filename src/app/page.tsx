import { getSchedule } from "@/lib/schedule";
import Image from "next/image";
import { Hero } from "@/components/home/Hero";
import { BadgeToPoster } from "@/components/home/BadgeToPoster";
import { SpeakerBadge } from "@/components/home/SpeakerBadge";
import { NineWays } from "@/components/home/NineWays";
import { ClosingBand } from "@/components/home/ClosingBand";
import { PlayUpcoming } from "@/components/play/PlayUpcoming";
import { MomentsStrip } from "@/components/home/MomentsStrip";
import { flags } from "@/data/flags";

/** Kept short on purpose: the tagline, what's next, the nine ways to grow. */
export default async function Home() {
  const { upcoming, past } = await getSchedule();
  const next = upcoming[0] ?? past.find((e) => e.speakers.length);
  // Company logos are off the site until each organization has agreed in writing.
  const logo = undefined;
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
      <NineWays />
      {flags.gallery ? <MomentsStrip /> : null}
      <ClosingBand />
    </main>
  );
}
