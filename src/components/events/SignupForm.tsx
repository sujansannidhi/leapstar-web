"use client";

import { CalendarPlus, CheckCircle } from "@phosphor-icons/react";
import { useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { addSignup } from "@/lib/portal";
import { SelectField } from "./SelectField";

const GRADES = [
  ...Array.from({ length: 10 }, (_, i) => ({ value: String(i + 3), label: `Grade ${i + 3}` })),
  { value: "college", label: "College" },
] as const;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Errors = Partial<Record<"studentName" | "email" | "phone" | "grade", string>>;
type State = { kind: "editing"; errors: Errors } | { kind: "sending" } | { kind: "done"; email: string };

interface SignupFormProps {
  eventId: string;
  eventTitle: string;
  dateLabel: string;
  mode: "signup" | "invitation";
}

/** Session sign-up (or invitation request): name, email, student phone, grade and the social media choice. UI only: submit is mocked until the backend exists. */
export function SignupForm({ eventId, eventTitle, dateLabel, mode }: SignupFormProps) {
  const [state, setState] = useState<State>({ kind: "editing", errors: {} });
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const v = (k: string) => String(fd.get(k) ?? "").trim();
    const errors: Errors = {};
    if (!v("studentName")) errors.studentName = "Enter the student's name";
    if (!EMAIL.test(v("email"))) errors.email = "Enter an email like name@example.com";
    if (v("phone").replace(/\D/g, "").length < 10) errors.phone = "Enter a 10-digit phone number";
    if (!v("grade")) errors.grade = "Choose the student's grade";
    if (Object.keys(errors).length) {
      setState({ kind: "editing", errors });
      const first = Object.keys(errors)[0];
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus());
      return;
    }
    setState({ kind: "sending" });
    // BACKEND-LATER: POST { eventId, name, email, phone, grade, socialMediaConsent, socialMediaConsentAt } and send the confirmation email + .ics.
    await new Promise((r) => setTimeout(r, 800));
    addSignup({ eventId, name: v("studentName"), email: v("email"), phone: v("phone"), socialMediaConsent: fd.get("socialMediaConsent") === "on" });
    setState({ kind: "done", email: v("email") });
    requestAnimationFrame(() => doneRef.current?.focus());
  }

  if (state.kind === "done") {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="grid gap-6 rounded-lg bg-green-50 p-7 outline-none md:p-9">
        <CheckCircle aria-hidden size={40} weight="fill" className="text-green-700" />
        <div className="grid gap-3">
          <p className="h2">{mode === "signup" ? "You're signed up." : "Request received."}</p>
          <p className="max-w-[52ch]">
            {mode === "signup"
              ? `We've saved a spot for ${eventTitle} on ${dateLabel}. A confirmation is on its way to ${state.email} with the address and the time.`
              : `We've added your request for ${eventTitle} on ${dateLabel}. This session is by invitation, so the team will email ${state.email} if a spot opens.`}
          </p>
        </div>
        <a
          href={`/events/${eventId}/calendar.ics`}
          className="inline-flex min-h-11 w-fit items-center gap-2 font-semibold text-blue-700 underline decoration-1 underline-offset-4 hover:decoration-2"
        >
          <CalendarPlus aria-hidden size={20} />
          Add to calendar
        </a>
      </div>
    );
  }

  const errors = state.kind === "editing" ? state.errors : {};
  const errorCount = Object.keys(errors).length;

  return (
    <form ref={formRef} noValidate onSubmit={submit} className="grid gap-5">
      {errorCount ? (
        <p role="alert" className="rounded-sm bg-[#FDECEA] px-4 py-3 text-[14.5px] font-medium text-error">
          {errorCount === 1 ? "One field needs a fix." : `${errorCount} fields need a fix.`}
        </p>
      ) : null}
      <Field id="su-student-name" name="studentName" label="Student's name" autoComplete="name" error={errors.studentName} required />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="su-email" name="email" type="email" inputMode="email" label="Email" autoComplete="email" error={errors.email} required />
        <Field id="su-phone" name="phone" type="tel" inputMode="tel" label="Student's phone number" autoComplete="tel" error={errors.phone} required />
      </div>
      <SelectField id="su-grade" name="grade" label="Grade" placeholder="Choose a grade" defaultValue="" options={GRADES} error={errors.grade} required />
      <label className="flex items-start gap-3 rounded-md bg-sky-50 p-4 text-[15px]">
        <input type="checkbox" name="socialMediaConsent" className="mt-1 size-5 shrink-0 accent-blue-600" />
        <span>
          I agree to Leapstar featuring me on social media and the website.
          <span className="mt-1 block text-[13.5px] text-ink-muted">Optional. Leave it unticked and the student will not appear in any photo or post. For a student under 18, a parent or guardian should make this choice.</span>
        </span>
      </label>
      <Button type="submit" full disabled={state.kind === "sending"}>
        {state.kind === "sending" ? "Sending…" : mode === "signup" ? "Sign up for this session" : "Request an invitation"}
      </Button>
      <p className="text-[13.5px] text-ink-muted">
        We use these details to manage this session and to reach you about it. See the <a className="underline underline-offset-4" href="/privacy">privacy policy</a> and the <a className="underline underline-offset-4" href="/childrens-privacy">children&rsquo;s privacy policy</a>.
      </p>
    </form>
  );
}
