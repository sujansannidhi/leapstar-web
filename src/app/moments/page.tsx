import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { ClosingCta } from "@/components/pages/ClosingCta";
import { PhotoGrid } from "@/components/ui/PhotoGrid";
import { StarStroke } from "@/components/brand/StarStroke";
import { flags } from "@/data/flags";
import { publishedPhotos } from "@/data/gallery";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos from Leapstar mentorship sessions, field trips and clubs in Frisco, Texas.",
};

/**
 * The gallery. A photo appears only when its entry in src/data/gallery.ts has
 * permissionGranted: true. Until the first one does, visitors see why it is empty.
 */
export default function MomentsPage() {
  if (!flags.gallery) notFound();
  const photos = publishedPhotos;
  return (
    <main>
      <PageHeader
        kicker="Gallery"
        title="What a Leapstar session looks like."
        intro={
          photos.length
            ? `${photos.length} photos from mentorship sessions, field trips and clubs. Tap any photo to see it full size.`
            : "Photos from mentorship sessions, field trips and clubs."
        }
      />
      <section aria-label="Photos" className="page-x bg-white pb-24 md:pb-32">
        <div className="mx-auto max-w-[1360px]">
          {photos.length ? (
            <PhotoGrid photos={photos} columns="columns-2 md:columns-3 xl:columns-4" />
          ) : (
            <div className="relative overflow-hidden rounded-lg bg-sky-50 px-7 py-16 md:px-14 md:py-24">
              <StarStroke className="pointer-events-none absolute -right-16 -bottom-24 w-[380px] text-sky-200" strokeWidth={30} />
              <h2 className="h1 relative max-w-[18ch] text-balance">Photos are on their way.</h2>
              <p className="body-l relative mt-6 max-w-[54ch] text-ink-muted">
                We only post a photo once every student in it, or their parent, has said yes. We are collecting those permissions now, and photos will appear here as they come in.
              </p>
            </div>
          )}
          <p className="mt-10 max-w-[70ch] border-t border-sky-200 pt-6 text-[14.5px] text-ink-muted">
            To have a photo of you or your child removed, email{" "}
            <a href={`mailto:${site.email}`} className="font-semibold text-blue-700 underline underline-offset-4">
              {site.email}
            </a>{" "}
            and it will be taken down.
          </p>
        </div>
      </section>
      <ClosingCta title="Be in the room next time." line="See who is speaking next and ask for a spot." href="/events" cta="See upcoming sessions" />
    </main>
  );
}
