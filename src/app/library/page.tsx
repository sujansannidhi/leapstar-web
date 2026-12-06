import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, BookOpenText, Headphones } from "@phosphor-icons/react/ssr";
import { StarStroke } from "@/components/brand/StarStroke";
import { BookCover } from "@/components/library/BookCover";
import { Reveal } from "@/components/motion/Reveal";
import { ClosingCta } from "@/components/pages/ClosingCta";
import { Spotlight } from "@/components/ui/Spotlight";
import { PopIn } from "@/components/play/PopIn";
import { books, bookSponsor, findBook, findPodcast, podcastsSample, podcasts } from "@/data/library";
import { clubs } from "@/data/programs";

export const metadata: Metadata = {
  title: "Library: books and podcasts",
  description: "Weekly book recommendations presented by CONTI Capital, plus podcasts for Leapstar students and families.",
};

const TONE = {
  blue: "bg-blue-600 text-white",
  teal: "bg-teal-400 text-navy-900",
  green: "bg-green-500 text-navy-900",
  navy: "bg-white text-navy-900",
} as const;

const Sample = () =>
  podcastsSample ? <span className="rounded-sm bg-[#FFF4D6] px-2 py-1 align-middle font-sans text-[12px] font-semibold tracking-normal text-[#7A5200] normal-case">Sample picks</span> : null;

import { notFound } from "next/navigation";
import { flags } from "@/data/flags";

