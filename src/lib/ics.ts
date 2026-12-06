import type { LeapstarEvent } from "@/data/types";
import { speakerById } from "@/data/speakers";
import { site } from "@/data/site";

const CRLF = "\r\n";

/** RFC 5545 text escaping. */
function esc(s: string): string {
  return s.replace(/\\/g, "\\\\").replace(/;/g, "\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
}

/** Fold lines longer than 75 octets (approximated by chars). */
function fold(line: string): string {
  if (line.length <= 75) return line;
  const parts: string[] = [];
  let rest = line;
  parts.push(rest.slice(0, 75));
  rest = rest.slice(75);
  while (rest.length) {
    parts.push(` ${rest.slice(0, 74)}`);
    rest = rest.slice(74);
  }
  return parts.join(CRLF);
}

const local = (iso: string) => iso.replace(/[-:]/g, "") + "00"; // 2026-12-12T10:00 -> 20261212T100000

const VTIMEZONE = [
  "BEGIN:VTIMEZONE",
  "TZID:America/Chicago",
  "BEGIN:DAYLIGHT",
  "TZOFFSETFROM:-0600",
  "TZOFFSETTO:-0500",
  "TZNAME:CDT",
  "DTSTART:19700308T020000",
  "RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=2SU",
  "END:DAYLIGHT",
  "BEGIN:STANDARD",
  "TZOFFSETFROM:-0500",
  "TZOFFSETTO:-0600",
  "TZNAME:CST",
  "DTSTART:19701101T020000",
  "RRULE:FREQ=YEARLY;BYMONTH=11;BYDAY=1SU",
  "END:STANDARD",
  "END:VTIMEZONE",
];

function vevent(e: LeapstarEvent): string[] {
  const speakers = e.speakerIds.flatMap((id) => speakerById.get(id) ?? []);
  const who = speakers.map((s) => `${s.name}${s.org ? `, ${s.org}` : ""}`).join("; ");
  const desc = [e.description, who && `Speakers: ${who}`, `${site.url}/events/${e.id}`].filter(Boolean).join("\n\n");
  return [
    "BEGIN:VEVENT",
    `UID:${e.id}@theleapstar.com`,
    // DTSTAMP must be UTC; the event's own start keeps the feed deterministic for static builds.
    `DTSTAMP:${local(e.start)}Z`,
    `DTSTART;TZID=America/Chicago:${local(e.start)}`,
    `DTEND;TZID=America/Chicago:${local(e.end)}`,
    `SUMMARY:${esc(`Leapstar: ${e.title}`)}`,
    `LOCATION:${esc(`${e.venue.name}, ${e.venue.address}`)}`,
    `DESCRIPTION:${esc(desc)}`,
    `URL:${site.url}/events/${e.id}`,
    "STATUS:CONFIRMED",
    "END:VEVENT",
  ];
}

export function buildCalendar(list: LeapstarEvent[], name = "Leapstar events"): string {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Leapstar//Events//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:${esc(name)}`,
    "X-WR-TIMEZONE:America/Chicago",
    ...VTIMEZONE,
    ...list.flatMap(vevent),
    "END:VCALENDAR",
  ];
  return lines.map(fold).join(CRLF) + CRLF;
}

export function icsResponse(body: string, filename: string): Response {
  return new Response(body, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `inline; filename="${filename}"`,
      "Cache-Control": "public, max-age=3600",
    },
  });
}
