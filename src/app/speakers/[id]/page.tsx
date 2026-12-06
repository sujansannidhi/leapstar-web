import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Buildings, Globe, LinkedinLogo, LockKey } from "@phosphor-icons/react/ssr";
import { Reveal } from "@/components/motion/Reveal";
import { StarStroke } from "@/components/brand/StarStroke";
import { ButtonLink } from "@/components/ui/Button";
import { SpeakerPhoto } from "@/components/ui/SpeakerPhoto";
import { Spotlight } from "@/components/ui/Spotlight";
import { speakerById, speakers } from "@/data/speakers";
import { speakerProfiles, type SpeakerLink } from "@/data/speakerProfiles";
import { site } from "@/data/site";
import { getSchedule } from "@/lib/schedule";
import { getSpeakerLists } from "@/lib/speakers";

const ALL = speakers;
const firstName = (name: string) => name.split(" ")[0];

export function generateStaticParams() {
  return ALL.map((s) => ({ id: s.id }));
}

export async function generateMetadata({ params }: PageProps<"/speakers/[id]">): Promise<Metadata> {
  const { id } = await params;
  const s = speakerById.get(id);
  if (!s) return { title: "Speaker not found" };
  const role = `${s.title}${s.org ? `, ${s.org}` : ""}`;
  return {
    title: s.name,
    description: `${s.name}, ${role}. A Leapstar speaker on ${s.topic}.`,
  };
}

export default function SpeakerPage({ params }: PageProps<"/speakers/[id]">) {
  return (
    <Suspense fallback={<main aria-busy="true" className="min-h-[80svh] bg-navy-900" />}>
      <SpeakerContent params={params} />
    </Suspense>
  );
}

const LINK_ICON = { linkedin: LinkedinLogo, website: Globe, org: Buildings } as const;

function ContactRow({ link }: { link: SpeakerLink }) {
  const Icon = LINK_ICON[link.kind];
  return (
    <li>
      <a
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex min-h-14 items-center gap-4 rounded-md border border-sky-200 bg-white px-4 py-3 transition-[border-color,translate,box-shadow] duration-300 ease-ui hover:-translate-y-0.5 hover:border-star-blue/50 hover:shadow-md"
      >
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-sky-100 text-blue-700">
          <Icon aria-hidden size={20} />
        </span>
        <span className="flex-1 font-semibold">
          {link.label}
          <span className="sr-only"> (opens in a new tab)</span>
        </span>
        <ArrowUpRight aria-hidden size={18} className="text-ink-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    </li>
  );
}

