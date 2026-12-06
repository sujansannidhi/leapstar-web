"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { auth, type AuthResult } from "@/lib/auth";
import { usePortal } from "@/lib/portal";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
type Errors = Record<string, string>;

function GoogleMark() {
  return (
    <svg aria-hidden viewBox="0 0 18 18" className="size-[18px]">
      <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62z" />
      <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.8.54-1.84.86-3.04.86-2.34 0-4.33-1.58-5.04-3.7H.96v2.33A9 9 0 0 0 9 18z" />
      <path fill="#FBBC05" d="M3.96 10.72a5.4 5.4 0 0 1 0-3.44V4.95H.96a9 9 0 0 0 0 8.1l3-2.33z" />
      <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58A9 9 0 0 0 .96 4.95l3 2.33C4.67 5.16 6.66 3.58 9 3.58z" />
    </svg>
  );
}

/**
 * Sign in and create account. Two routes on each: Continue with Google, or email
 * and password. A new account goes to profile set-up next; a returning one goes
 * to the dashboard. All calls go through src/lib/auth.ts.
 */
export function AuthForm({ mode }: { mode: "sign-in" | "sign-up" }) {
  const router = useRouter();
  const portal = usePortal();
  const [errors, setErrors] = useState<Errors>({});
  const [google, setGoogle] = useState(false);
  const up = mode === "sign-up";

  useEffect(() => {
    if (portal?.student) router.replace(portal.student.onboarded ? "/dashboard" : "/onboarding");
  }, [portal?.student, router]);

  function done(r: AuthResult) {
    if (r.ok) router.push(r.next);
    else setErrors({ form: r.error });
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const v = (k: string) => String(fd.get(k) ?? "").trim();
    const err: Errors = {};
    if (up && !v("name")) err.name = "Enter the student's name";
    if (!EMAIL.test(v("email"))) err.email = "Enter an email like name@example.com";
    if (v("password").length < 8) err.password = "Use at least 8 characters";
    if (up && fd.get("terms") !== "on") err.terms = "Tick the box to agree before creating an account";
    setErrors(err);
    if (Object.keys(err).length) {
      requestAnimationFrame(() => form.querySelector<HTMLElement>(`[name="${Object.keys(err)[0]}"]`)?.focus());
      return;
    }
    done(up ? await auth.passwordSignUp(v("name"), v("email"), v("password")) : await auth.passwordSignIn(v("email"), v("password")));
  }

  async function googleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("gname") ?? "").trim();
    const email = String(fd.get("gemail") ?? "").trim();
    if (!name || !EMAIL.test(email)) return setErrors({ google: "Enter the name and email of the Google account" });
    done(await auth.google({ name, email }));
  }

  return (
    <div className="grid gap-6">
      {google ? (
        <form onSubmit={googleSubmit} className="grid gap-4 rounded-md border-[1.5px] border-sky-200 p-5">
          <p className="flex items-center gap-2.5 font-semibold">
            <GoogleMark /> Continue with Google
          </p>
          <p className="rounded-sm bg-[#FFF4D6] px-3 py-2 text-[13.5px] text-[#5C3D00]">
            <span className="font-semibold">Preview step.</span> On the live site this is Google&rsquo;s own account screen, and Google sends back the name, email and photo. Type them here to continue.
          </p>
          <Field id="g-name" name="gname" label="Name on the Google account" autoComplete="name" required />
          <Field id="g-email" name="gemail" type="email" inputMode="email" label="Google email" autoComplete="email" error={errors.google} required />
          <div className="flex gap-3">
            <Button type="submit" size="sm">
              Continue
            </Button>
            <Button type="button" size="sm" variant="quiet" onClick={() => setGoogle(false)}>
              Back
            </Button>
          </div>
        </form>
      ) : (
        <button
          type="button"
          onClick={() => setGoogle(true)}
          className="flex min-h-[52px] w-full items-center justify-center gap-3 rounded-md border-[1.5px] border-sky-200 bg-white font-semibold transition-colors duration-200 hover:border-star-blue/60 hover:bg-sky-50"
        >
          <GoogleMark /> Continue with Google
        </button>
      )}

      <p className="flex items-center gap-4 text-[13.5px] text-ink-muted before:h-px before:flex-1 before:bg-sky-200 after:h-px after:flex-1 after:bg-sky-200">or use email</p>

      <form noValidate onSubmit={submit} className="grid gap-5">
        {errors.form ? (
          <p role="alert" className="rounded-sm bg-[#FDECEA] px-4 py-3 text-[14.5px] font-medium text-error">
            {errors.form}
          </p>
        ) : null}
        {up ? <Field id="a-name" name="name" label="Student's full name" autoComplete="name" error={errors.name} required /> : null}
        <Field id="a-email" name="email" type="email" inputMode="email" label="Email" autoComplete="email" error={errors.email} required />
        <Field id="a-password" name="password" type="password" label="Password" autoComplete={up ? "new-password" : "current-password"} hint={up ? "At least 8 characters." : undefined} error={errors.password} required />
        {up ? (
          <div>
            <label className="flex items-start gap-3 text-[15px]">
              <input type="checkbox" name="terms" aria-invalid={errors.terms ? true : undefined} aria-describedby={errors.terms ? "a-terms-err" : undefined} className="mt-1 size-5 shrink-0 accent-blue-600" />
              <span>
                I have read and agree to the <Link href="/terms" target="_blank" className="font-semibold text-blue-700 underline underline-offset-4">Terms</Link> and the{" "}
                <Link href="/privacy" target="_blank" className="font-semibold text-blue-700 underline underline-offset-4">Privacy Policy</Link>. If I am under 18, my parent or guardian is agreeing for me.
              </span>
            </label>
            {errors.terms ? (
              <p id="a-terms-err" className="mt-2 pl-8 text-[13.5px] font-medium text-error">
                {errors.terms}
              </p>
            ) : null}
          </div>
        ) : null}
        <Button type="submit" full>
          {up ? "Create my account" : "Sign in"}
        </Button>
      </form>

      <p className="text-[15px] text-ink-muted">
        {up ? "Already have an account? " : "New to Leapstar? "}
        <Link href={up ? "/sign-in" : "/sign-up"} className="font-semibold text-blue-700 underline underline-offset-4">
          {up ? "Sign in" : "Create an account"}
        </Link>
      </p>
      <p className="rounded-sm bg-[#FFF4D6] px-4 py-3 text-[13.5px] text-[#5C3D00]">
        <span className="font-semibold">Preview.</span> Accounts are saved in this browser only until Leapstar&rsquo;s sign-in service is connected. Do not reuse a real password here.
      </p>
    </div>
  );
}
