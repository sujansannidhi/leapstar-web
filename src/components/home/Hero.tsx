import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { StarStroke } from "@/components/brand/StarStroke";
import type { EventView } from "@/lib/schedule";
import { stats } from "@/data/stats";
import { HeroMotion } from "./HeroMotion";
import { SpeakerBadge } from "./SpeakerBadge";

/**
 * Hero: the tagline, large, beside the next speaker's badge hanging on a Leapstar lanyard.
 * On desktop the badge turns into the session poster in the section underneath as you scroll.
 */
export function Hero({ next, logo }: { next?: EventView; logo?: { src: string; name: string } }) {
  return (
    <section aria-labelledby="hero-title" className="on-dark relative isolate overflow-hidden bg-navy-900 text-white">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(90%_70%_at_88%_10%,rgb(61_113_173/.5),transparent_62%)]" />
      <StarStroke className="pointer-events-none absolute -bottom-40 -left-32 -z-10 w-[640px] text-white/[.045]" strokeWidth={26} />
      <HeroMotion>
        <div className="page-x">
          <div className="relative mx-auto grid min-h-[84svh] w-full max-w-[1360px] items-center gap-12 pt-32 pb-14 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-8 lg:pt-36 lg:pb-20">
            <div>
              <h1 id="hero-title" data-hero-title className="display-xl max-w-[9ch] text-balance">
                Building Great Mindsets
              </h1>
              <p data-hero-rest className="body-l mt-8 max-w-[44ch] text-sky-100">
                Leapstar puts students in a room with the people who do the jobs: a police chief, a NASA leader, founders. Mentorship sessions in Frisco, Texas, for grades 3 to 12 and college.
              </p>
              <div data-hero-rest className="mt-9 grid gap-3 sm:flex sm:items-center">
                <ButtonLink href={next ? `/events/${next.id}` : "/events"} variant="on-dark">
                  {next ? "See the next session" : "See upcoming sessions"}
                </ButtonLink>
                <Link
                  href="/#notify"
                  className="inline-flex min-h-12 items-center justify-center rounded-md border-[1.5px] border-white/50 px-6 font-semibold text-white transition-colors duration-200 hover:border-white hover:bg-white/10 md:min-h-[52px]"
                >
                  Get notified
                </Link>
              </div>
            </div>

            {/* The still badge, for phones and reduced motion. On desktop BadgeToPoster (in the page) shows the animated one in the same spot. */}
            {next ? (
              <div className="relative mx-auto w-[min(84vw,330px)] max-lg:mb-4 lg:absolute lg:top-0 lg:left-[calc((100%-2rem)*6/11+4rem)] lg:mx-0 lg:motion-safe:hidden">
                <SpeakerBadge next={next} logo={logo} />
              </div>
            ) : null}
          </div>
        </div>
      </HeroMotion>

      {/* Plain numbers, no count-up. */}
      <div className="page-x border-t border-white/15">
        <dl className="mx-auto grid max-w-[1360px] grid-cols-3 gap-4 py-7">
          {stats.items.map((s) => (
            <div key={s.id} className="flex flex-col gap-2">
              <dt className="text-[13px] text-sky-100 md:text-[15px]">{s.label}</dt>
              <dd className="order-first font-display text-[32px] leading-none font-semibold md:text-[44px]">
                {s.value}
                {s.suffix}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
