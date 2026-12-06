import type { Metadata } from "next";
import { AdminPanel } from "@/components/portal/AdminPanel";
import { speakers } from "@/data/speakers";
import { getSchedule } from "@/lib/schedule";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

export default async function AdminPage() {
  const { upcoming, past } = await getSchedule();
  const titles = Object.fromEntries([...upcoming, ...past].map((e) => [e.id, e.flyerCopy.headline.replace(/\.$/, "")]));
  const names = Object.fromEntries(speakers.map((s) => [s.id, s.name]));
  return (
    <main className="page-x pt-28 pb-24 md:pt-36">
      <AdminPanel eventTitles={titles} speakerNames={names} />
    </main>
  );
}
