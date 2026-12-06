import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ArrowRight } from "@phosphor-icons/react/ssr";
import { Logo } from "@/components/brand/Logo";
import { StarStroke } from "@/components/brand/StarStroke";
import { GappedLine } from "@/components/brand/GappedLine";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { StatusChip } from "@/components/ui/StatusChip";
import { EventPass } from "@/components/events/EventPass";
import { EmptyPass } from "@/components/events/EmptyPass";
import { NotifyForm } from "@/components/events/NotifyForm";
import { SpeakerCard } from "@/components/speakers/SpeakerCard";
import { speakerById, speakers } from "@/data/speakers";
import { stats } from "@/data/stats";
import { getSchedule } from "@/lib/schedule";

export const metadata: Metadata = { title: "Style tile", robots: { index: false } };

const COLORS = [
  { token: "navy-900", hex: "#102D4D", role: "Text, dark bands, footer", text: "white", note: "13.96 on white" },
  { token: "star-blue", hex: "#3D71AD", role: "Logo star, links, focus ring", text: "white", note: "5.04 on white" },
  { token: "blue-600", hex: "#1C78CC", role: "Primary buttons", text: "white", note: "white text 4.56" },
  { token: "blue-500", hex: "#3175B9", role: "Hover, secondary accent", text: "white", note: "white text 4.80" },
  { token: "blue-700", hex: "#155E9F", role: "Pressed; links on sky", text: "white", note: "6.70 on white" },
  { token: "teal-400", hex: "#11B8CA", role: "Accent on navy only", text: "navy", note: "5.80 on navy" },
  { token: "green-500", hex: "#20B985", role: "Enrolling dot; on navy", text: "navy", note: "5.54 on navy" },
  { token: "sky-50", hex: "#F5F8FC", role: "Page background", text: "navy", note: "navy 13.10" },
  { token: "sky-100", hex: "#E7EFF8", role: "Cards, alt bands", text: "navy", note: "navy 12.03" },
  { token: "sky-200", hex: "#D3E1F1", role: "Borders, perforation", text: "navy", note: "decorative" },
] as const;

const MOTION = [
  ["ease-out", "cubic-bezier(.16, 1, .3, 1)", "Reveals, hero, star intro"],
  ["ease-ui", "cubic-bezier(.25, 1, .5, 1)", "Hover, press, panels"],
  ["ease-in-out", "cubic-bezier(.65, 0, .35, 1)", "Page wipe, pinned scrub"],
  ["press", "120ms", "Button scale .97"],
  ["hover", "200ms", "Fill sweep, color"],
  ["ui", "320ms", "Chips, menus, panels"],
  ["reveal", "560ms + 70ms stagger", "Opacity + 24px rise, once"],
  ["hero", "1100ms", "Headline unmask, star intro (under 1.2s)"],
] as const;

function Block({ n, title, children, note }: { n: string; title: string; note?: string; children: ReactNode }) {
  return (
    <section className="page-x border-t border-sky-200 py-16 md:py-24" aria-labelledby={`tile-${n}`}>
      <div className="mx-auto max-w-[1360px]">
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
          <h2 id={`tile-${n}`} className="h2">
            {title}
          </h2>
          {note ? <p className="max-w-[56ch] text-[15px] text-ink-muted">{note}</p> : null}
        </div>
        {children}
      </div>
    </section>
  );
}

