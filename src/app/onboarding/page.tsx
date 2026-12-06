import type { Metadata } from "next";
import { Onboarding } from "@/components/portal/Onboarding";

export const metadata: Metadata = { title: "Set up your profile", robots: { index: false } };

export default function Page() {
  return (
    <main className="page-x pt-28 pb-24 md:pt-36">
      <Onboarding />
    </main>
  );
}
