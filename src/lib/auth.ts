"use client";

import { sampleAttendedIds } from "@/data/portal";
import { hasAccount, signIn, signOut, signUp } from "./portal";

/**
 * The one place the screens talk to "sign-in". Today every method is a stand-in
 * that keeps accounts in this browser. To connect the real service, replace the
 * body of each method and leave the names and return shapes alone: no page needs
 * to change.
 *
 * BACKEND-LATER (see docs/BACKEND-HANDOFF.md, section "Sign-in"):
 *   google()            -> start the Google OAuth redirect; the provider returns name, email, photo
 *   passwordSignIn()    -> verify the password on the server; set the session cookie
 *   passwordSignUp()    -> create the user, send the verification email
 *   signOut()           -> clear the session cookie
 */
export type AuthResult = { ok: true; next: "/onboarding" | "/dashboard" } | { ok: false; error: string };

export const auth = {
  /** `profile` is what Google hands back after the redirect. In this preview the person types it. */
  async google(profile: { name: string; email: string; photo?: string | null }): Promise<AuthResult> {
    if (hasAccount(profile.email)) {
      signIn(profile.email);
      return { ok: true, next: "/dashboard" };
    }
    signUp({ ...profile, provider: "google", sampleAttended: sampleAttendedIds });
    return { ok: true, next: "/onboarding" };
  },

  async passwordSignIn(email: string, _password: string): Promise<AuthResult> {
    // The password is not stored or checked in this preview.
    void _password;
    return signIn(email) ? { ok: true, next: "/dashboard" } : { ok: false, error: "We could not find an account with that email. Create one below." };
  },

  async passwordSignUp(name: string, email: string, _password: string): Promise<AuthResult> {
    void _password;
    if (hasAccount(email)) return { ok: false, error: "An account with that email already exists. Sign in instead." };
    signUp({ name, email, provider: "password", sampleAttended: sampleAttendedIds });
    return { ok: true, next: "/onboarding" };
  },

  async signOut() {
    signOut();
  },
};
