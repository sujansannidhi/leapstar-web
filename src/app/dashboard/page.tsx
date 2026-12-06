import type { Metadata } from "next";
import { Dashboard } from "@/components/portal/Dashboard";
import { getPortalData } from "@/lib/portalData";

export const metadata: Metadata = {
  title: "My dashboard",
  robots: { index: false, follow: false },
};

export default async function DashboardPage() {
  const { sessions, next } = await getPortalData();
  return (
    <main>
      <Dashboard sessions={sessions} next={next} />
    </main>
  );
}
