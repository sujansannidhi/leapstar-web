import Image from "next/image";
import { initials } from "@/data/speakers";
import type { Speaker } from "@/data/types";

interface Props {
  speaker: Pick<Speaker, "name" | "headshot" | "permissionGranted">;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** "circle" for avatars, "square" for flyers. */
  shape?: "circle" | "square";
  tone?: "light" | "dark";
}

/**
 * A speaker's photo, shown only when a file exists AND the speaker has agreed to it.
 * Otherwise their initials on a tinted tile, so no card is ever left empty.
 */
export function SpeakerPhoto({ speaker, className = "", sizes = "200px", priority, shape = "circle", tone = "light" }: Props) {
  const round = shape === "circle" ? "rounded-full" : "rounded-[inherit]";
  if (speaker.permissionGranted && "src" in speaker.headshot) {
    return (
      <span className={`relative block overflow-hidden ${round} ${className}`}>
        <Image src={speaker.headshot.src} alt={speaker.headshot.alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </span>
    );
  }
  return (
    <span
      role="img"
      aria-label={speaker.name}
      className={`@container flex items-center justify-center ${round} ${tone === "dark" ? "bg-white/10 text-white" : "bg-sky-100 text-star-blue"} ${className}`}
    >
      <span aria-hidden className="font-display text-[38cqi] leading-none font-semibold">
        {initials(speaker.name)}
      </span>
    </span>
  );
}
