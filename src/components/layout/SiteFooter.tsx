import Link from "next/link";
import { cacheLife } from "next/cache";
import { Logo } from "@/components/brand/Logo";
import { NotifyForm } from "@/components/events/NotifyForm";
import { footerNav, legalNav, site } from "@/data/site";

async function Year() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter() {
  return (
    <footer className="on-dark page-x bg-navy-900 text-white">
      <div className="mx-auto max-w-[1360px] pt-20 pb-10 md:pt-28">
        <div id="notify" className="grid scroll-mt-28 gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h2 className="h1 max-w-[14ch]">Hear about the next session first.</h2>
            <p className="mt-5 max-w-[46ch] text-sky-100/85">
              One email when a session is announced, with the date, the speaker and how to get a spot.
            </p>
          </div>
          <NotifyForm tone="dark" idPrefix="footer" />
        </div>

        <div className="mt-20 grid gap-12 border-t border-white/15 pt-14 md:grid-cols-[1.3fr_repeat(3,1fr)]">
          <div className="grid content-start gap-5">
            <Logo tone="white" size={34} />
            <address className="grid gap-1 text-[15px] not-italic text-sky-100/85">
              <span>{site.city}</span>
              <a className="underline-offset-4 hover:underline" href={`mailto:${site.email}`}>
                {site.email}
              </a>
              <a className="underline-offset-4 hover:underline" href={site.phoneHref}>
                {site.phone}
              </a>
            </address>
            <ul className="flex gap-4 text-[15px]">
              {site.social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semibold underline-offset-4 hover:underline">
                    {s.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {footerNav.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="label text-teal-400">{col.title}</h3>
              <ul className="mt-4 grid gap-1">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="inline-flex min-h-10 items-center text-[15px] text-sky-100/90 underline-offset-4 hover:text-white hover:underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 grid gap-4 border-t border-white/15 pt-6 text-[13px] text-sky-100/75">
          <nav aria-label="Legal">
            <ul className="flex flex-wrap gap-x-6">
              {legalNav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-flex min-h-10 items-center underline-offset-4 hover:text-white hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p>© <Year /> Leapstar. {site.city}.</p>
            <p>Building Great Mindsets.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
