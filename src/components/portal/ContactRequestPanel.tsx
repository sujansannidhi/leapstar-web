"use client";

import { CheckCircle, Clock, EnvelopeSimple, LinkedinLogo, LockKey, Phone, XCircle } from "@phosphor-icons/react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { professionalismGuide } from "@/data/portal";
import { requestContact, type ContactRequest } from "@/lib/portal";
import type { PortalSession } from "./types";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Speaker contact details are never shown straight away. A student who attended
 * the session says who they are and why they want to reach the speaker; an admin
 * approves or declines; only then do the details and the professionalism guide appear.
 */
export function ContactRequestPanel({ session, speaker, request }: { session: PortalSession; speaker: PortalSession["speakers"][number]; request?: ContactRequest }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const first = speaker.name.split(" ")[0];

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const v = (k: string) => String(fd.get(k) ?? "").trim();
    const err: Record<string, string> = {};
    if (v("who").length < 10) err.who = "Tell us a little about yourself (a sentence or two)";
    if (v("why").length < 20) err.why = "Say what you would like to ask or talk about (a sentence or two)";
    if (!EMAIL.test(v("parentEmail"))) err.parentEmail = "Enter a parent or guardian's email";
    setErrors(err);
    if (Object.keys(err).length) return;
    // BACKEND-LATER: POST the request; email the admins; email the parent a copy.
    requestContact({ speakerId: speaker.id, eventId: session.id, who: v("who"), why: v("why"), parentEmail: v("parentEmail") });
  }

  if (request?.status === "pending") {
    return (
      <div role="status" className="flex gap-4 rounded-md bg-sky-100 p-5">
        <Clock aria-hidden size={26} weight="fill" className="mt-0.5 shrink-0 text-star-blue" />
        <div>
          <p className="font-semibold">Request sent. Waiting for the Leapstar team.</p>
          <p className="mt-1 text-[15px] text-ink-muted">
            An admin reads every request. You will see {first}&rsquo;s contact details here once it is approved. We also let your parent or guardian know.
          </p>
        </div>
      </div>
    );
  }

  if (request?.status === "approved") {
    const c = speaker.contact;
    return (
      <div className="grid gap-5">
        <div role="status" className="flex gap-4 rounded-md bg-green-50 p-5">
          <CheckCircle aria-hidden size={26} weight="fill" className="mt-0.5 shrink-0 text-green-700" />
          <div>
            <p className="font-semibold">Approved. Here is how to reach {first}.</p>
            <p className="mt-1 text-[15px]">Read the guide below first, and copy a parent or guardian on every message.</p>
          </div>
        </div>
        <ul className="grid gap-2.5">
          {c?.email ? (
            <li>
              <a href={`mailto:${c.email}`} className="flex min-h-12 items-center gap-3 rounded-md border border-sky-200 bg-white px-4 font-semibold">
                <EnvelopeSimple aria-hidden size={20} className="text-blue-700" /> <span className="break-all">{c.email}</span>
              </a>
            </li>
          ) : null}
          {c?.phone ? (
            <li>
              <a href={`tel:${c.phone.replace(/[^+\d]/g, "")}`} className="flex min-h-12 items-center gap-3 rounded-md border border-sky-200 bg-white px-4 font-semibold">
                <Phone aria-hidden size={20} className="text-blue-700" /> {c.phone}
              </a>
            </li>
          ) : null}
          {c?.linkedin ? (
            <li>
              <a href={c.linkedin} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center gap-3 rounded-md border border-sky-200 bg-white px-4 font-semibold">
                <LinkedinLogo aria-hidden size={20} className="text-blue-700" /> {speaker.name} on LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ) : null}
          {!c?.email && !c?.phone && !c?.linkedin ? (
            <li className="rounded-md border border-dashed border-star-blue/50 bg-sky-50 px-4 py-3 text-[15px] text-ink-muted">
              {/* TODO(content): this speaker's contact details, with their permission (src/data/speakerProfiles.ts). */}
              Leapstar does not have {first}&rsquo;s contact details on file yet. The team will email them to you.
            </li>
          ) : null}
        </ul>
        <div className="rounded-md bg-sky-50 p-5">
          <p className="font-semibold">Before you write: the professionalism guide</p>
          <ol className="mt-3 grid list-decimal gap-2 pl-5 text-[15px] text-ink-muted">
            {professionalismGuide.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ol>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-5">
      {request?.status === "denied" ? (
        <div role="status" className="flex gap-4 rounded-md bg-[#FDECEA] p-5">
          <XCircle aria-hidden size={26} weight="fill" className="mt-0.5 shrink-0 text-error" />
          <p className="text-[15px]">
            <span className="font-semibold">Your last request was not approved.</span> You can send a new one with more detail about what you would like to ask.
          </p>
        </div>
      ) : (
        <div className="flex gap-4 rounded-md bg-sky-100 p-5">
          <LockKey aria-hidden size={26} weight="fill" className="mt-0.5 shrink-0 text-star-blue" />
          <p className="text-[15px]">
            <span className="font-semibold">You were in the room, so you can ask.</span> Tell us who you are and why you would like to reach {first}. The Leapstar team reviews every request before sharing a speaker&rsquo;s details.
          </p>
        </div>
      )}
      <form noValidate onSubmit={submit} className="grid gap-4">
        <TextArea id={`who-${speaker.id}`} name="who" label="Who are you?" hint="Your grade, your school and what you are working on." error={errors.who} />
        <TextArea id={`why-${speaker.id}`} name="why" label={`Why would you like to contact ${first}?`} hint="What you want to ask or follow up on from the session." error={errors.why} />
        <Field id={`parent-${speaker.id}`} name="parentEmail" type="email" inputMode="email" autoComplete="email" label="Parent or guardian's email" hint="We copy them on the decision." error={errors.parentEmail} required />
        <Button type="submit" variant="secondary">
          Send my request
        </Button>
      </form>
    </div>
  );
}

function TextArea({ id, name, label, hint, error }: { id: string; name: string; label: string; hint: string; error?: string }) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-[14px] font-semibold">
        {label}
      </label>
      <p id={`${id}-hint`} className="text-[13px] text-ink-muted">
        {hint}
      </p>
      <textarea
        id={id}
        name={name}
        rows={3}
        required
        aria-invalid={error ? true : undefined}
        aria-describedby={`${id}-hint${error ? ` ${id}-err` : ""}`}
        className={`w-full rounded-sm border-[1.5px] bg-white px-4 py-3 text-[16px] focus:border-star-blue focus:shadow-[0_0_0_3px_rgb(61_113_173/.25)] focus:outline-none ${error ? "border-error" : "border-sky-200"}`}
      />
      {error ? (
        <p id={`${id}-err`} className="text-[13.5px] font-medium text-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}
