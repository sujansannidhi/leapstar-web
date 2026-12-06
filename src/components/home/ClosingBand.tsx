import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";

/** One closing ask for parents, with plain links for everyone else. */
export function ClosingBand() {
  return (
    <section aria-labelledby="close-title" className="on-blue page-x bg-blue-600 py-[clamp(72px,8vw,120px)] text-white">
      <div className="mx-auto max-w-[1360px]">
        <h2 id="close-title" className="display-l max-w-[16ch]">
          Your child could be in the room next time.
        </h2>
        <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
          <ButtonLink href="/#notify" variant="on-dark">
            Get notified
          </ButtonLink>
          <Link href="/speak" className="inline-flex min-h-11 items-center font-semibold underline decoration-1 underline-offset-4 hover:decoration-2">
            Speak with us
          </Link>
          <Link href="/speak#partner" className="inline-flex min-h-11 items-center font-semibold underline decoration-1 underline-offset-4 hover:decoration-2">
            Partner with us
          </Link>
        </div>
      </div>
    </section>
  );
}
