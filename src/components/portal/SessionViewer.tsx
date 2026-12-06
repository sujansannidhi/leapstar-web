"use client";

import { FilePdf, Pause, Play, Presentation } from "@phosphor-icons/react";
import { useEffect, useId, useRef, useState } from "react";
import { StarStroke } from "@/components/brand/StarStroke";
import type { ContactRequest } from "@/lib/portal";
import { ContactRequestPanel } from "./ContactRequestPanel";
import type { PortalSession } from "./types";

const clock = (s: number) => {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = Math.floor(s % 60);
  return `${h ? `${h}:` : ""}${h ? String(m).padStart(2, "0") : m}:${String(sec).padStart(2, "0")}`;
};

const TABS = [
  { id: "moments", label: "Key moments" },
  { id: "transcript", label: "Transcript" },
  { id: "slides", label: "Presentation" },
  { id: "people", label: "Who was there" },
  { id: "contact", label: "Speaker contact" },
] as const;
type TabId = (typeof TABS)[number]["id"];

interface Props {
  session: PortalSession;
  /** Requests this student has made, to show each speaker's status. */
  requests: ContactRequest[];
  /** Names of other students at this session. Empty when attendance is not recorded yet. */
  classmates: string[];
  /** False on the public preview: hides the contact tab. */
  canRequestContact?: boolean;
  initialTab?: TabId;
}

/**
 * One past session: the recording on top, and under it a row of tabs for the key
 * moments (tap one to jump there), the transcript, the presentation, who else was
 * in the room, and the speaker contact request.
 *
 * With a real video file it plays the file. Without one it shows a stand-in
 * player with the same controls, labelled as a sample.
 */
