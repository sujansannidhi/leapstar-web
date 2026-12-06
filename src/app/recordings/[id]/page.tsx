import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft } from "@phosphor-icons/react/ssr";
import { RecordingGate } from "@/components/portal/RecordingGate";
import { toPortalSession } from "@/lib/portalData";
import { allEventIds, getSchedule } from "@/lib/schedule";

export const metadata: Metadata = { title: "Session recording", robots: { index: false, follow: false } };

export function generateStaticParams() {
  return allEventIds().map((id) => ({ id }));
}

/**
 * One page per session recording: the video, the key moments (tap to jump),
 * and the transcript. It reads src/data/recordings/<session id>.json, the file
 * the recording agent will write. Until that file has real data the page says
 * "Recording coming soon".
 */
export default function RecordingPage({ params }: PageProps<"/recordings/[id]">) {
  return (
    <main className="page-x pt-28 pb-24 md:pt-36">
      <div className="mx-auto max-w-[1000px]">
        <Link href="/dashboard#sessions" className="inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-blue-700 underline-offset-4 hover:underline">
          <ArrowLeft aria-hidden size={18} /> My sessions
        </Link>
        <Suspense fallback={<div aria-busy="true" className="min-h-[60svh]" />}>
          <Content params={params} />
        </Suspense>
      </div>
    </main>
  );
}

async function Content({ params }: { params: PageProps<"/recordings/[id]">["params"] }) {
  const { id } = await params;
  const { past } = await getSchedule();
  const e = past.find((x) => x.id === id);
  if (!e) notFound();
  const session = toPortalSession(e);
  return (
    <>
      <p className="mt-6 font-semibold text-star-blue">{session.series}</p>
      <h1 className="h1 mt-1 text-balance">{session.headline}</h1>
      {session.speakers.length ? <p className="body-l mt-3 text-ink-muted">With {session.speakers.map((s) => s.name).join(" & ")}</p> : null}
      <div className="mt-8">
        <RecordingGate session={session} />
      </div>
    </>
  );
}