export default function LibraryPage() {
  if (!flags.library) notFound();
  const club = clubs.find((c) => c.id === "book-club");
  return (
    <main>
      {/* Title */}
      <section aria-labelledby="library-title" className="on-dark relative isolate overflow-hidden bg-navy-900 text-white">
        <StarStroke className="pointer-events-none absolute -right-24 -bottom-32 -z-10 w-[520px] text-white/5" strokeWidth={26} />
        <Spotlight className="page-x">
          <div className="relative mx-auto grid max-w-[1360px] items-center gap-12 pt-32 pb-16 md:pt-44 md:pb-24 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
            <div>
              <p className="label text-teal-400">The Leapstar library</p>
              <h1 id="library-title" className="display-l mt-4 max-w-[13ch] text-balance">
                Read it. Hear it. Ask about it in the room.
              </h1>
              <p className="body-l mt-7 max-w-[50ch] text-sky-100">
                Books and podcasts on what Leapstar speakers talk about: mindset, money, leadership and building something of your own.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#books" className="inline-flex min-h-12 items-center gap-2 rounded-md bg-white px-6 font-semibold text-navy-900 transition-colors hover:bg-sky-100">
                  <BookOpenText aria-hidden size={20} /> {books.length} books <ArrowDown aria-hidden size={16} />
                </a>
                <a href="#podcasts" className="inline-flex min-h-12 items-center gap-2 rounded-md border-[1.5px] border-white/50 px-6 font-semibold text-white transition-colors hover:border-white hover:bg-white/10">
                  <Headphones aria-hidden size={20} /> {podcasts.length} podcasts <ArrowDown aria-hidden size={16} />
                </a>
              </div>
            </div>
            <div className="mx-auto hidden w-full max-w-[520px] grid-cols-3 items-end gap-6 lg:grid">
              {[books[1], books[0], books[2]].map((b, i) => (
                <BookCover key={b.id} book={b} className={i === 1 ? "-translate-y-8" : ""} />
              ))}
            </div>
          </div>
        </Spotlight>
      </section>

      {/* Books */}
      <section id="books" aria-labelledby="books-title" className="page-x section-y scroll-mt-20 bg-sky-50">
        <div className="mx-auto max-w-[1360px]">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <h2 id="books-title" className="display-l">
                The bookshelf
              </h2>
              <p className="body-l mt-5 max-w-[52ch] text-ink-muted">
                A new book every week, picked by {bookSponsor.picker}, {bookSponsor.pickerRole}, in his newsletter {bookSponsor.source}. The links search library catalogs near you.
              </p>
            </div>
            <div className="flex items-center gap-4 rounded-lg border border-sky-200 bg-white px-6 py-4">
              <p className="label text-ink-muted">Presented by</p>
              <Image src={bookSponsor.logo} alt={bookSponsor.name} width={180} height={48} className="h-9 w-auto object-contain" />
            </div>
          </div>

          <PopIn as="ul" className="mt-16 grid grid-cols-2 gap-x-6 gap-y-14 md:grid-cols-3 lg:gap-x-16">
            {books.map((b, i) => (
              <li key={b.id} data-pop style={{ ["--i" as string]: i % 3 }} className="flex flex-col">
                <div className="flex aspect-[5/5] items-end border-b-[6px] border-sky-200 px-[20%] pb-0">
                  <BookCover book={b} />
                </div>
                <p className="label mt-5 text-star-blue">{b.shelf}</p>
                <h3 className="mt-2 font-display text-[24px] font-semibold leading-tight">{b.title}</h3>
                <p className="mt-1 text-[14.5px] text-ink-muted">{b.author}</p>
                <p className="mt-4 border-l-[3px] border-star-blue pl-3 text-[15px] leading-snug">
                  <span className="label mb-1 block text-ink-muted">{bookSponsor.picker}&rsquo;s take</span>
                  {b.take}
                </p>
                <p className="mt-2 text-[13.5px] text-ink-muted">Week of {b.week}</p>
                <a
                  href={findBook(b)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-3 text-[15px] font-semibold text-blue-700 underline decoration-1 underline-offset-4 hover:decoration-2"
                >
                  Find it at a library <ArrowUpRight aria-hidden size={16} />
                  <span className="sr-only">
                    : {b.title} (opens in a new tab)
                  </span>
                </a>
                <a
                  href={b.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-blue-700 underline decoration-1 underline-offset-4 hover:decoration-2"
                >
                  Read his full recommendation <ArrowUpRight aria-hidden size={16} />
                  <span className="sr-only">
                    of {b.title} on LinkedIn (opens in a new tab)
                  </span>
                </a>
              </li>
            ))}
          </PopIn>

          <p className="mt-16 max-w-[70ch] border-t border-sky-200 pt-6 text-[14.5px] text-ink-muted">
            Book recommendations are presented by {bookSponsor.name} and come from {bookSponsor.source} on LinkedIn. They are written for adults in business, so parents may want to read along. Leapstar does not sell books.
          </p>
        </div>
      </section>

      {/* Podcasts */}
      <section id="podcasts" aria-labelledby="podcasts-title" className="on-dark page-x section-y scroll-mt-20 bg-navy-900 text-white">
        <div className="mx-auto max-w-[1360px]">
          <h2 id="podcasts-title" className="display-l">
            On the way to school <Sample />
          </h2>
          <p className="body-l mt-5 max-w-[52ch] text-sky-100">Shows worth a car ride. Each one is free to listen to. Parents, have a listen first to check it suits your child.</p>

          <PopIn as="ul" className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {podcasts.map((p, i) => (
              <li key={p.id} data-pop style={{ ["--i" as string]: i % 3 }}>
                <a
                  href={findPodcast(p)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="eq-card group flex h-full gap-5 rounded-lg border border-white/15 bg-white/[.06] p-5 transition-[background-color,border-color,translate] duration-300 ease-ui hover:-translate-y-1 hover:border-white/35 hover:bg-white/10"
                >
                  <span className={`flex size-[84px] shrink-0 items-end justify-center gap-[5px] rounded-md p-4 ${TONE[p.tone]}`} aria-hidden>
                    <span className="eq flex h-full w-full items-end justify-center gap-[5px]">
                      {[0, 1, 2, 3, 4].map((n) => (
                        <span key={n} style={{ ["--i" as string]: n }} className="h-full w-[6px] rounded-full bg-current" />
                      ))}
                    </span>
                  </span>
                  <span className="flex flex-1 flex-col">
                    <span className="label text-teal-400">{p.topic}</span>
                    <span className="mt-1.5 font-display text-[26px] font-semibold leading-tight">{p.name}</span>
                    <span className="text-[14px] text-sky-100/80">{p.by}</span>
                    <span className="mt-2.5 text-[15px] leading-snug text-sky-100">{p.why}</span>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[15px] font-semibold underline decoration-1 underline-offset-4 group-hover:decoration-2">
                      Find the show <ArrowUpRight aria-hidden size={16} />
                      <span className="sr-only">(opens in a new tab)</span>
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </PopIn>
        </div>
      </section>

      {/* Book club tie-in */}
      {club ? (
        <section aria-labelledby="club-title" className="page-x section-y bg-white">
          <Reveal className="mx-auto grid max-w-[1360px] items-center gap-10 md:grid-cols-2 md:gap-16">
            <div data-reveal-item className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-lg bg-navy-900 text-white">
              <StarStroke className="absolute -right-10 -bottom-16 w-[60%] text-white/10" strokeWidth={30} />
              <p className="relative font-display text-[clamp(40px,6vw,76px)] leading-[.92] font-bold uppercase">Book<br />Reading<br />Club</p>
            </div>
            <div>
              <h2 id="club-title" className="h1" data-reveal-item>
                Read it with other students
              </h2>
              <p className="body-l mt-6 max-w-[46ch] text-ink-muted" data-reveal-item>
                {club.line}
              </p>
              <p className="mt-7" data-reveal-item>
                <Link href="/pathways" className="inline-flex min-h-11 items-center gap-2 font-semibold text-blue-700 underline decoration-1 underline-offset-4 hover:decoration-2">
                  About the {club.name}
                </Link>
              </p>
            </div>
          </Reveal>
        </section>
      ) : null}

      <ClosingCta
        title="Know a book students should read?"
        line="Tell us the title and why it mattered to you. Speakers, parents and students can all suggest one."
        href="/contact"
        cta="Suggest a book or podcast"
      />
    </main>
  );
}
