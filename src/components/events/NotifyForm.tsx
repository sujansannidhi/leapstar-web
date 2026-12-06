"use client";

import { CheckCircle } from "@phosphor-icons/react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { Segmented } from "@/components/ui/Segmented";

type Role = "parent" | "student";
const ROLES = [
  { value: "parent", label: "Parent" },
  { value: "student", label: "Student" },
] as const;

type State = { kind: "idle" } | { kind: "error"; message: string } | { kind: "sending" } | { kind: "done"; email: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Get notified: email + Parent/Student. UI only; submit is mocked until the backend exists. */
export function NotifyForm({ tone = "light", idPrefix = "notify" }: { tone?: "light" | "dark"; idPrefix?: string }) {
  const [role, setRole] = useState<Role>("parent");
  const [state, setState] = useState<State>({ kind: "idle" });

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email") ?? "").trim();
    if (!EMAIL.test(email)) {
      setState({ kind: "error", message: "Enter an email like name@example.com" });
      return;
    }
    setState({ kind: "sending" });
    // BACKEND-LATER: POST { email, role } to the notify list.
    await new Promise((r) => setTimeout(r, 700));
    setState({ kind: "done", email });
  }

  if (state.kind === "done") {
    return (
      <div role="status" className={`flex gap-3 rounded-lg p-5 ${tone === "dark" ? "bg-white/10 text-white" : "bg-green-50 text-navy-900"}`}>
        <CheckCircle aria-hidden size={26} weight="fill" className={tone === "dark" ? "text-green-500" : "text-green-700"} />
        <p>
          <span className="font-semibold">You&rsquo;re on the list.</span> We&rsquo;ll email {state.email} as soon as the next session
          is announced.
        </p>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={submit} className="grid content-start gap-5">
      <Segmented legend="I am a" name={`${idPrefix}-role`} options={ROLES} value={role} onChange={setRole} tone={tone} />
      <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
        <Field
          id={`${idPrefix}-email`}
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          label={role === "parent" ? "Parent email" : "Your email"}
          error={state.kind === "error" ? state.message : undefined}
          tone={tone}
          required
        />
        <Button type="submit" variant={tone === "dark" ? "on-dark" : "primary"} disabled={state.kind === "sending"} className="sm:mb-0">
          {state.kind === "sending" ? "Adding you…" : "Get notified"}
        </Button>
      </div>
    </form>
  );
}
