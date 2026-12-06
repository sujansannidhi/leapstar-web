"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Camera, CheckCircle, Clock, EnvelopeSimple, HandHeart, MapPin, UsersThree, PencilSimple, Phone, SignOut, XCircle } from "@phosphor-icons/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { StarStroke } from "@/components/brand/StarStroke";
import { SessionFlyer } from "@/components/events/SessionFlyer";
import { Button, ButtonLink } from "@/components/ui/Button";
import { flags } from "@/data/flags";
import { REWARD_AFTER, sampleClassmates, volunteerRoles } from "@/data/portal";
import { auth } from "@/lib/auth";
import { toggleVolunteer, usePortal, type Student } from "@/lib/portal";
import { bannerStyle, initialsOf, ProfileForm } from "./ProfileForm";
import { SessionViewer } from "./SessionViewer";
import type { PortalNext, PortalSession } from "./types";

const NAV = [
  { href: "#next", label: "Next session" },
  { href: "#sessions", label: "My sessions" },
  { href: "#contacts", label: "Speaker contacts" },
  { href: "/students", label: "Students" },
  { href: "#volunteer", label: "Volunteer" },
  { href: "#profile", label: "My profile" },
];

/**
 * The student dashboard, on one page. Left: the student's Leapstar badge (photo,
 * name, bio, contact, interests). Right, top to bottom: the next session, the
 * stamp card of sessions attended, each past session with its recording, the
 * speaker contact requests, and volunteering.
 */
