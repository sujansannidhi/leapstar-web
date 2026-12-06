"use client";

import { LockKey } from "@phosphor-icons/react";
import { ButtonLink } from "@/components/ui/Button";
import { sampleClassmates } from "@/data/portal";
import { usePortal } from "@/lib/portal";
import { SessionViewer } from "./SessionViewer";
import type { PortalSession } from "./types";

/** Recordings are for signed-in students who attended the session. */
export function RecordingGate({ session }: { session: PortalSession }) {
  const portal = usePortal();
  if (portal === undefined) return <div aria-busy="true" className="min-h-[50svh]" />;
  const student = portal.student;
  const attended = student?.attended.includes(session.id);
  if (!student || !attended) {
    return (
      <div className="rounded-lg bg-white p-8 shadow-md md:p-12">
        <LockKey aria-hidden size={32} weight="fill" className="text-star-blue" />
        <h2 className="h2 mt-4">{student ? "This recording is for students who attended." : "Sign in to watch this recording."}</h2>
        <p className="mt-3 max-w-[52ch] text-ink-muted">
          {student
            ? "If you were at this session and it is missing from your dashboard, email the team and we will add it."
            : "Recordings, key moments and transcripts are for Leapstar students who were in the room."}
        </p>
        <div className="mt-6">
          <ButtonLink href={student ? "/dashboard" : "/sign-in"}>{student ? "Back to my dashboard" : "Sign in"}</ButtonLink>
        </div>
      </div>
    );
  }
  return <SessionViewer session={session} requests={portal.requests.filter((r) => r.studentId === student.id)} classmates={student.sampleData ? sampleClassmates : []} />;
}
