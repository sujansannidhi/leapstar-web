import type { ReactNode } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { LegalPage, NeedsReview, type LegalSection } from "./LegalPage";

/** A paragraph, a bullet list, a table, or a note for the lawyer. */
export type Block = string | string[] | { review: string } | { table: { head: string[]; rows: string[][] } } | { node: ReactNode };
export interface DocSection {
  id: string;
  title: string;
  blocks: Block[];
}

export const LEGAL_VERSION = "Draft, December 5, 2026";

function render(b: Block, i: number): ReactNode {
  if (typeof b === "string") return <p key={i}>{b}</p>;
  if (Array.isArray(b))
    return (
      <ul key={i}>
        {b.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
    );
  if ("review" in b) return <NeedsReview key={i}>{b.review}</NeedsReview>;
  if ("node" in b) return <div key={i}>{b.node}</div>;
  return (
    <div key={i} className="overflow-x-auto rounded-md border border-sky-200 bg-white">
      <table className="w-full min-w-[520px] text-left text-[15px]">
        <thead>
          <tr className="border-b border-sky-200 bg-sky-100">
            {b.table.head.map((h) => (
              <th key={h} scope="col" className="px-4 py-2.5 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {b.table.rows.map((r) => (
            <tr key={r[0]} className="border-b border-sky-100 align-top last:border-0">
              {r.map((c, j) => (j === 0 ? <th key={j} scope="row" className="px-4 py-2.5 font-semibold">{c}</th> : <td key={j} className="px-4 py-2.5">{c}</td>))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * A legal page: the title, a short summary, a notice that the text is a draft
 * awaiting a lawyer, then the sections with a contents list.
 */
export function LegalDoc({ kicker = "Legal", title, intro, summary, sections }: { kicker?: string; title: string; intro: string; summary?: string[]; sections: DocSection[] }) {
  const out: LegalSection[] = sections.map((s) => ({ id: s.id, title: s.title, body: <>{s.blocks.map(render)}</> }));
  return (
    <main>
      <PageHeader kicker={kicker} title={title} intro={intro} />
      <div className="page-x bg-sky-50">
        <div className="mx-auto grid max-w-[1360px] gap-6">
          <p className="max-w-[90ch] rounded-md border-[1.5px] border-dashed border-[#E3B341] bg-[#FFF8E6] px-5 py-4 text-[15px] text-[#5C4100]">
            <strong className="font-semibold">Draft, not yet in effect.</strong> This page was written for Leapstar&rsquo;s attorney to review. Parts marked &ldquo;Legal review needed&rdquo; are open questions. It will be dated and published once approved.
          </p>
          {summary ? (
            <div className="max-w-[90ch] rounded-lg bg-white p-6 shadow-sm md:p-8">
              <h2 className="h3">The short version</h2>
              <ul className="mt-4 grid gap-2.5 text-[16.5px] [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1">
                {summary.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
      <LegalPage sections={out} updated={LEGAL_VERSION} />
    </main>
  );
}