export function Dashboard({ sessions, next }: { sessions: PortalSession[]; next: PortalNext | null }) {
  const portal = usePortal();
  const [picked, setPicked] = useState<string | null>(null);
  const router = useRouter();
  const needsSetup = Boolean(portal?.student && !portal.student.onboarded);
  useEffect(() => {
    if (needsSetup) router.replace("/onboarding");
  }, [needsSetup, router]);

  if (portal === undefined) return <div aria-busy="true" className="min-h-[70svh]" />;
  const student = portal.student;
  if (!student) {
    return (
      <div className="page-x pt-36 pb-28">
        <div className="mx-auto max-w-[560px] rounded-lg bg-white p-8 shadow-md md:p-12">
          <h1 className="h1">Sign in to see your dashboard</h1>
          <p className="body-l mt-4 text-ink-muted">Your sessions, recordings and speaker contacts live here.</p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <ButtonLink href="/sign-in">Sign in</ButtonLink>
            <Link href="/sign-up" className="font-semibold text-blue-700 underline underline-offset-4">
              Create an account
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const mine = sessions.filter((s) => student.attended.includes(s.id));
  const active = mine.find((s) => s.id === picked) ?? mine[0];
  const myRequests = portal.requests.filter((r) => r.studentId === student.id);
  const first = student.name.split(" ")[0];
  const speakerName = (id: string) => sessions.flatMap((s) => s.speakers).find((s) => s.id === id)?.name ?? "the speaker";

  return (
    <div className="page-x pt-28 pb-24 md:pt-32">
      <div className="mx-auto max-w-[1360px]">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <div>
            <p className="font-semibold text-star-blue">Student dashboard</p>
            <h1 className="h1 mt-1">Hi, {first}.</h1>
          </div>
          <button type="button" onClick={() => void auth.signOut()} className="inline-flex min-h-11 items-center gap-2 font-semibold text-blue-700 underline-offset-4 hover:underline">
            <SignOut aria-hidden size={18} /> Sign out
          </button>
        </div>

        <nav aria-label="On this page" className="-mx-[var(--page-x)] mt-6 overflow-x-auto px-[var(--page-x)] [scrollbar-width:none]">
          <ul className="flex gap-2">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="inline-flex min-h-11 items-center rounded-full bg-white px-4 text-[15px] font-semibold whitespace-nowrap shadow-sm transition-colors duration-200 hover:bg-sky-100">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {student.sampleData ? (
          <p className="mt-6 rounded-md bg-[#FFF4D6] px-4 py-3 text-[14.5px] text-[#5C3D00]">
            <span className="font-semibold">Preview with sample data.</span> The sessions, recordings and classmates below are stand-ins so you can see how the dashboard works. Real attendance is added by the Leapstar team.
          </p>
        ) : null}

        <div className="mt-8 grid grid-cols-[minmax(0,1fr)] items-start gap-8 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-10">
          <Badge student={student} count={mine.length} />

          <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-8">
            {/* Next session + stamp card */}
            <div className="grid grid-cols-[minmax(0,1fr)] gap-8 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
              <section id="next" aria-labelledby="next-title" className="scroll-mt-28 rounded-lg bg-white p-5 shadow-sm md:p-7">
                <h2 id="next-title" className="h3">
                  Your next session
                </h2>
                {next ? (
                  <div className="mt-5 grid gap-6 sm:grid-cols-[150px_minmax(0,1fr)]">
                    <Link href={`/events/${next.id}`} className="block max-sm:max-w-[180px]" aria-label={`Flyer for ${next.title}`}>
                      {next.flyerImage ? (
                        <Image src={next.flyerImage.src} alt="" width={next.flyerImage.width} height={next.flyerImage.height} sizes="180px" className="h-auto w-full rounded-xs shadow-md" />
                      ) : (
                        <SessionFlyer data={next.flyer} />
                      )}
                    </Link>
                    <div className="flex min-w-0 flex-col">
                      <p className="font-display text-[26px] leading-tight font-semibold text-balance">{next.title}</p>
                      <dl className="mt-4 grid gap-2 text-[15px]">
                        <div className="flex gap-2.5">
                          <dt className="sr-only">When</dt>
                          <Clock aria-hidden size={20} className="mt-0.5 shrink-0 text-star-blue" />
                          <dd>
                            <span className="font-semibold">{next.day}</span>, {next.time}
                          </dd>
                        </div>
                        <div className="flex gap-2.5">
                          <dt className="sr-only">Where</dt>
                          <MapPin aria-hidden size={20} className="mt-0.5 shrink-0 text-star-blue" />
                          <dd>
                            <span className="font-semibold">{next.venue}</span>
                            <span className="block text-ink-muted">{next.address}</span>
                          </dd>
                        </div>
                      </dl>
                      <div className="mt-auto pt-5">
                        <ButtonLink href={`/events/${next.id}`} size="sm">
                          See details and ask for a spot
                        </ButtonLink>
                      </div>
                    </div>
                  </div>
                ) : (
                  <p className="mt-4 text-ink-muted">
                    The next session has not been announced yet. <Link href="/events" className="font-semibold text-blue-700 underline underline-offset-4">Check the sessions page</Link>.
                  </p>
                )}
              </section>

              <section aria-labelledby="stamps-title" className="on-dark relative overflow-hidden rounded-lg bg-navy-900 p-5 text-white md:p-7">
                <h2 id="stamps-title" className="h3">
                  Sessions attended
                </h2>
                <p className="mt-4 font-display text-[88px] leading-[.85] font-bold">{mine.length}</p>
                <ul aria-label="One stamp for each session" className="mt-6 flex flex-wrap gap-2.5">
                  {Array.from({ length: Math.max(REWARD_AFTER, mine.length) }, (_, i) => (
                    <li key={i} title={mine[i]?.headline} className={`flex size-11 items-center justify-center rounded-full border-[1.5px] ${mine[i] ? "border-teal-400 text-teal-400" : "border-dashed border-white/30 text-transparent"}`}>
                      <StarStroke className="w-6" strokeWidth={40} />
                      <span className="sr-only">{mine[i] ? mine[i].headline : "Empty"}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-[14.5px] text-sky-100">
                  {flags.loyalty && mine.length < REWARD_AFTER
                    ? `${REWARD_AFTER - mine.length} more to fill the card.`
                    : "One stamp for every session you attend."}
                </p>
              </section>
            </div>

            {/* Past sessions */}
            <section id="sessions" aria-labelledby="sessions-title" className="scroll-mt-28">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2 id="sessions-title" className="h2">
                  My sessions
                </h2>
                <Link href="/events/archive" className="inline-flex min-h-11 items-center gap-2 font-semibold text-blue-700 underline decoration-1 underline-offset-4 hover:decoration-2">
                  All past sessions <ArrowRight aria-hidden size={18} />
                </Link>
              </div>
              {active ? (
                <>
                  <ul className="-mx-[var(--page-x)] mt-5 flex gap-3 overflow-x-auto px-[var(--page-x)] pb-3 lg:mx-0 lg:px-0">
                    {mine.map((s) => {
                      const on = s.id === active.id;
                      return (
                        <li key={s.id} className="w-[264px] shrink-0">
                          <button
                            type="button"
                            onClick={() => setPicked(s.id)}
                            aria-pressed={on}
                            className={`flex h-full w-full items-center gap-3 rounded-md border-[1.5px] bg-white p-2.5 text-left transition-[border-color,box-shadow] duration-200 ${on ? "border-blue-600 shadow-md" : "border-transparent shadow-sm hover:border-sky-200"}`}
                          >
                            <span className="w-14 shrink-0">
                              <SessionFlyer data={s.flyer} />
                            </span>
                            <span className="min-w-0">
                              <span className="block text-[12.5px] font-semibold text-star-blue">{s.series}</span>
                              <span className="line-clamp-2 block leading-snug font-semibold">{s.headline}</span>
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                  <div className="mt-4">
                    <div className="mb-4">
                      <p className="font-display text-[28px] leading-tight font-semibold">{active.headline}</p>
                      <p className="text-ink-muted">
                        {active.speakers.length ? `With ${active.speakers.map((s) => s.name).join(" & ")}` : active.series}
                      </p>
                    </div>
                    <SessionViewer key={active.id} session={active} requests={myRequests} classmates={student.sampleData ? sampleClassmates : []} />
                  </div>
                </>
              ) : (
                <p className="mt-5 rounded-lg bg-white px-6 py-10 text-center text-ink-muted shadow-sm">
                  After your first session, it shows up here with the recording, the key moments and the transcript.
                </p>
              )}
            </section>

            {/* Contact requests */}
            <section id="contacts" aria-labelledby="contacts-title" className="scroll-mt-28 rounded-lg bg-white p-5 shadow-sm md:p-7">
              <h2 id="contacts-title" className="h3">
                Speaker contacts
              </h2>
              <p className="mt-2 max-w-[62ch] text-[15px] text-ink-muted">
                You can ask for the contact details of any speaker whose session you attended. Open the session above and choose &ldquo;Speaker contact&rdquo;. The Leapstar team approves each request.
              </p>
              {myRequests.length ? (
                <ul className="mt-5 grid gap-2.5">
                  {myRequests.map((r) => (
                    <li key={r.id} className="flex flex-wrap items-center justify-between gap-3 rounded-md bg-sky-50 px-4 py-3">
                      <span className="font-semibold">{speakerName(r.speakerId)}</span>
                      <span className="flex items-center gap-3">
                        <StatusPill status={r.status} />
                        {r.status === "approved" ? (
                          <button type="button" onClick={() => { setPicked(r.eventId); document.getElementById("sessions")?.scrollIntoView({ behavior: "smooth" }); }} className="font-semibold text-blue-700 underline underline-offset-4">
                            View details
                          </button>
                        ) : null}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-5 rounded-md bg-sky-50 px-4 py-3 text-[15px] text-ink-muted">You have not asked for any contacts yet.</p>
              )}
            </section>

            {/* Students */}
            <section aria-labelledby="students-title" className="flex flex-wrap items-center justify-between gap-5 rounded-lg bg-white p-5 shadow-sm md:p-7">
              <div>
                <h2 id="students-title" className="h3 flex items-center gap-2.5">
                  <UsersThree aria-hidden size={26} className="text-star-blue" /> Students
                </h2>
                <p className="mt-2 max-w-[52ch] text-[15px] text-ink-muted">
                  Find other Leapstar students, see who shares your interests, and connect to work together.
                  {Object.keys(student.connections).length ? ` You have ${Object.values(student.connections).filter((c) => c === "connected").length} connections.` : ""}
                </p>
              </div>
              <ButtonLink href="/students" variant="secondary" size="sm">
                Find students
              </ButtonLink>
            </section>

            {/* Volunteering */}
            <section id="volunteer" aria-labelledby="volunteer-title" className="scroll-mt-28 rounded-lg bg-white p-5 shadow-sm md:p-7">
              <h2 id="volunteer-title" className="h3 flex items-center gap-2.5">
                <HandHeart aria-hidden size={26} className="text-star-blue" /> Volunteer at a session
              </h2>
              <p className="mt-2 max-w-[62ch] text-[15px] text-ink-muted">Pick anything you would like to help with. The team will get in touch before the next session.</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {volunteerRoles.map((v) => {
                  const on = student.volunteer.includes(v.id);
                  return (
                    <li key={v.id}>
                      <button
                        type="button"
                        aria-pressed={on}
                        onClick={() => toggleVolunteer(v.id)}
                        className={`flex h-full w-full items-start gap-3 rounded-md border-[1.5px] p-4 text-left transition-colors duration-200 ${on ? "border-green-700 bg-green-50" : "border-sky-200 hover:border-star-blue/60"}`}
                      >
                        <CheckCircle aria-hidden size={24} weight={on ? "fill" : "regular"} className={`mt-0.5 shrink-0 ${on ? "text-green-700" : "text-sky-200"}`} />
                        <span>
                          <span className="block font-semibold">{v.name}</span>
                          <span className="mt-0.5 block text-[14.5px] text-ink-muted">{v.line}</span>
                          <span className="mt-2 block text-[13.5px] font-semibold text-blue-700">{on ? "You offered to help. Tap to undo." : "I can help with this"}</span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusPill({ status }: { status: "pending" | "approved" | "denied" }) {
  const map = {
    pending: { cls: "bg-[#FFF4D6] text-[#5C3D00]", Icon: Clock, text: "Waiting for review" },
    approved: { cls: "bg-green-50 text-green-700", Icon: CheckCircle, text: "Approved" },
    denied: { cls: "bg-[#FDECEA] text-error", Icon: XCircle, text: "Not approved" },
  } as const;
  const { cls, Icon, text } = map[status];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1 text-[13px] font-semibold ${cls}`}>
      <Icon aria-hidden size={16} weight="fill" /> {text}
    </span>
  );
}

/**
 * The student's badge: banner, photo, name, grade and school, bio, contact and
 * interests. It scrolls with the page (no nested scrolling). "Edit my profile"
 * opens every field, including the banner, in a panel over the page.
 */
function Badge({ student, count }: { student: Student; count: number }) {
  const [editing, setEditing] = useState(false);
  const custom = !/^[a-z]+$/.test(student.banner);
  const light = student.banner === "sky";

  return (
    <aside id="profile" aria-label="My profile" className="scroll-mt-28">
      <div className="overflow-hidden rounded-lg bg-white shadow-md">
        <div className="relative h-32 overflow-hidden px-6 pt-5" style={bannerStyle(student.banner)}>
          <span aria-hidden className="mx-auto block h-2.5 w-16 rounded-full bg-sky-50" />
          {custom ? null : <StarStroke className={`pointer-events-none absolute -top-8 -right-10 w-40 ${light ? "text-navy-900/[.08]" : "text-white/[.1]"}`} strokeWidth={30} />}
          {custom ? null : <p className={`label mt-5 ${light ? "text-navy-900" : "text-white"}`}>Leapstar student</p>}
          <button type="button" onClick={() => setEditing(true)} className="absolute right-3 bottom-3 inline-flex min-h-9 items-center gap-1.5 rounded-full bg-white/90 px-3 text-[13px] font-semibold text-navy-900 shadow-sm">
            <Camera aria-hidden size={15} weight="fill" /> Change banner
          </button>
        </div>
        <div className="px-6 pb-6">
          <div className="relative -mt-12 w-fit">
            {student.photo ? (
              // eslint-disable-next-line @next/next/no-img-element -- a photo chosen on this device, held as a data URL
              <img src={student.photo} alt={`${student.name}'s photo`} className="size-24 rounded-full border-4 border-white object-cover" />
            ) : (
              <span aria-hidden className="flex size-24 items-center justify-center rounded-full border-4 border-white bg-sky-100 font-display text-[36px] font-semibold text-star-blue">
                {initialsOf(student.name)}
              </span>
            )}
          </div>
          <p className="mt-4 font-display text-[32px] leading-none font-semibold">{student.name}</p>
          <p className="mt-2 text-[15px] text-ink-muted">{[student.grade && (/^\d+$/.test(student.grade) ? `Grade ${student.grade}` : student.grade), student.school].filter(Boolean).join(" · ")}</p>
          <p className="mt-4 text-[15px]">{student.bio || <span className="text-ink-muted">Add a short bio: what you are into and what you want to learn.</span>}</p>

          <dl className="mt-5 grid gap-2 border-t border-sky-200 pt-5 text-[15px]">
            <div className="flex items-center gap-2.5">
              <dt className="sr-only">Email</dt>
              <EnvelopeSimple aria-hidden size={18} className="shrink-0 text-star-blue" />
              <dd className="break-all">{student.email}</dd>
            </div>
            <div className="flex items-center gap-2.5">
              <dt className="sr-only">Phone</dt>
              <Phone aria-hidden size={18} className="shrink-0 text-star-blue" />
              <dd>{student.phone}</dd>
            </div>
          </dl>

          <div className="mt-5 border-t border-sky-200 pt-5">
            <p className="text-[14px] font-semibold">Interested in</p>
            {student.interests.length ? (
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {student.interests.map((i) => (
                  <li key={i} className="rounded-full bg-sky-100 px-3 py-1.5 text-[14px] font-medium">
                    {i}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-1.5 text-[15px] text-ink-muted">Pick a few so we can tell you about the right sessions.</p>
            )}
          </div>

          <div className="mt-5 flex items-center justify-between gap-3 border-t border-sky-200 pt-5">
            <Button type="button" variant="quiet" size="sm" onClick={() => setEditing(true)} icon={<PencilSimple aria-hidden size={16} />}>
              Edit my profile
            </Button>
            <span className="text-[14px] text-ink-muted">
              <span className="font-display text-[22px] font-semibold text-navy-900">{count}</span> {count === 1 ? "session" : "sessions"}
            </span>
          </div>
        </div>
      </div>

      {editing ? (
        <div role="dialog" aria-modal="true" aria-label="Edit my profile" className="fixed inset-0 z-[90] overflow-y-auto bg-navy-900/60 p-4 md:p-10" onKeyDown={(e) => e.key === "Escape" && setEditing(false)}>
          <div className="mx-auto max-w-[720px] rounded-lg bg-white p-6 shadow-lift md:p-9">
            <h2 className="h2 mb-6">Edit my profile</h2>
            <ProfileForm student={student} submitLabel="Save" onDone={() => setEditing(false)} onCancel={() => setEditing(false)} />
          </div>
        </div>
      ) : null}
    </aside>
  );
}
