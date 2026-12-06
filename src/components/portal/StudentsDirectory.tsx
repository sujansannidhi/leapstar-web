"use client";

import Link from "next/link";
import { ArrowLeft, Check, Clock, MagnifyingGlass, UserPlus } from "@phosphor-icons/react";
import { useMemo, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { interestOptions, sampleStudents } from "@/data/portal";
import { setConnection, usePortal } from "@/lib/portal";
import { bannerStyle, initialsOf } from "./ProfileForm";

/**
 * The Students directory: find other Leapstar students, see what they are
 * interested in and which sessions you both attended, and ask to connect.
 * Signed-in students only. A student appears here only if they switched on
 * "Show me in the Students directory". Email and phone are never shown.
 *
 * BACKEND-LATER: real students, connection requests the other student accepts,
 * a report button that reaches the team, and parent consent for students under 18.
 */
export function StudentsDirectory({ sessionTitles }: { sessionTitles: Record<string, string> }) {
  const portal = usePortal();
  const [q, setQ] = useState("");
  const [interest, setInterest] = useState("");
  const [tab, setTab] = useState<"all" | "connections">("all");

  const me = portal?.student;
  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return sampleStudents.filter(
      (s) =>
        (!needle || `${s.name} ${s.school} ${s.interests.join(" ")}`.toLowerCase().includes(needle)) &&
        (!interest || s.interests.includes(interest)) &&
        (tab === "all" || me?.connections[s.id]),
    );
  }, [q, interest, tab, me?.connections]);

  if (portal === undefined) return <div aria-busy="true" className="min-h-[60svh]" />;
  if (!me) {
    return (
      <div className="mx-auto max-w-[560px] rounded-lg bg-white p-8 shadow-md md:p-12">
        <h1 className="h1">Sign in to meet other students</h1>
        <p className="body-l mt-4 text-ink-muted">The Students directory is for Leapstar students only.</p>
        <div className="mt-8">
          <ButtonLink href="/sign-in">Sign in</ButtonLink>
        </div>
      </div>
    );
  }

  const connected = Object.values(me.connections).filter((c) => c === "connected").length;

  return (
    <div className="mx-auto max-w-[1360px]">
      <Link href="/dashboard" className="inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-blue-700 underline-offset-4 hover:underline">
        <ArrowLeft aria-hidden size={18} /> My dashboard
      </Link>
      <h1 className="h1 mt-4">Students</h1>
      <p className="body-l mt-3 max-w-[60ch] text-ink-muted">Find Leapstar students who share your interests or sat in the same sessions, and connect to work on something together.</p>

      <p className="mt-6 rounded-md bg-[#FFF4D6] px-4 py-3 text-[14.5px] text-[#5C3D00]">
        <span className="font-semibold">Preview with sample students.</span> None of these are real people. In this preview a connection is accepted as soon as you tap the waiting badge.
      </p>
      {!me.directoryVisible ? (
        <p className="mt-3 rounded-md bg-sky-100 px-4 py-3 text-[14.5px]">
          You are not listed here yet. To let other students find you, turn on &ldquo;Show me in the Students directory&rdquo; in{" "}
          <Link href="/dashboard#profile" className="font-semibold text-blue-700 underline underline-offset-4">
            your profile
          </Link>
          .
        </p>
      ) : null}

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <div role="tablist" aria-label="Which students to show" className="flex rounded-full bg-white p-1 shadow-sm">
          {(["all", "connections"] as const).map((t) => (
            <button key={t} role="tab" type="button" aria-selected={tab === t} onClick={() => setTab(t)} className={`min-h-10 rounded-full px-4 text-[15px] font-semibold ${tab === t ? "bg-navy-900 text-white" : "text-navy-900"}`}>
              {t === "all" ? "All students" : `My connections (${connected})`}
            </button>
          ))}
        </div>
        <label className="relative min-w-[220px] flex-1">
          <span className="sr-only">Search by name, school or interest</span>
          <MagnifyingGlass aria-hidden size={18} className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-ink-muted" />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, school or interest" className="h-12 w-full rounded-full border-[1.5px] border-sky-200 bg-white pr-4 pl-11 text-[16px] focus:border-star-blue focus:outline-none" />
        </label>
        <label>
          <span className="sr-only">Filter by interest</span>
          <select value={interest} onChange={(e) => setInterest(e.target.value)} className="h-12 rounded-full border-[1.5px] border-sky-200 bg-white px-4 text-[15px] font-medium">
            <option value="">All interests</option>
            {interestOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>
      </div>

      {list.length ? (
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((s) => {
            const state = me.connections[s.id];
            const shared = s.attended.filter((id) => me.attended.includes(id));
            const common = s.interests.filter((i) => me.interests.includes(i));
            return (
              <li key={s.id} className="flex flex-col overflow-hidden rounded-lg bg-white shadow-sm">
                <div className="h-20" style={bannerStyle(s.banner)} />
                <div className="flex flex-1 flex-col px-5 pb-5">
                  <span aria-hidden className="-mt-9 flex size-[72px] items-center justify-center rounded-full border-4 border-white bg-sky-100 font-display text-[26px] font-semibold text-star-blue">
                    {initialsOf(s.name.replace("Sample Student", "S"))}
                  </span>
                  <h2 className="mt-3 font-display text-[26px] leading-tight font-semibold">{s.name}</h2>
                  <p className="text-[14.5px] text-ink-muted">
                    {/^\d+$/.test(s.grade) ? `Grade ${s.grade}` : s.grade} · {s.school}
                  </p>
                  <p className="mt-3 text-[15px]">{s.bio}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {s.interests.map((i) => (
                      <li key={i} className={`rounded-full px-2.5 py-1 text-[13px] font-medium ${common.includes(i) ? "bg-teal-50 text-teal-700" : "bg-sky-100"}`}>
                        {i}
                      </li>
                    ))}
                  </ul>
                  {shared.length ? (
                    <p className="mt-4 text-[14px] text-ink-muted">
                      <span className="font-semibold text-navy-900">Same session:</span> {shared.map((id) => sessionTitles[id] ?? id).join(", ")}
                    </p>
                  ) : null}
                  <div className="mt-auto pt-5">
                    {state === "connected" ? (
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-green-700">
                          <Check aria-hidden size={18} weight="bold" /> Connected
                        </span>
                        <button type="button" onClick={() => setConnection(s.id, null)} className="min-h-11 text-[14px] font-semibold text-ink-muted underline underline-offset-4">
                          Remove
                        </button>
                      </div>
                    ) : state === "pending" ? (
                      <button type="button" onClick={() => setConnection(s.id, "connected")} className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-[#FFF4D6] font-semibold text-[#5C3D00]">
                        <Clock aria-hidden size={18} weight="fill" /> Request sent. Waiting.
                      </button>
                    ) : (
                      <button type="button" onClick={() => setConnection(s.id, "pending")} className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md border-[1.5px] border-blue-600 font-semibold text-blue-700 transition-colors duration-200 hover:bg-blue-600 hover:text-white">
                        <UserPlus aria-hidden size={18} weight="bold" /> Connect
                      </button>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="mt-8 rounded-lg bg-white px-6 py-12 text-center text-ink-muted shadow-sm">{tab === "connections" ? "No connections yet. Find someone under All students." : "No students match that search."}</p>
      )}
    </div>
  );
}
