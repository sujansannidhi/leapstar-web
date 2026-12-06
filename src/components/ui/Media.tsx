import Image from "next/image";
import type { Media as MediaT } from "@/data/types";

interface Props {
  media: MediaT;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Rounded headshot styling for placeholders. */
  round?: boolean;
  tone?: "light" | "dark";
  /** Hide the placeholder text visually (still announced). For small overlapping avatars. */
  compact?: boolean;
}

/** Renders a real photo, or a clearly marked placeholder box listed in CONTENT-NEEDED.md. */
export function Media({ media, className = "", sizes = "100vw", priority, round, tone = "light", compact }: Props) {
  if ("src" in media) {
    return (
      <div className={`relative overflow-hidden ${round ? "rounded-full" : ""} ${className}`}>
        <Image src={media.src} alt={media.alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
    );
  }
  const toneCls =
    tone === "dark"
      ? "border-white/25 bg-white/5 text-white/70"
      : "border-sky-200 bg-sky-100 text-ink-muted";
  return (
    <div
      role="img"
      aria-label={media.placeholder}
      className={`flex items-center justify-center border-[1.5px] border-dashed p-3 text-center text-[12px] leading-snug ${toneCls} ${round ? "rounded-full" : ""} ${className}`}
    >
      {compact ? null : <span className="max-w-[22ch]">{media.placeholder}</span>}
    </div>
  );
}
