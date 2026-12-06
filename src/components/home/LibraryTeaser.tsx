import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpenText, Headphones } from "@phosphor-icons/react/ssr";
import { BookCover } from "@/components/library/BookCover";
import { PopIn } from "@/components/play/PopIn";
import { Spotlight } from "@/components/ui/Spotlight";
import { books, bookSponsor, podcasts } from "@/data/library";

/** Home teaser for the library: four books standing on a shelf, and the way in to the podcasts. */
export function LibraryTeaser() {
  const picks = [books[0], books[1], books[2], books[4]];
  return (
    <section aria-labelledby="library-teaser-title" className="on-dark relative overflow-hidden bg-navy-900 text-white">
      <Spotlight className="page-x section-y">
        <div className="relative mx-auto grid max-w-[1360px] items-center gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
          <div>
            <p className="label text-teal-400">New: the Leapstar library</p>
            <h2 id="library-teaser-title" className="display-l mt-4 text-balance">
              Between sessions, read and listen.
            </h2>
            <p className="body-l mt-6 max-w-[44ch] text-sky-100">
              A new book every week from {bookSponsor.picker} of {bookSponsor.name}, plus podcasts on mindset, money and building something of your own.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/library#books" className="inline-flex min-h-12 items-center gap-2 rounded-md bg-white px-6 font-semibold text-navy-900 transition-colors hover:bg-sky-100">
                <BookOpenText aria-hidden size={20} /> Browse the bookshelf <ArrowRight aria-hidden size={18} />
              </Link>
              <Link href="/library#podcasts" className="inline-flex min-h-12 items-center gap-2 rounded-md border-[1.5px] border-white/50 px-6 font-semibold text-white transition-colors hover:border-white hover:bg-white/10">
                <Headphones aria-hidden size={20} /> {podcasts.length} podcasts
              </Link>
            </div>
            <div className="mt-10 flex w-fit items-center gap-4 rounded-md bg-white px-5 py-3">
              <p className="label text-ink-muted">Bookshelf presented by</p>
              <Image src={bookSponsor.logo} alt={bookSponsor.name} width={160} height={42} className="h-7 w-auto object-contain" />
            </div>
          </div>

          <PopIn className="relative">
            <div className="grid grid-cols-4 items-end gap-[5%] px-[4%]">
              {picks.map((b, i) => (
                <div key={b.id} data-pop style={{ ["--i" as string]: i * 1.5 }}>
                  <BookCover book={b} />
                </div>
              ))}
            </div>
            <div aria-hidden className="h-3 rounded-full bg-gradient-to-b from-sky-100/40 to-sky-100/10" />
            <div aria-hidden className="mx-[3%] h-8 bg-gradient-to-b from-black/30 to-transparent blur-md" />
          </PopIn>
        </div>
      </Spotlight>
    </section>
  );
}
