"use client";

import { CheckCircle, Star, Trash, UploadSimple, XCircle } from "@phosphor-icons/react";
import { useState, type FormEvent } from "react";
import { SessionFlyer } from "@/components/events/SessionFlyer";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { flags } from "@/data/flags";
import { REWARD_AFTER } from "@/data/portal";
import { addDraft, decideRequest, removeDraft, usePortal } from "@/lib/portal";

const when = (iso: string) => new Date(iso).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" });

/**
 * The admin screen: review speaker contact requests, create a session with a
 * flyer, see social media consent, and (behind flags.loyalty) the attendance streaks.
 *
 * Preview only. It reads the same browser storage as the student dashboard, so a
 * request made as a student on this device shows up here.
 * BACKEND-LATER: admin sign-in. This page must not ship without it.
 */
export function AdminPanel({ eventTitles, speakerNames }: { eventTitles: Record<string, string>; speakerNames: Record<string, string> }) {
  const portal = usePortal();
  const [flyer, setFlyer] = useState<string | null>(null);
  const [draft, setDraft] = useState({ series: "Founder Talks", headline: "", subline: "", speakerName: "", speakerRole: "" });
  const [saved, setSaved] = useState(false);
  if (portal === undefined) return <div aria-busy="true" className="min-h-[60svh]" />;

  const pending = portal.requests.filter((r) => r.status === "pending");
  const decided = portal.requests.filter((r) => r.status !== "pending");
  const student = portal.student;

  function create(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const v = (k: string) => String(fd.get(k) ?? "").trim();
    if (!v("headline")) return;
    // BACKEND-LATER: save the event and upload the flyer file. Today it is kept as a draft in this browser.
    addDraft({ ...draft, date: v("date"), time: v("time"), venue: v("venue"), flyer });
    e.currentTarget.reset();
    setFlyer(null);
    setDraft({ series: "Founder Talks", headline: "", subline: "", speakerName: "", speakerRole: "" });
    setSaved(true);
  }

  const set = (k: keyof typeof draft) => (e: React.ChangeEvent<HTMLInputElement>) => setDraft((d) => ({ ...d, [k]: e.target.value }));

  return (
    <div className="mx-auto grid max-w-[1200px] grid-cols-[minmax(0,1fr)] gap-10">
      <div>
        <p className="font-semibold text-star-blue">Leapstar team</p>
        <h1 className="h1 mt-1">Admin</h1>
        <p className="mt-4 max-w-[70ch] rounded-md bg-[#FFF4D6] px-4 py-3 text-[14.5px] text-[#5C3D00]">
          <span className="font-semibold">Preview.</span> This screen has no sign-in yet and only sees data saved in this browser. It must sit behind an admin login before the site goes live.
        </p>
      </div>

      {/* Contact requests */}
      <section aria-labelledby="req-title" className="rounded-lg bg-white p-6 shadow-sm md:p-8">
        <h2 id="req-title" className="h2">
          Speaker contact requests
        </h2>
        <p className="mt-2 text-ink-muted">Approve a request and the student sees the speaker&rsquo;s details and the professionalism guide on their dashboard.</p>
        {pending.length ? (
          <ul className="mt-6 grid gap-4">
            {pending.map((r) => (
              <li key={r.id} className="rounded-md border border-sky-200 p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-semibold">
                    {r.studentName} <span className="font-normal text-ink-muted">asks to contact</span> {speakerNames[r.speakerId] ?? r.speakerId}
                  </p>
                  <p className="text-[13.5px] text-ink-muted">{when(r.createdAt)}</p>
                </div>
                <p className="mt-1 text-[14px] text-ink-muted">Session: {eventTitles[r.eventId] ?? r.eventId} · Parent: {r.parentEmail}</p>
                <dl className="mt-4 grid gap-3 text-[15px]">
                  <div>
                    <dt className="font-semibold">Who they are</dt>
                    <dd className="mt-0.5">{r.who}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold">Why they want to reach the speaker</dt>
                    <dd className="mt-0.5">{r.why}</dd>
                  </div>
                </dl>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Button type="button" size="sm" onClick={() => decideRequest(r.id, "approved")} icon={<CheckCircle aria-hidden size={18} weight="fill" />}>
                    Approve
                  </Button>
                  <Button type="button" size="sm" variant="quiet" onClick={() => decideRequest(r.id, "denied")} icon={<XCircle aria-hidden size={18} />}>
                    Decline
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-6 rounded-md bg-sky-50 px-5 py-6 text-ink-muted">No requests are waiting.</p>
        )}
        {decided.length ? (
          <details className="mt-6">
            <summary className="min-h-11 cursor-pointer font-semibold text-blue-700">Decided ({decided.length})</summary>
            <ul className="mt-3 grid gap-2 text-[15px]">
              {decided.map((r) => (
                <li key={r.id} className="flex flex-wrap justify-between gap-2 rounded-md bg-sky-50 px-4 py-2.5">
                  <span>
                    {r.studentName} → {speakerNames[r.speakerId] ?? r.speakerId}
                  </span>
                  <span className="font-semibold">{r.status === "approved" ? "Approved" : "Declined"}{r.decidedAt ? `, ${when(r.decidedAt)}` : ""}</span>
                </li>
              ))}
            </ul>
          </details>
        ) : null}
      </section>

      {/* Create a session */}
      <section aria-labelledby="new-title" className="rounded-lg bg-white p-6 shadow-sm md:p-8">
        <h2 id="new-title" className="h2">
          Create a session
        </h2>
        <p className="mt-2 text-ink-muted">Fill in the details and upload the flyer. With no flyer, the Leapstar flyer on the right is used.</p>
        <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
          <form onSubmit={create} className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="d-series" name="series" label="Series line" hint="For example: Founder Talks" value={draft.series} onChange={set("series")} />
              <Field id="d-headline" name="headline" label="Headline" hint="For example: From Idea to Business." value={draft.headline} onChange={set("headline")} required />
            </div>
            <Field id="d-subline" name="subline" label="Second line" hint="For example: Entrepreneurship & investing for students" value={draft.subline} onChange={set("subline")} />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="d-speaker" name="speakerName" label="Speaker" value={draft.speakerName} onChange={set("speakerName")} />
              <Field id="d-role" name="speakerRole" label="Speaker's role" value={draft.speakerRole} onChange={set("speakerRole")} />
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <Field id="d-date" name="date" type="date" label="Date" />
              <Field id="d-time" name="time" label="Time" hint="2:00 – 4:00 PM" />
              <Field id="d-venue" name="venue" label="Venue" />
            </div>
            <div className="grid gap-1.5">
              <label htmlFor="d-flyer" className="text-[14px] font-semibold">
                Flyer image
              </label>
              <label htmlFor="d-flyer" className="flex min-h-14 cursor-pointer items-center gap-3 rounded-sm border-[1.5px] border-dashed border-star-blue/50 bg-sky-50 px-4 font-semibold text-blue-700">
                <UploadSimple aria-hidden size={20} /> {flyer ? "Flyer added. Choose a different file" : "Choose a JPG or PNG"}
              </label>
              <input
                id="d-flyer"
                type="file"
                accept="image/png,image/jpeg"
                className="sr-only"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (!f) return setFlyer(null);
                  const r = new FileReader();
                  r.onload = () => setFlyer(String(r.result));
                  r.readAsDataURL(f);
                }}
              />
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Button type="submit">Save as a draft</Button>
              {saved ? (
                <p role="status" className="font-semibold text-green-700">
                  Draft saved below.
                </p>
              ) : null}
            </div>
          </form>
          <div className="max-w-[300px]">
            <p className="mb-2 text-[14px] font-semibold">Preview</p>
            {flyer ? (
              // eslint-disable-next-line @next/next/no-img-element -- a local file preview
              <img src={flyer} alt="Uploaded flyer preview" className="w-full rounded-xs shadow-md" />
            ) : (
              <SessionFlyer
                data={{
                  title: draft.headline,
                  flyerCopy: { series: draft.series || "Series", headline: draft.headline || "Headline goes here.", subline: draft.subline || undefined },
                  speakers: draft.speakerName
                    ? [{ id: "draft", name: draft.speakerName, title: draft.speakerRole || "Role", topic: "", headshot: { placeholder: "" }, permissionGranted: false }]
                    : [],
                }}
              />
            )}
          </div>
        </div>
        {portal.drafts.length ? (
          <ul className="mt-8 grid gap-2 border-t border-sky-200 pt-6">
            {portal.drafts.map((d) => (
              <li key={d.id} className="flex flex-wrap items-center justify-between gap-3 rounded-md bg-sky-50 px-4 py-3">
                <span>
                  <span className="font-semibold">{d.headline}</span>
                  <span className="text-ink-muted"> · {[d.speakerName, d.date, d.venue].filter(Boolean).join(" · ") || "no details yet"}</span>
                </span>
                <button type="button" onClick={() => removeDraft(d.id)} className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-error">
                  <Trash aria-hidden size={18} /> Remove
                </button>
              </li>
            ))}
          </ul>
        ) : null}
      </section>

      {/* Consent */}
      <section aria-labelledby="consent-title" className="rounded-lg bg-white p-6 shadow-sm md:p-8">
        <h2 id="consent-title" className="h2">
          Social media consent
        </h2>
        <p className="mt-2 text-ink-muted">Check this list before posting a photo or a name. Each row shows the choice and when it was made.</p>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-[15px]">
            <thead>
              <tr className="border-b border-sky-200 text-[13.5px] text-ink-muted">
                <th className="py-2 pr-4 font-semibold">Name</th>
                <th className="py-2 pr-4 font-semibold">Source</th>
                <th className="py-2 pr-4 font-semibold">May be featured</th>
                <th className="py-2 font-semibold">Recorded</th>
              </tr>
            </thead>
            <tbody>
              {student ? (
                <tr className="border-b border-sky-100">
                  <td className="py-2.5 pr-4 font-semibold">{student.name}</td>
                  <td className="py-2.5 pr-4">Account</td>
                  <td className="py-2.5 pr-4">{student.socialMediaConsent ? "Yes" : "No"}</td>
                  <td className="py-2.5">{when(student.socialMediaConsentAt)}</td>
                </tr>
              ) : null}
              {portal.signups.map((s) => (
                <tr key={s.createdAt} className="border-b border-sky-100">
                  <td className="py-2.5 pr-4 font-semibold">{s.name}</td>
                  <td className="py-2.5 pr-4">Sign-up: {eventTitles[s.eventId] ?? s.eventId}</td>
                  <td className="py-2.5 pr-4">{s.socialMediaConsent ? "Yes" : "No"}</td>
                  <td className="py-2.5">{when(s.socialMediaConsentAt)}</td>
                </tr>
              ))}
              {!student && !portal.signups.length ? (
                <tr>
                  <td colSpan={4} className="py-6 text-ink-muted">
                    Nobody has signed up on this device yet.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </section>

      {/* Loyalty streaks: built, hidden until flags.loyalty is switched on. */}
      {flags.loyalty ? (
        <section aria-labelledby="streak-title" className="rounded-lg bg-white p-6 shadow-sm md:p-8">
          <h2 id="streak-title" className="h2">
            Attendance streaks
          </h2>
          <p className="mt-2 text-ink-muted">A student is flagged for a reward after {REWARD_AFTER} sessions.</p>
          {student ? (
            <p className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-md bg-sky-50 px-4 py-3">
              <span className="font-semibold">{student.name}</span>
              <span className="flex items-center gap-3">
                {student.attended.length} sessions
                {student.attended.length >= REWARD_AFTER ? (
                  <span className="inline-flex items-center gap-1.5 rounded-sm bg-green-50 px-2.5 py-1 text-[13px] font-semibold text-green-700">
                    <Star aria-hidden size={16} weight="fill" /> Reward due
                  </span>
                ) : null}
              </span>
            </p>
          ) : (
            <p className="mt-6 text-ink-muted">No students yet.</p>
          )}
        </section>
      ) : null}
    </div>
  );
}
