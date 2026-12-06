import Link from "next/link";
import type { ReactNode } from "react";

export interface LegalSection {
  id: string;
  title: string;
  body: ReactNode;
}

/** Long-form legal page: sticky contents on desktop, 68ch measure. */
export function LegalPage({ sections, updated }: { sections: LegalSection[]; updated: string }) {
  return (
    <div className="page-x section-y bg-sky-50">
      <div className="mx-auto grid max-w-[1360px] gap-12 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-20">
        <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-[14px] font-semibold text-ink-muted">On this page</p>
          <ol className="mt-3 grid gap-1 border-l-2 border-sky-200">
            {sections.map((s) => (
              <li key={s.id}>
                <Link href={`#${s.id}`} className="-ml-[2px] inline-flex min-h-10 items-center border-l-2 border-transparent pl-4 text-[15px] text-navy-900 hover:border-star-blue hover:text-blue-700">
                  {s.title}
                </Link>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-[13px] text-ink-muted">Last updated: {updated}</p>
        </nav>
        <div className="grid max-w-[68ch] gap-14">
          {sections.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-t`} className="scroll-mt-28">
              <h2 id={`${s.id}-t`} className="h2">
                {s.title}
              </h2>
              <div className="mt-5 grid gap-4 text-[16.5px] [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_ul]:grid [&_ul]:gap-2">{s.body}</div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Visible marker for text that still needs the lawyer's pass. */
export function NeedsReview({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-md border-[1.5px] border-dashed border-[#E3B341] bg-[#FFF8E6] px-4 py-3 text-[15px] text-[#5C4100]">
      <strong className="font-semibold">[LEGAL REVIEW NEEDED]</strong> {children}
    </p>
  );
}