export default async function StyleTile() {
  const { upcoming } = await getSchedule();
  const one = upcoming.find((e) => e.speakers.length === 1);
  const two = upcoming.find((e) => e.speakers.length === 2);
  const panel = one
    ? {
        ...one,
        id: "sample-panel",
        title: "[SAMPLE] Three ways to run a business",
        status: "enrolling" as const,
        speakers: ["das-nobel", "abid-abedi", "saman-samii"].flatMap((id) => speakerById.get(id) ?? []),
        description: "[SAMPLE COPY] Used here to review the 3+ speaker \"Panel\" layout.",
      }
    : undefined;

  return (
    <main>
      {/* Cover */}
      <header className="page-x relative overflow-hidden bg-white pt-10 pb-20 md:pb-28">
        <div className="mx-auto max-w-[1360px]">
          <div className="flex items-center justify-between">
            <Logo />
            <p className="text-[14px] text-ink-muted">Style tile, v1 · 27 Nov 2026</p>
          </div>
          <div className="mt-20 grid gap-12 md:mt-28">
            <h1 className="display-xl max-w-[13ch] text-balance">Frisco students meet the people who actually do the jobs.</h1>
            <div className="grid max-w-[1000px] gap-5 text-[16.5px] md:grid-cols-2 md:gap-10">
              <p>
                <strong>Direction: the Saturday pass.</strong> Swiss event poster crossed with conference wayfinding. Every event
                is a poster with a tear-off pass stub. Lines are drawn like the logo star: one stroke with gaps, the gap being
                the leap.
              </p>
              <p className="text-ink-muted">Oswald for names, numbers and posters. Poppins for everything people read. Light by default, navy bands for drama.</p>
            </div>
          </div>
        </div>
      </header>

      <Block n="logo" title="Logo" note="Cut from the deck cover at high resolution, never redrawn. The stroke version is only for motion and is swapped for the official file once it lands.">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="flex aspect-[4/3] min-w-0 items-center justify-center rounded-lg bg-white p-10 shadow-sm">
            <Logo variant="stacked" size={240} />
          </div>
          <div className="on-dark flex aspect-[4/3] min-w-0 items-center justify-center rounded-lg bg-navy-900 p-10">
            <Logo variant="stacked" tone="white" size={240} />
          </div>
          <div className="flex aspect-[4/3] min-w-0 flex-col items-center justify-center gap-8 rounded-lg bg-sky-100 p-10">
            <Logo size={44} />
            <StarStroke draw className="w-28 text-star-blue" title="Star stroke, drawing on" />
            <p className="text-center text-[13px] text-ink-muted">Header lockup · star draw (intro motion)</p>
          </div>
        </div>
      </Block>

      <Block n="color" title="Color" note="Brand values from the logo and deck. blue-700 is derived so links pass on sky backgrounds. Teal and green are never text on light surfaces (2.4:1).">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {COLORS.map((c) => (
            <li key={c.token} className="overflow-hidden rounded-lg bg-white shadow-sm">
              <div
                className={`flex h-28 items-end p-3 font-display text-[22px] font-semibold ${c.text === "white" ? "text-white" : "text-navy-900"} ${c.token === "sky-50" ? "border-b border-sky-200" : ""}`}
                style={{ background: c.hex }}
              >
                Aa
              </div>
              <div className="p-3 text-[13px] leading-snug">
                <p className="font-semibold">{c.token}</p>
                <p className="font-mono text-ink-muted">{c.hex}</p>
                <p className="mt-1">{c.role}</p>
                <p className="text-ink-muted">{c.note}</p>
              </div>
            </li>
          ))}
        </ul>
      </Block>

      <Block n="type" title="Type" note="Oswald 500–700 / Poppins 400–600, both self-hosted through next/font. Tracked uppercase labels appear only on posters, passes and the stats band.">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div className="grid gap-8">
            <div>
              <p className="mb-2 text-[13px] text-ink-muted">display-l · Oswald 700</p>
              <p className="display-l">Space &amp; Innovation</p>
            </div>
            <div>
              <p className="mb-2 text-[13px] text-ink-muted">h1 · Oswald 600</p>
              <p className="h1">Who students have met</p>
            </div>
            <div>
              <p className="mb-2 text-[13px] text-ink-muted">h2 · Oswald 600</p>
              <p className="h2">Nine ways to grow</p>
            </div>
            <div>
              <p className="mb-2 text-[13px] text-ink-muted">h3 · Oswald 500</p>
              <p className="h3">Inside McDonald&rsquo;s: how a restaurant really runs</p>
            </div>
          </div>
          <div className="grid content-start gap-8">
            <div>
              <p className="mb-2 text-[13px] text-ink-muted">label · Oswald 500, tracked</p>
              <p className="label text-star-blue">Saturday session · Grades 6–12</p>
            </div>
            <div>
              <p className="mb-2 text-[13px] text-ink-muted">h4 · Poppins 600</p>
              <p className="h4">How invitations work</p>
            </div>
            <div>
              <p className="mb-2 text-[13px] text-ink-muted">body-l · Poppins 400</p>
              <p className="body-l max-w-[52ch]">
                Christyl C. Johnson, Ph.D., a former Deputy Associate Administrator at NASA, met Leapstar students at the MTX
                Group office to talk about space and innovation.
              </p>
            </div>
            <div>
              <p className="mb-2 text-[13px] text-ink-muted">body · Poppins 400</p>
              <p className="max-w-[60ch]">
                Most sessions are on Saturdays in Frisco, and most are by invitation. Many are held at The Caddo Suite, 12800
                Westridge Blvd, with parking in the lot outside.
              </p>
            </div>
            <div>
              <p className="mb-2 text-[13px] text-ink-muted">stat · Oswald 700</p>
              <p className="stat">400+</p>
            </div>
          </div>
        </div>
      </Block>

      <Block n="buttons" title="Buttons and status" note="One primary per section. Hover sweeps a darker fill in from the left; primary buttons pull toward the cursor up to 6px. Tab through to see the star-blue focus ring.">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="flex flex-wrap items-center gap-4 rounded-lg bg-white p-8 shadow-sm">
            <Magnetic>
              <ButtonLink href="#tile-events">See the next session</ButtonLink>
            </Magnetic>
            <ButtonLink href="#tile-forms" variant="secondary">
              Speak with us
            </ButtonLink>
            <Button disabled>This session is full</Button>
            <a href="#tile-events" className="inline-flex min-h-11 items-center gap-2 font-semibold text-star-blue underline decoration-1 underline-offset-4 hover:decoration-2">
              All past speakers <ArrowRight aria-hidden size={18} />
            </a>
          </div>
          <div className="on-dark flex flex-wrap items-center gap-4 rounded-lg bg-navy-900 p-8">
            <ButtonLink href="#tile-forms" variant="on-dark">
              Get notified
            </ButtonLink>
            <a href="#tile-events" className="inline-flex min-h-11 items-center font-semibold text-white underline decoration-1 underline-offset-4 hover:decoration-2">
              Partner with us
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-3 rounded-lg bg-white p-8 shadow-sm lg:col-span-2">
            <StatusChip status="enrolling" />
            <StatusChip status="invitation" />
            <StatusChip status="closed" />
            <StatusChip status="past" />
            <span className="rounded-sm bg-teal-50 px-2.5 py-1 text-[13px] font-semibold text-teal-700">Field trips</span>
            <span className="rounded-sm bg-teal-50 px-2.5 py-1 text-[13px] font-semibold text-teal-700">Book reading club</span>
            <p className="w-full pt-2 text-[13px] text-ink-muted">
              Status is computed from the event dates and its access setting. It is never typed by hand, so a past event can&rsquo;t show as upcoming.
            </p>
          </div>
        </div>
      </Block>

      <Block
        n="events"
        title="The Saturday pass"
        note="Poster (4:5, same template every time, exportable for Instagram) plus a tear-off stub. Date, venue, status and the button render at first paint with no animation. Hover to tilt."
      >
        <div className="grid gap-14">
          {one ? <EventPass event={one} priority /> : null}
          {two ? <EventPass event={two} /> : null}
          {panel ? <EventPass event={panel} /> : null}
          <EmptyPass />
        </div>
      </Block>

      <section aria-labelledby="tile-stats" className="on-dark page-x relative overflow-hidden bg-navy-900 py-24 text-white md:py-32">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(70%_90%_at_100%_0%,rgb(61_113_173/.35),transparent_65%)]" />
        <div className="relative mx-auto max-w-[1360px]">
          <h2 id="tile-stats" className="label text-teal-400">
            Since {stats.since}
          </h2>
          <dl className="mt-10 grid gap-12 md:grid-cols-3">
            {stats.items.map((s) => (
              <div key={s.id} className="flex flex-col border-t border-white/15 pt-6">
                <dt className="order-2 mt-4 text-[17px] text-sky-100">{s.label}</dt>
                <dd className="stat order-1">
                  {s.value}
                  {s.suffix}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 text-[13px] text-sky-100/70">As of {stats.asOf}. Numbers from Leapstar&rsquo;s own records.</p>
        </div>
      </section>

      <Block n="speakers" title="Speaker card" note="Taken from the deck: round headshot on a sky square, the name in Oswald, the topic on a navy bar. The homepage marquee uses these.">
        <div className="-mx-2 flex gap-5 overflow-x-auto px-2 pb-4">
          {speakers.slice(2, 7).map((s) => (
            <SpeakerCard key={s.id} speaker={s} />
          ))}
        </div>
      </Block>

      <Block n="line" title="The gapped line" note="Connectors are drawn like the star: one stroke, with a gap where it leaps. Used for How it works, dividers and the hero ticker. It draws itself on scroll.">
        <div className="rounded-lg bg-white p-8 shadow-sm md:p-12">
          <ol className="grid gap-10 md:grid-cols-3 md:gap-0">
            {[
              ["Get on the list", "Leave a parent email and say whether you\u2019re a parent or a student."],
              ["Get an invitation", "When a session fits your child\u2019s grade, we email the date, the speaker and a sign-up link."],
              ["Show up on Saturday", "Most sessions are at The Caddo Suite, 12800 Westridge Blvd, Frisco."],
            ].map(([t, d], i, all) => (
              <li key={t} className="grid content-start gap-4 md:pr-8">
                <div className="flex items-center gap-3">
                  <span className="flex size-14 shrink-0 items-center justify-center rounded-full border-2 border-star-blue bg-white font-display text-[24px] font-semibold text-star-blue">
                    {i + 1}
                  </span>
                  {i < all.length - 1 ? <GappedLine className="hidden h-6 flex-1 text-star-blue md:block" /> : null}
                </div>
                <p className="h3">{t}</p>
                <p className="max-w-[36ch] text-ink-muted">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </Block>

      <Block n="forms" title="Forms" note="Labels always visible, 52px fields, errors as icon plus text. Get notified has the Parent/Student switch from Girls Who Code. Submit is mocked: UI only for now.">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg bg-white p-8 shadow-sm">
            <p className="h3 mb-6">Get notified</p>
            <NotifyForm idPrefix="tile-light" />
          </div>
          <div className="on-dark rounded-lg bg-navy-900 p-8 text-white">
            <p className="h3 mb-6">Footer newsletter</p>
            <NotifyForm tone="dark" idPrefix="tile-dark" />
          </div>
        </div>
      </Block>

      <Block n="motion" title="Motion tokens" note="Only transform and opacity (plus SVG stroke offset). With reduced motion there is no smooth scroll, pinning, marquee, parallax, cursor effects or intro; simple fades stay.">
        <div className="overflow-x-auto rounded-lg bg-white shadow-sm">
          <table className="w-full min-w-[560px] text-left text-[15px]">
            <thead className="border-b border-sky-200 text-[13px] text-ink-muted">
              <tr>
                <th className="px-5 py-3 font-semibold">Token</th>
                <th className="px-5 py-3 font-semibold">Value</th>
                <th className="px-5 py-3 font-semibold">Use</th>
              </tr>
            </thead>
            <tbody>
              {MOTION.map(([t, v, u]) => (
                <tr key={t} className="border-b border-sky-100 last:border-0">
                  <td className="px-5 py-3 font-semibold">{t}</td>
                  <td className="px-5 py-3 font-mono text-[13.5px]">{v}</td>
                  <td className="px-5 py-3 text-ink-muted">{u}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Block>
    </main>
  );
}
