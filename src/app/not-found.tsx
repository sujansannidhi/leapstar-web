import Link from "next/link";
import { StarStroke } from "@/components/brand/StarStroke";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="page-x relative grid min-h-[80dvh] place-items-center overflow-hidden bg-white pt-32 pb-20">
      <StarStroke className="pointer-events-none absolute -right-20 top-24 w-[min(70vw,520px)] text-sky-100" strokeWidth={24} />
      <div className="relative mx-auto w-full max-w-[1360px]">
        <p className="label text-star-blue">Page not found</p>
        <h1 className="display-l mt-5 max-w-[14ch]">This page missed the leap.</h1>
        <p className="body-l mt-6 max-w-[48ch] text-ink-muted">The link may be old, or the event may have moved to the archive.</p>
        <div className="mt-10 flex flex-wrap items-center gap-5">
          <ButtonLink href="/events">See upcoming events</ButtonLink>
          <Link href="/" className="inline-flex min-h-11 items-center font-semibold text-blue-700 underline underline-offset-4">
            Go to the homepage
          </Link>
        </div>
      </div>
    </main>
  );
}
