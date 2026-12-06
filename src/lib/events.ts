import type { ComputedStatus, GradeBand, LeapstarEvent } from "@/data/types";

const TZ = "America/Chicago";

/** Parse "2026-12-12T10:00" as Central time. Good enough for CST/CDT. */
export function centralDate(local: string): Date {
  const probe = new Date(`${local}:00Z`);
  const offsetMin =
    (new Date(probe.toLocaleString("en-US", { timeZone: "UTC" })).getTime() -
      new Date(probe.toLocaleString("en-US", { timeZone: TZ })).getTime()) /
    60000;
  return new Date(probe.getTime() + offsetMin * 60000);
}

export function computeStatus(e: LeapstarEvent, now: Date): ComputedStatus {
  if (centralDate(e.end) < now) return "past";
  if (e.access === "full") return "closed";
  if (e.access === "invitation") return "invitation";
  return "enrolling";
}

export function splitEvents(all: LeapstarEvent[], now: Date) {
  const sorted = [...all].sort((a, b) => a.start.localeCompare(b.start));
  return {
    upcoming: sorted.filter((e) => computeStatus(e, now) !== "past"),
    past: sorted.filter((e) => computeStatus(e, now) === "past").reverse(),
  };
}

const fmt = (opts: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-US", { timeZone: TZ, ...opts });

export function formatEventDate(e: LeapstarEvent) {
  const s = centralDate(e.start);
  const en = centralDate(e.end);
  return {
    weekday: fmt({ weekday: "long" }).format(s),
    weekdayShort: fmt({ weekday: "short" }).format(s),
    month: fmt({ month: "short" }).format(s),
    day: fmt({ day: "numeric" }).format(s),
    long: fmt({ weekday: "long", month: "long", day: "numeric" }).format(s),
    time: `${fmt({ hour: "numeric", minute: "2-digit" }).format(s)}–${fmt({ hour: "numeric", minute: "2-digit" }).format(en)}`,
  };
}

const GRADE_LABEL: Record<GradeBand, string> = {
  "3-5": "Grades 3–5",
  "6-8": "Grades 6–8",
  "9-12": "Grades 9–12",
  college: "College",
};

export function formatGrades(grades: GradeBand[]): string {
  const order: GradeBand[] = ["3-5", "6-8", "9-12", "college"];
  const g = order.filter((x) => grades.includes(x));
  if (g.length === 0) return "";
  const nums = g.filter((x) => x !== "college");
  const range = nums.length
    ? `Grades ${nums[0].split("-")[0]}–${nums[nums.length - 1].split("-")[1]}`
    : "";
  if (g.includes("college")) return range ? `${range} + college` : GRADE_LABEL.college;
  return range;
}

export const STATUS_LABEL: Record<ComputedStatus, string> = {
  enrolling: "Enrolling now",
  invitation: "Invitation only",
  closed: "Closed",
  past: "Past",
};

/** "2026-12-12T10:00" -> "2026-12-12T10:00:00-06:00" (Central offset for that date). */
export function isoWithOffset(local: string): string {
  const utc = centralDate(local);
  const asLocal = new Date(`${local}:00Z`);
  const offMin = Math.round((asLocal.getTime() - utc.getTime()) / 60000);
  const sign = offMin < 0 ? "-" : "+";
  const abs = Math.abs(offMin);
  const hh = String(Math.floor(abs / 60)).padStart(2, "0");
  const mm = String(abs % 60).padStart(2, "0");
  return `${local}:00${sign}${hh}:${mm}`;
}

export function yearOf(e: { start: string }): string {
  return e.start.slice(0, 4);
}

export function mapsUrl(venue: { name: string; address: string }): string | undefined {
  if (venue.address.includes("[")) return undefined;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${venue.name}, ${venue.address}`)}`;
}
