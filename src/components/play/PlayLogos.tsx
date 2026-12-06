import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/ssr";
import { organizations, type Organization } from "@/data/programs";
import type { EventView } from "@/lib/schedule";
import { ArchiveCard } from "@/components/events/ArchiveCard";

type Org = Organization;

/** A logo is shown only with the organization's permission. Without it, the name is set in type. */
function LogoCard({ o, dup }: { o: Org; dup?: boolean }) {
  return (
    <li aria-hidden={dup || undefined} className="shrink-0">
      <div className="flex h-28 w-[220px] items-center justify-center rounded-lg border border-sky-200 bg-white px-7 md:h-32 md:w-[250px]">
        {o.logo && o.permissionGranted ? (
          <Image
            src={o.logo}
            alt={dup ? "" : o.name}
            width={220}
            height={88}
            unoptimized={o.logo.endsWith(".svg")}
            className={`w-auto max-w-full object-contain ${o.mark === "badge" ? "h-20" : o.mark === "square" ? "h-16" : "h-10"}`}
          />
        ) : (
          <span className="text-center font-display text-[20px] font-medium">{o.name}</span>
        )}
      </div>
    </li>
  );
}

function Row({ items, reverse, dur }: { items: Org[]; reverse?: boolean; dur: string }) {
  return (
    <div className="play-marquee-wrap overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
      <ul
        className="play-marquee flex w-max gap-4 motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center"
        style={{ ["--marquee-dur" as string]: dur, animationDirection: reverse ? "reverse" : "normal" }}
      >
        {[...items, ...items].map((o, i) => (
          <LogoCard key={`${o.name}-${i}`} o={o} dup={i >= items.length} />
        ))}
      </ul>
    </div>
  );
}

/** Two rows of logos gliding in opposite directions (pause on hover), then the latest past sessions as flyer tiles. */
export function PlayLogos({ sessions, speakerCount }: { sessions: EventView[]; speakerCount: number }) {
  const half = Math.ceil(organizations.length / 2);
  return (
    <section aria-labelledby="met-title" className="relative overflow-hidden bg-white pb-[clamp(80px,9vw,140px)]">
      <div className="page-x">
        <div className="mx-auto max-w-[1360px]">
          <h2 id="met-title" className="display-l">
            Who students have met
          </h2>
          <p className="body-l mt-5 max-w-[56ch] text-ink-muted">
            Speakers and hosts from these organizations have given their time to Leapstar students.
          </p>
        </div>
      </div>

      <div className="mt-12 grid gap-2">
        <Row items={organizations.slice(0, half)} dur="45s" />
        <Row items={organizations.slice(half)} dur="50s" reverse />
      </div>

      <div className="page-x mt-16">
        <div className="mx-auto max-w-[1360px]">
          <h3 className="h1">Past mentorship sessions</h3>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {sessions.map((e) => (
              <li key={e.id} className="flex rounded-lg border border-sky-200">
                <ArchiveCard event={e} />
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
            <Link href="/events/archive" className="inline-flex min-h-11 items-center gap-2 font-semibold text-blue-700 underline decoration-1 underline-offset-4 hover:decoration-2">
              All past sessions <ArrowRight aria-hidden size={18} />
            </Link>
            <Link href="/speakers" className="inline-flex min-h-11 items-center gap-2 font-semibold text-blue-700 underline decoration-1 underline-offset-4 hover:decoration-2">
              Meet all {speakerCount} speakers <ArrowRight aria-hidden size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