export function SessionViewer({ session, requests, classmates, canRequestContact = true, initialTab = "moments" }: Props) {
  const rec = session.recording;
  const uid = useId();
  const video = useRef<HTMLVideoElement>(null);
  const [tab, setTab] = useState<TabId>(initialTab);
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const duration = rec?.durationSeconds ?? 0;
  const real = Boolean(rec?.video);

  // The stand-in player advances its own clock (30x, so a reviewer can watch the moments change).
  useEffect(() => {
    if (real || !playing || !duration) return;
    const iv = setInterval(() => setT((x) => (x + 15 >= duration ? (setPlaying(false), duration) : x + 15)), 500);
    return () => clearInterval(iv);
  }, [real, playing, duration]);

  function seek(to: number, play = true) {
    setT(to);
    if (real && video.current) {
      video.current.currentTime = to;
      if (play) void video.current.play();
    } else if (play) setPlaying(true);
  }

  const tabs = TABS.filter((x) => x.id !== "contact" || (canRequestContact && session.speakers.length));
  const current = rec ? [...rec.keyMoments].reverse().find((k) => k.at <= t) : undefined;
  const line = rec ? [...rec.transcript].reverse().find((l) => l.at <= t) : undefined;

  return (
    <div className="overflow-hidden rounded-lg bg-white shadow-md">
      {/* Player */}
      {rec ? (
        <div className="on-dark relative bg-navy-900 text-white">
          {real ? (
            <video
              ref={video}
              src={rec.video ?? undefined}
              controls
              playsInline
              preload="metadata"
              className="aspect-video w-full bg-black"
              onTimeUpdate={(e) => setT(e.currentTarget.currentTime)}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
            />
          ) : (
            <div className="relative flex aspect-video w-full flex-col justify-between overflow-hidden p-5 md:p-8">
              <StarStroke className="pointer-events-none absolute -top-16 -right-16 w-[46%] text-white/[.07]" strokeWidth={28} />
              <p className="relative w-fit rounded-sm bg-[#FFF4D6] px-2.5 py-1 text-[12.5px] font-semibold text-[#7A5200]">Sample recording: the real video goes here</p>
              <div className="relative">
                <p className="text-[13px] font-semibold tracking-[.14em] text-teal-400 uppercase">{current ? "Now" : session.series}</p>
                <p className="mt-2 max-w-[24ch] font-display text-[clamp(24px,4.4vw,48px)] leading-[1.02] font-semibold text-balance">{current?.label ?? session.headline}</p>
                {line ? <p className="mt-3 line-clamp-2 max-w-[60ch] text-[14px] text-sky-100 md:text-[15px]">{line.text}</p> : null}
              </div>
              <div className="relative flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  aria-label={playing ? "Pause" : "Play"}
                  className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white text-navy-900 transition-transform duration-200 active:scale-95"
                >
                  {playing ? <Pause aria-hidden size={22} weight="fill" /> : <Play aria-hidden size={22} weight="fill" />}
                </button>
                <div className="relative flex-1">
                  <input
                    type="range"
                    min={0}
                    max={duration}
                    step={5}
                    value={t}
                    onChange={(e) => seek(Number(e.target.value), false)}
                    aria-label="Position in the recording"
                    aria-valuetext={`${clock(t)} of ${clock(duration)}`}
                    className="h-11 w-full cursor-pointer accent-teal-400"
                  />
                  {/* a tick for each key moment */}
                  <div aria-hidden className="pointer-events-none absolute inset-x-2 top-[calc(50%+9px)] h-1.5">
                    {rec.keyMoments.map((k) => (
                      <span key={k.at} className="absolute h-1.5 w-0.5 bg-white/60" style={{ left: `${(k.at / duration) * 100}%` }} />
                    ))}
                  </div>
                </div>
                <span className="shrink-0 text-[13px] tabular-nums text-sky-100">
                  {clock(t)} / {clock(duration)}
                </span>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="flex aspect-[16/6] min-h-40 w-full flex-col items-center justify-center gap-2 bg-sky-100 p-6 text-center">
          <p className="h3">Recording coming soon</p>
          <p className="max-w-[46ch] text-[15px] text-ink-muted">The video, key moments and transcript for this session will appear here once they are ready.</p>
        </div>
      )}

      {/* Tabs */}
      <div role="tablist" aria-label="Session details" className="flex gap-1 overflow-x-auto border-b border-sky-200 px-3 pt-2 [scrollbar-width:none] md:px-5">
        {tabs.map((x) => (
          <button
            key={x.id}
            role="tab"
            type="button"
            id={`${uid}-tab-${x.id}`}
            aria-selected={tab === x.id}
            aria-controls={`${uid}-panel-${x.id}`}
            tabIndex={tab === x.id ? 0 : -1}
            onClick={() => setTab(x.id)}
            onKeyDown={(e) => {
              const i = tabs.findIndex((y) => y.id === tab);
              const next = e.key === "ArrowRight" ? tabs[(i + 1) % tabs.length] : e.key === "ArrowLeft" ? tabs[(i - 1 + tabs.length) % tabs.length] : null;
              if (next) {
                setTab(next.id);
                document.getElementById(`${uid}-tab-${next.id}`)?.focus();
              }
            }}
            className={`min-h-12 shrink-0 border-b-[3px] px-3 text-[15px] font-semibold whitespace-nowrap transition-colors duration-200 ${tab === x.id ? "border-blue-600 text-navy-900" : "border-transparent text-ink-muted hover:text-navy-900"}`}
          >
            {x.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`${uid}-panel-${tab}`} aria-labelledby={`${uid}-tab-${tab}`} tabIndex={0} className="p-5 outline-offset-[-3px] md:p-7">
        {tab === "moments" ? (
          rec?.keyMoments.length ? (
            <ol className="grid gap-1.5">
              {rec.keyMoments.map((k) => {
                const on = current?.at === k.at;
                return (
                  <li key={k.at}>
                    <button
                      type="button"
                      onClick={() => seek(k.at)}
                      aria-current={on || undefined}
                      className={`flex min-h-12 w-full items-center gap-4 rounded-md px-3 py-2 text-left transition-colors duration-200 ${on ? "bg-sky-100" : "hover:bg-sky-50"}`}
                    >
                      <span className={`w-14 shrink-0 rounded-sm px-2 py-1 text-center text-[13px] font-semibold tabular-nums ${on ? "bg-blue-600 text-white" : "bg-sky-100 text-blue-700"}`}>{clock(k.at)}</span>
                      <span className="min-w-0 font-semibold">{k.label}</span>
                      <Play aria-hidden size={16} weight="fill" className="ml-auto shrink-0 text-star-blue" />
                    </button>
                  </li>
                );
              })}
            </ol>
          ) : (
            <Empty>Key moments will be listed here once the recording is processed.</Empty>
          )
        ) : null}

        {tab === "transcript" ? (
          rec?.transcript.length ? (
            <ol className="grid max-h-[420px] gap-1 overflow-y-auto pr-2">
              {rec.transcript.map((l) => {
                const on = line?.at === l.at;
                return (
                  <li key={l.at}>
                    <button type="button" onClick={() => seek(l.at)} aria-current={on || undefined} className={`grid w-full grid-cols-[3.5rem_1fr] gap-4 rounded-md px-3 py-2.5 text-left ${on ? "bg-sky-100" : "hover:bg-sky-50"}`}>
                      <span className="pt-0.5 text-[13px] font-semibold tabular-nums text-blue-700">{clock(l.at)}</span>
                      <span>
                        <span className="block text-[13px] font-semibold text-ink-muted">{l.speaker}</span>
                        <span className="text-[15.5px] leading-relaxed">{l.text}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          ) : (
            <Empty>The transcript will appear here once the recording is processed.</Empty>
          )
        ) : null}

        {tab === "slides" ? (
          rec?.slides ? (
            <a href={rec.slides} target="_blank" rel="noopener noreferrer" className="flex min-h-14 items-center gap-4 rounded-md border border-sky-200 px-4 py-3 font-semibold hover:border-star-blue/50">
              <FilePdf aria-hidden size={26} className="text-blue-700" /> Open the presentation (PDF)<span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : (
            <div className="flex flex-col items-center gap-3 rounded-md border border-dashed border-star-blue/40 bg-sky-50 px-6 py-10 text-center">
              <Presentation aria-hidden size={34} className="text-star-blue" />
              <p className="font-semibold">The speaker&rsquo;s presentation goes here</p>
              <p className="max-w-[46ch] text-[15px] text-ink-muted">When a speaker shares their slides, you can read through them on this tab.</p>
            </div>
          )
        ) : null}

        {tab === "people" ? (
          classmates.length ? (
            <div>
              <p className="text-[15px] text-ink-muted">
                {classmates.length} other Leapstar students were at this session. Only first names are shown, only to students who were there, and only for students who chose to be listed.
              </p>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {classmates.map((c) => (
                  <li key={c} className="flex items-center gap-3 rounded-md bg-sky-50 px-3 py-2.5">
                    <span aria-hidden className="flex size-9 shrink-0 items-center justify-center rounded-full bg-sky-200 font-display text-[15px] font-semibold text-navy-900">
                      {c.split(" ").pop()?.[0]}
                    </span>
                    <span className="font-semibold">{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <Empty>The list of students at this session appears once attendance is recorded.</Empty>
          )
        ) : null}

        {tab === "contact" ? (
          <div className="grid gap-8">
            {session.speakers.map((sp) => (
              <section key={sp.id} aria-label={`Contact ${sp.name}`} className="grid gap-4">
                <div>
                  <p className="h3">{sp.name}</p>
                  <p className="text-[15px] text-ink-muted">{sp.role}</p>
                </div>
                <ContactRequestPanel session={session} speaker={sp} request={requests.find((r) => r.speakerId === sp.id)} />
              </section>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

function Empty({ children }: { children: React.ReactNode }) {
  return <p className="rounded-md bg-sky-50 px-5 py-8 text-center text-[15px] text-ink-muted">{children}</p>;
}
