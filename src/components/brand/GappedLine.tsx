/**
 * The brand connector: a straight stroke, a break, a small leap over the break,
 * a break, then the stroke again, like the open segments of the logo star.
 * Stretches to its container; stroke width stays constant.
 */
export function GappedLine({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 -6 100 30" preserveAspectRatio="none" fill="none" className={className}>
      <path
        d="M2 18 H47 M53 18 Q62 -4 71 18 M77 18 H98"
        stroke="currentColor"
        strokeWidth={3}
        strokeLinecap="butt"
        vectorEffect="non-scaling-stroke"
        pathLength={1}
        className="gapped-line"
      />
    </svg>
  );
}
