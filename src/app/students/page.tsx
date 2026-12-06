import type { Metadata } from "next";
import { StudentsDirectory } from "@/components/portal/StudentsDirectory";
import { getSchedule } from "@/lib/schedule";

export const metadata: Metadata = { title: "Students", robots: { index: false, follow: false } };

export default async function StudentsPage() {
  const { past } = await getSchedule();
  const titles = Object.fromEntries(past.map((e) => [e.id, e.flyerCopy.headline.replace(/\.$/, "")]));
  return (
    <main className="page-x pt-28 pb-24 md:pt-36">
      <StudentsDirectory sessionTitles={titles} />
    </main>
  );
}
