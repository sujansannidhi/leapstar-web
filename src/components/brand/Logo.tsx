import Image from "next/image";

interface LogoProps {
  variant?: "horizontal" | "stacked";
  tone?: "color" | "white";
  className?: string;
  /** Height of the star in px (horizontal) or overall width (stacked). */
  size?: number;
  /** The "Building Great Mindsets" caption under the wordmark. On by default: the tagline goes wherever the logo goes. */
  tagline?: boolean;
}

export const TAGLINE = "Building Great Mindsets";

/**
 * Official Leapstar logo, cut from the deck cover (public/brand). Never redrawn.
 *
 * Horizontal lockup: the star, with the wordmark and the tagline caption stacked
 * beside it. The wordmark's top and the caption's baseline sit inside the star's
 * own height, and the caption is spread to exactly the width of the wordmark.
 * TODO(content): swap in the updated logo file Kieran mentioned when it arrives.
 */
export function Logo({ variant = "horizontal", tone = "color", className = "", size = 40, tagline = true }: LogoProps) {
  const sfx = tone === "white" ? "-white" : "";
  if (variant === "stacked") {
    return (
      <Image
        src={`/brand/logo-full${sfx}.png`}
        alt="Leapstar. Building Great Mindsets."
        width={size}
        height={Math.round((size * 1821) / 2583)}
        className={`h-auto max-w-full ${className}`}
        priority
      />
    );
  }
  const wordH = Math.round(size * (tagline ? 0.56 : 0.62));
  const wordW = Math.round((wordH * 2583) / 548);
  return (
    <span className={`inline-flex items-stretch gap-[.22em] ${className}`} style={{ fontSize: size, height: size }} role="img" aria-label={`Leapstar. ${TAGLINE}.`}>
      <Image src={`/brand/logo-star${sfx}.png`} alt="" width={Math.round((size * 1027) / 988)} height={size} data-logo-star priority className="h-full w-auto" />
      <span className={`flex flex-col ${tagline ? "justify-between pt-[.1em]" : "justify-end pb-[1px]"}`} style={{ width: wordW }}>
        <Image src={`/brand/logo-wordmark${sfx}.png`} alt="" width={wordW} height={wordH} priority />
        {tagline ? (
          <span
            aria-hidden
            className={`block font-sans leading-none font-semibold whitespace-nowrap uppercase [text-align-last:justify] ${tone === "white" ? "text-white/90" : "text-star-blue"}`}
            style={{ fontSize: Math.max(6.5, size * 0.158), textAlign: "justify" }}
          >
            {TAGLINE}
          </span>
        ) : null}
      </span>
    </span>
  );
}
