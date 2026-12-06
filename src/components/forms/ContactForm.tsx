"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { ChoiceGroup, Confirmation, EMAIL_RE, TextArea, focusFirstError, mockSend, type Errors, type SubmitState } from "./FormBits";

const WHO = [
  { value: "parent", label: "Parent" },
  { value: "student", label: "Student" },
  { value: "speaker", label: "Speaker" },
  { value: "partner", label: "Partner" },
] as const;

export function ContactForm() {
  const [who, setWho] = useState("parent");
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<SubmitState>({ kind: "idle" });

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const name = String(d.get("name") ?? "").trim();
    const email = String(d.get("email") ?? "").trim();
    const message = String(d.get("message") ?? "").trim();
    const next: Errors = {
      name: name ? undefined : "Enter your name",
      email: EMAIL_RE.test(email) ? undefined : "Enter an email like name@example.com",
      message: message.length >= 5 ? undefined : "Write a short message",
    };
    setErrors(next);
    if (Object.values(next).some(Boolean)) return focusFirstError(form);
    setState({ kind: "sending" });
    // BACKEND-LATER: send { name, email, who, message } to info@theleapstar.com.
    await mockSend();
    setState({ kind: "done", name: name.split(" ")[0] });
  }

  if (state.kind === "done") {
    return (
      <Confirmation title={`Message sent, ${state.name}.`}>
        It goes to info@theleapstar.com. We&rsquo;ll reply to the email you gave us.
      </Confirmation>
    );
  }

  return (
    <form noValidate onSubmit={submit} className="grid gap-6">
      <ChoiceGroup legend="I am a" name="contact-who" options={WHO} value={who} onChange={setWho} />
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="contact-name" name="name" label="Your name" autoComplete="name" error={errors.name} required />
        <Field id="contact-email" name="email" type="email" label="Email" autoComplete="email" inputMode="email" error={errors.email} required />
      </div>
      <TextArea id="contact-message" name="message" label="Message" error={errors.message} required />
      <div>
        <Button type="submit" disabled={state.kind === "sending"}>
          {state.kind === "sending" ? "Sending…" : "Send message"}
        </Button>
      </div>
    </form>
  );
}
