"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { ChoiceGroup, Confirmation, EMAIL_RE, TextArea, focusFirstError, mockSend, type Errors, type SubmitState } from "./FormBits";

const ROLES = [
  { value: "volunteer", label: "Volunteer" },
  { value: "intern", label: "Intern" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

const GRADES = [
  { value: "9", label: "9th" },
  { value: "10", label: "10th" },
  { value: "11", label: "11th" },
  { value: "12", label: "12th" },
  { value: "college", label: "College" },
] as const;

export function JoinForm() {
  const [role, setRole] = useState("volunteer");
  const [grade, setGrade] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<SubmitState>({ kind: "idle" });

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const first = String(d.get("first") ?? "").trim();
    const email = String(d.get("email") ?? "").trim();
    const next: Errors = {
      first: first ? undefined : "Enter your first name",
      email: EMAIL_RE.test(email) ? undefined : "Enter an email like name@example.com",
      grade: grade ? undefined : "Choose your grade",
    };
    setErrors(next);
    if (Object.values(next).some(Boolean)) return focusFirstError(form);
    setState({ kind: "sending" });
    // BACKEND-LATER: send { first, email, parentEmail, school, grade, role, why }.
    await mockSend();
    setState({ kind: "done", name: first });
  }

  if (state.kind === "done") {
    return (
      <Confirmation title={`Thanks, ${state.name}.`}>
        The Leapstar team will reply by email.
      </Confirmation>
    );
  }

  return (
    <form noValidate onSubmit={submit} className="grid gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="join-first" name="first" label="First name" autoComplete="given-name" error={errors.first} required />
        <Field id="join-email" name="email" type="email" label="Email" autoComplete="email" inputMode="email" error={errors.email} required />
        <Field id="join-parent" name="parentEmail" type="email" label="Parent or guardian email" hint="Required if you're under 18." inputMode="email" />
        <Field id="join-school" name="school" label="School" autoComplete="organization" />
      </div>
      <ChoiceGroup legend="Grade" name="join-grade" options={GRADES} value={grade} onChange={setGrade} error={errors.grade} />
      <ChoiceGroup legend="I'm interested in" name="join-role" options={ROLES} value={role} onChange={setRole} />
      <TextArea id="join-why" name="why" label="What would you like to help with?" rows={4} />
      <div>
        <Button type="submit" disabled={state.kind === "sending"}>
          {state.kind === "sending" ? "Sending…" : "Send my interest"}
        </Button>
      </div>
    </form>
  );
}
