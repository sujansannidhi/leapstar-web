"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { ChoiceGroup, Confirmation, EMAIL_RE, TextArea, focusFirstError, mockSend, type Errors, type SubmitState } from "./FormBits";

const WANTS = [
  { value: "speak", label: "Speak at a session" },
  { value: "host", label: "Host a field trip" },
  { value: "both", label: "Both" },
] as const;

export function SpeakForm() {
  const [want, setWant] = useState("speak");
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<SubmitState>({ kind: "idle" });

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const name = String(d.get("name") ?? "").trim();
    const email = String(d.get("email") ?? "").trim();
    const org = String(d.get("org") ?? "").trim();
    const next: Errors = {
      name: name ? undefined : "Enter your name",
      email: EMAIL_RE.test(email) ? undefined : "Enter an email like name@company.com",
      org: org ? undefined : "Enter your organization",
    };
    setErrors(next);
    if (Object.values(next).some(Boolean)) return focusFirstError(form);
    setState({ kind: "sending" });
    // BACKEND-LATER: send { name, email, org, title, want, topic, months } to the team inbox.
    await mockSend();
    setState({ kind: "done", name: name.split(" ")[0] });
  }

  if (state.kind === "done") {
    return (
      <Confirmation title={`Thank you, ${state.name}.`}>
        The Leapstar team will reply by email to talk about dates and what students would want to ask you.
      </Confirmation>
    );
  }

  return (
    <form noValidate onSubmit={submit} className="grid gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="speak-name" name="name" label="Your name" autoComplete="name" error={errors.name} required />
        <Field id="speak-email" name="email" type="email" label="Work email" autoComplete="email" inputMode="email" error={errors.email} required />
        <Field id="speak-org" name="org" label="Organization" autoComplete="organization" error={errors.org} required />
        <Field id="speak-title" name="title" label="Your title" autoComplete="organization-title" />
      </div>
      <ChoiceGroup legend="I'd like to" name="speak-want" options={WANTS} value={want} onChange={setWant} />
      <TextArea id="speak-topic" name="topic" label="Topic idea" hint="One or two lines is plenty. What would you want students to walk away knowing?" rows={4} />
      <Field id="speak-months" name="months" label="Months that work for you" hint="For example: February or March" />
      <div>
        <Button type="submit" disabled={state.kind === "sending"}>
          {state.kind === "sending" ? "Sending…" : "Send to the Leapstar team"}
        </Button>
      </div>
    </form>
  );
}
