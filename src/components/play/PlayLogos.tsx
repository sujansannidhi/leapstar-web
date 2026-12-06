import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/ssr";
import { organizations, type Organization } from "@/data/programs";
import type { Speaker } from "@/data/types";
import { SpeakerPhoto } from "@/components/ui/SpeakerPhoto";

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

/** Two rows of logos gliding in opposite directions (pause on hover), then the past speakers' faces. */
export function PlayLogos({ speakers }: { speakers: Speaker[] }) {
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

      <div className="page-x mt-14">
        <div className="mx-auto flex max-w-[1360px] flex-col items-center gap-5">
          <h3 className="h3">Meet the speakers</h3>
          <ul className="flex flex-wrap justify-center -space-x-3 [&_[role=img]]:bg-sky-100">
            {speakers.map((s, i) => (
              <li
                key={s.id}
                className="relative transition-transform duration-300 ease-ui hover:z-20 hover:-translate-y-2 hover:scale-110 focus-within:z-20"
                style={{ zIndex: speakers.length - i }}
              >
                <Link href={`/speakers/${s.id}`} className="block rounded-full" title={s.name}>
                  <SpeakerPhoto speaker={s} sizes="64px" className="size-14 border-4 border-white shadow-md md:size-16" />
                  <span className="sr-only">
                    {s.name}, {s.title}
                    {s.org ? `, ${s.org}` : ""}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/speakers"
            className="inline-flex min-h-11 items-center gap-2 font-semibold text-blue-700 underline decoration-1 underline-offset-4 hover:decoration-2"
          >
            Meet all {speakers.length} speakers <ArrowRight aria-hidden size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
