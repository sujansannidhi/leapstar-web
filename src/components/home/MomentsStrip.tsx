import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/ssr";
import { PopIn } from "@/components/play/PopIn";
import { publishedPhotos } from "@/data/gallery";

/**
 * A five-photo mosaic that leads to the gallery. It renders nothing until at
 * least five photos have permissionGranted: true in src/data/gallery.ts.
 */
export function MomentsStrip() {
  if (publishedPhotos.length < 5) return null;
  const shots = publishedPhotos.slice(0, 5);
  return (
    <section aria-labelledby="moments-title" className="page-x section-y bg-white">
      <div className="mx-auto max-w-[1360px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="moments-title" className="display-l">
            Leapstar, in photos
          </h2>
          <Link href="/moments" className="inline-flex min-h-11 items-center gap-2 font-semibold text-blue-700 underline decoration-1 underline-offset-4 hover:decoration-2">
            See the gallery <ArrowRight aria-hidden size={18} />
          </Link>
        </div>
        <PopIn className="mt-12 grid auto-rows-[38vw] grid-cols-2 gap-3 md:auto-rows-[clamp(160px,17vw,250px)] md:grid-cols-4 md:gap-4">
          {shots.map((s, i) => (
            <Link key={s.src} href="/moments" data-pop style={{ ["--i" as string]: i }} className={`group relative overflow-hidden rounded-lg bg-sky-100 ${i === 0 ? "col-span-2 row-span-2" : ""}`}>
              <Image src={s.src} alt={s.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]" />
            </Link>
          ))}
        </PopIn>
      </div>
    </section>
  );
}
