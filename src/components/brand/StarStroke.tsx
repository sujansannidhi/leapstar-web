/**
 * The open Leapstar star as three stroke segments, traced over the official mark,
 * used only for motion (drawing on, connectors). The static mark is always the
 * official file in <Logo/>. Replace these paths with the master SVG when supplied.
 */
export const STAR_VIEWBOX = "0 0 920 870";
export const STAR_PATHS = [
  "M378 283 L452 62 L560 283",
  "M278 557 L68 347 L836 347 L219 802",
  "M490 667 L700 813 L650 576",
] as const;

interface StarStrokeProps {
  className?: string;
  strokeWidth?: number;
  /** When true, segments draw on with CSS (see .star-draw in globals.css). */
  draw?: boolean;
  title?: string;
}

export function StarStroke({ className = "", strokeWidth = 40, draw = false, title }: StarStrokeProps) {
  return (
    <svg
      viewBox={STAR_VIEWBOX}
      className={`${className} ${draw ? "star-draw" : ""}`}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      fill="none"
    >
      {title ? <title>{title}</title> : null}
      {STAR_PATHS.map((d, i) => (
        <path
          key={d}
          d={d}
          pathLength={1}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinejoin="miter"
          strokeMiterlimit={10}
          style={{ ["--i" as string]: i }}
        />
      ))}
    </svg>
  );
}