async function SpeakerContent({ params }: { params: PageProps<"/speakers/[id]">["params"] }) {
  const { id } = await params;
  const s = speakerById.get(id);
  if (!s) notFound();

  const profile = speakerProfiles[id] ?? {};
  const first = firstName(s.name.replace(/^(Dr\.|Chief)\s+/, ""));
  const [{ upcoming, past }, { upcomingIds }] = await Promise.all([getSchedule(), getSpeakerLists()]);
  const coming = upcomingIds.has(id);
  const sessions = [...upcoming, ...past].filter((e) => e.speakerIds.includes(id));

  // Until a full bio is supplied, state only what Leapstar already knows.
  const bio = profile.bio?.length
    ? profile.bio
    : [
        `${s.name} is ${s.title}${s.org ? ` at ${s.org}` : ""}.`,
        coming ? `${first} is speaking with Leapstar students about ${s.topic}.` : `${first} spoke with Leapstar students in Frisco about ${s.topic}.`,
      ];

  const idx = ALL.findIndex((x) => x.id === id);
  const prev = ALL[(idx - 1 + ALL.length) % ALL.length];
  const next = ALL[(idx + 1) % ALL.length];
  const glance = profile.glance ?? [];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: s.name,
    jobTitle: s.title,
    worksFor: s.org ? { "@type": "Organization", name: s.org } : undefined,
    description: bio.join(" "),
    image: s.permissionGranted && "src" in s.headshot ? new URL(s.headshot.src, site.url).toString() : undefined,
    sameAs: profile.links?.map((l) => l.url),
    url: `${site.url}/speakers/${s.id}`,
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      {/* Name card */}
      <section aria-labelledby="speaker-name" className="on-dark relative isolate overflow-hidden bg-navy-900 text-white">
        <Spotlight className="page-x">
          <div className="relative mx-auto grid max-w-[1360px] items-end gap-10 pt-32 pb-14 md:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] md:gap-16 md:pt-40 md:pb-20">
            <div>
              <Link href="/speakers" className="inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-sky-100 underline-offset-4 hover:underline">
                <ArrowLeft aria-hidden size={18} />
                All speakers
              </Link>
              <p className="label mt-8 text-teal-400">{coming ? "Upcoming speaker" : "Past speaker"}</p>
              <h1 id="speaker-name" className="display-l mt-4 text-balance">
                {s.name}
              </h1>
              <p className="body-l mt-6 text-sky-100">
                {s.title}
                {s.org ? `, ${s.org}` : ""}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <p className="rounded-md border-l-[3px] border-teal-400 bg-white/10 px-4 py-3 text-[15px] font-semibold backdrop-blur-sm">
                  <span className="mr-2 font-display text-[12.5px] font-medium tracking-[.14em] text-teal-400 uppercase">Topic</span>
                  {s.topic}
                </p>
                {profile.logo ? (
                  <span className="flex h-[52px] items-center rounded-md bg-white px-4">
                    <Image
                      src={profile.logo.src}
                      alt={profile.logo.name}
                      width={140}
                      height={40}
                      unoptimized={profile.logo.src.endsWith(".svg")}
                      className="h-8 w-auto max-w-[130px] object-contain"
                    />
                  </span>
                ) : null}
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-[340px] md:mr-0">
              <StarStroke className="pointer-events-none absolute -top-10 -right-12 w-[70%] text-teal-400/50" strokeWidth={10} />
              <SpeakerPhoto speaker={s} priority sizes="340px" tone="dark" className="aspect-square w-full ring-8 ring-white/15" />
            </div>
          </div>
        </Spotlight>
      </section>

      {/* The short version first: three facts a student can read in ten seconds. */}
      <section id="bio" aria-labelledby="bio-title" className="page-x section-y scroll-mt-20 bg-white">
        <Reveal className="mx-auto grid max-w-[1360px] gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-20">
          <div>
            <h2 id="bio-title" className="h1" data-reveal-item>
              {first} at a glance
            </h2>
            {glance.length ? (
              <dl className="mt-8 grid max-w-[66ch] border-t border-sky-200" data-reveal-item>
                {glance.map((g) => (
                  <div key={g.label} className="grid gap-1 border-b border-sky-200 py-5 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
                    <dt className="font-display text-[20px] font-semibold text-star-blue">{g.label}</dt>
                    <dd className="text-[17px] leading-relaxed">{g.text}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            {profile.bio?.length ? (
              <details className="group mt-8 max-w-[66ch]" data-reveal-item>
                <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 font-semibold text-blue-700 underline decoration-1 underline-offset-4 hover:decoration-2 [&::-webkit-details-marker]:hidden">
                  Read the full bio <ArrowRight aria-hidden size={18} className="transition-transform duration-300 group-open:rotate-90" />
                </summary>
                <div className="mt-4 grid gap-4 text-[17px] leading-relaxed">
                  {profile.bio.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </details>
            ) : (
              <p className={`max-w-[62ch] text-[17px] leading-relaxed $mt-8`} data-reveal-item>
                {/* TODO(content): a short bio from this speaker. Until then, only what Leapstar already knows is shown. */}
                {bio.join(" ")}
              </p>
            )}
            {profile.links?.length ? (
              <ul className="mt-10 grid max-w-[66ch] gap-3" data-reveal-item>
                {profile.links.map((l) => (
                  <ContactRow key={l.url} link={l} />
                ))}
              </ul>
            ) : null}
          </div>

          <div className="grid content-start gap-5" data-reveal-item>
            <dl className="grid content-start gap-5 rounded-lg bg-sky-50 p-7">
              <div>
                <dt className="label text-star-blue">{coming ? "Speaking about" : "Spoke about"}</dt>
                <dd className="mt-1.5 font-semibold">{s.topic}</dd>
              </div>
              {s.takeaway ? (
                <div>
                  <dt className="label text-star-blue">Good to know</dt>
                  <dd className="mt-1.5 font-semibold">{s.takeaway}</dd>
                </div>
              ) : null}
              {sessions.length ? (
                <div>
                  <dt className="label text-star-blue">{sessions.length === 1 ? "Session" : "Sessions"}</dt>
                  <dd className="mt-2 grid gap-2">
                    {sessions.map((e) => (
                      <Link key={e.id} href={`/events/${e.id}`} className="group flex items-start justify-between gap-3 rounded-md bg-white px-4 py-3 shadow-sm transition-shadow hover:shadow-md">
                        <span>
                          <span className="block leading-snug font-semibold">{e.flyerCopy.headline.replace(/\.$/, "")}</span>
                          <span className="mt-1 block text-[14px] text-ink-muted">{e.status === "past" ? "Past session" : `${e.date.long}, ${e.date.time}`}</span>
                        </span>
                        <ArrowRight aria-hidden size={18} className="mt-1 shrink-0 text-blue-700 transition-transform duration-300 group-hover:translate-x-1" />
                      </Link>
                    ))}
                  </dd>
                </div>
              ) : null}
            </dl>

            {/* Contact details are for students who attended, after the team approves a request. */}
            <div id="contact" className="scroll-mt-24 rounded-lg bg-navy-900 p-7 text-white">
              <LockKey aria-hidden size={28} weight="fill" className="text-teal-400" />
              <p className="h3 mt-4">Want to contact {first}?</p>
              <p className="mt-2 text-[15px] text-sky-100">
                Speaker contact details are for Leapstar students who attended the session. Ask from your dashboard, and the team reviews each request.
              </p>
              <div className="mt-5">
                <ButtonLink href="/dashboard#sessions" variant="on-dark" size="sm">
                  Ask from my dashboard
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Next / previous */}
      <nav aria-label="More speakers" className="page-x bg-sky-50 py-12">
        <div className="mx-auto grid max-w-[1360px] gap-4 sm:grid-cols-2">
          {[
            { s: prev, dir: "Previous" },
            { s: next, dir: "Next" },
          ].map(({ s: o, dir }) => (
            <Link
              key={dir}
              href={`/speakers/${o.id}`}
              className={`group flex items-center gap-5 rounded-lg bg-white p-5 shadow-sm transition-[translate,box-shadow] duration-300 ease-ui hover:-translate-y-1 hover:shadow-md ${dir === "Next" ? "sm:flex-row-reverse sm:text-right" : ""}`}
            >
              <SpeakerPhoto speaker={o} sizes="72px" className="size-[72px] shrink-0" />
              <span className="flex-1">
                <span className="label text-star-blue">{dir} speaker</span>
                <span className="mt-1 block font-display text-[26px] font-semibold leading-tight">{o.name}</span>
                <span className="block text-[14px] text-ink-muted">{o.topic}</span>
              </span>
            </Link>
          ))}
        </div>
      </nav>
    </main>
  );
}
