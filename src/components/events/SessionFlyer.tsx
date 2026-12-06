import Image from "next/image";
import { Globe, UsersThree } from "@phosphor-icons/react/ssr";
import type { FlyerCopy, Speaker } from "@/data/types";
import { SpeakerPhoto } from "@/components/ui/SpeakerPhoto";
import { StarStroke } from "@/components/brand/StarStroke";

export interface FlyerData {
  title: string;
  flyerCopy: FlyerCopy;
  speakers: Speaker[];
  /** Only passed for upcoming sessions. Past sessions never show a date. */
  when?: { day: string; time: string };
  where?: { name: string; address: string };
}

function role(s: Speaker) {
  return `${s.title}${s.org ? `, ${s.org}` : ""}`;
}

/**
 * The Leapstar session flyer, in code. One template for every session, modeled on
 * the printed flyers: logo and tagline, a series line with a blue rule, a bold
 * headline with a brush underline, the speaker's photo, and a "Meet your speaker"
 * panel. Past sessions use the short form: no date, no venue, less text.
 * Sized in container units, so it reads the same as a card or a full poster.
 */
export function SessionFlyer({ data, className = "" }: { data: FlyerData; className?: string }) {
  const { flyerCopy: c, speakers } = data;
  const n = speakers.length;
  const past = !data.when;
  const names = n === 2 && speakers[0].name.split(" ").pop() === speakers[1].name.split(" ").pop()
    ? `${speakers[0].name.split(" ")[0]} & ${speakers[1].name}`
    : speakers.map((s) => s.name).join(" & ");
  // Size the headline so its longest word fits the column without breaking.
  const longest = Math.max(...c.headline.split(/\s+/).map((w) => w.length));
  const headSize = Math.min(8.6, 49 / (longest * 0.6));
  const label = `Flyer: ${c.series}. ${c.headline} ${c.subline ?? ""}${n ? ` With ${speakers.map((s) => s.name).join(" and ")}.` : ""}`;

  return (
    <div role="img" aria-label={label} className={`@container relative aspect-[4/5] overflow-hidden rounded-xs border border-sky-200 bg-white text-navy-900 ${className}`}>
      <div aria-hidden className="flex h-full flex-col p-[5.5cqi]">
        {/* Logo with the tagline */}
        <span className="flex items-stretch gap-[1.4cqi]" style={{ height: "9.5cqi" }}>
          <Image src="/brand/logo-star.png" alt="" width={200} height={192} sizes="60px" className="h-full w-auto" />
          <span className="flex w-[24cqi] flex-col justify-between pt-[.9cqi]">
            <Image src="/brand/logo-wordmark.png" alt="" width={600} height={127} sizes="160px" className="h-auto w-full" />
            <span className="block text-justify font-sans text-[1.55cqi] leading-none font-semibold whitespace-nowrap text-star-blue uppercase [text-align-last:justify]">
              Building Great Mindsets
            </span>
          </span>
        </span>

        <div className="mt-[5cqi] grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)_36cqi] gap-[4.5cqi]">
          <div className="flex min-w-0 flex-col">
            <p className="border-l-[.7cqi] border-blue-600 pl-[2.2cqi] font-sans text-[2.9cqi] leading-tight font-semibold tracking-[.2em] uppercase">{c.series}</p>
            <p className="mt-[3.4cqi] font-sans leading-[1.06] font-bold tracking-[-.02em] text-balance" style={{ fontSize: `${headSize.toFixed(2)}cqi` }}>{c.headline}</p>
            {/* brush underline, as on the printed flyers */}
            <svg viewBox="0 0 300 18" className="mt-[1.2cqi] h-[2.6cqi] w-[34cqi] text-[#8DBBEE]" fill="none">
              <path d="M4 11c38-6 92-9 142-6 30 2 52-3 86-1 24 1 44 0 64-2" stroke="currentColor" strokeWidth="9" strokeLinecap="round" />
            </svg>
            {c.subline ? <p className="mt-[2.6cqi] font-sans text-[4.1cqi] leading-snug font-semibold">{c.subline}</p> : null}
          </div>

          {/* Photo */}
          <div className="flex flex-col gap-[2cqi]">
            {n === 0 ? (
              <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[2cqi] bg-navy-900">
                <StarStroke className="w-[62%] text-white" strokeWidth={34} />
              </div>
            ) : n === 1 ? (
              <SpeakerPhoto speaker={speakers[0]} shape="square" sizes="(min-width: 768px) 260px, 40vw" className="aspect-square w-full rounded-[2cqi]" />
            ) : (
              <div className="grid aspect-square grid-cols-2 gap-[1.6cqi]">
                {speakers.slice(0, 2).map((s) => (
                  <SpeakerPhoto key={s.id} speaker={s} shape="square" sizes="130px" className="h-full w-full rounded-[2cqi]" />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Meet your speaker */}
        {n ? (
          <div className="mt-[4cqi] rounded-[2.6cqi] bg-sky-100 px-[4.4cqi] py-[3.4cqi]">
            <p className="font-sans text-[2.3cqi] leading-none font-semibold tracking-[.24em] uppercase">{n === 1 ? "Meet your speaker" : "Meet your speakers"}</p>
            <p className="mt-[1.8cqi] font-sans text-[6cqi] leading-[1.05] font-bold tracking-[-.01em]">{names}</p>
            <p className="mt-[1.4cqi] line-clamp-2 font-sans text-[3.2cqi] leading-snug text-ink-muted">{role(speakers[0])}</p>
          </div>
        ) : null}

        {/* When and where: upcoming sessions only */}
        {data.when ? (
          <div className="mt-[3.4cqi] grid grid-cols-2 gap-[3cqi] border-t border-sky-200 pt-[3cqi] font-sans text-[3.1cqi] leading-snug">
            <p>
              <span className="block font-bold">{data.when.day}</span>
              {data.when.time}
            </p>
            {data.where ? (
              <p className="border-l border-sky-200 pl-[3cqi]">
                <span className="block font-bold">{data.where.name}</span>
                <span className="line-clamp-2">{data.where.address}</span>
              </p>
            ) : null}
          </div>
        ) : null}

        <div className="mt-[3.4cqi] flex items-center justify-between gap-[2cqi] rounded-[1.6cqi] bg-navy-900 px-[4cqi] py-[2.6cqi] font-sans text-[2.6cqi] leading-none font-semibold text-white">
          <span className="flex items-center gap-[1.6cqi] tracking-[.18em] uppercase">
            <UsersThree weight="fill" className="size-[3.6cqi]" />
            {past ? "Leapstar session" : "By invitation only"}
          </span>
          <span className="flex items-center gap-[1.4cqi] font-medium">
            <Globe className="size-[3.6cqi]" />
            www.theleapstar.com
          </span>
        </div>
      </div>
    </div>
  );
}
