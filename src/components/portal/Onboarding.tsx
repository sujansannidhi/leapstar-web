"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { usePortal } from "@/lib/portal";
import { ProfileForm } from "./ProfileForm";

/** Step two of creating an account: fill in the profile. Then on to the dashboard. */
export function Onboarding() {
  const router = useRouter();
  const portal = usePortal();
  useEffect(() => {
    if (portal && !portal.student) router.replace("/sign-in");
  }, [portal, router]);
  if (!portal?.student) return <div aria-busy="true" className="min-h-[60svh]" />;
  return (
    <div className="mx-auto max-w-[760px] rounded-lg bg-white p-6 shadow-md md:p-10">
      <p className="font-semibold text-star-blue">Step 2 of 2</p>
      <h1 className="h1 mt-1">Set up your profile</h1>
      <p className="body-l mt-3 mb-8 text-ink-muted">This is what shows on your Leapstar badge. You can change any of it later.</p>
      <ProfileForm student={portal.student} submitLabel="Save and open my dashboard" onDone={() => router.push("/dashboard")} />
    </div>
  );
}
