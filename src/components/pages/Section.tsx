import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";

interface SectionProps {
  id?: string;
  title?: ReactNode;
  intro?: ReactNode;
  tone?: "plain" | "sky" | "white" | "navy";
  children: ReactNode;
  className?: string;
  /** Title on the left, content on the right, from lg. */
  split?: boolean;
}

const tones = {
  plain: "bg-sky-50",
  sky: "bg-sky-100",
  white: "bg-white",
  navy: "on-dark bg-navy-900 text-white",
} as const;

/** Standard inner-page section: one idea per section, consistent rhythm. */
export function Section({ id, title, intro, tone = "plain", children, className = "", split }: SectionProps) {
  const headingId = id ? `${id}-title` : undefined;
  const head = title ? (
    <div className={split ? "lg:sticky lg:top-28 lg:self-start" : "mb-12 md:mb-16"}>
      <h2 id={headingId} className="h1 max-w-[18ch] text-balance" data-reveal-item>
        {title}
      </h2>
      {intro ? (
        <div className={`body-l mt-5 max-w-[56ch] ${tone === "navy" ? "text-sky-100/85" : "text-ink-muted"}`} data-reveal-item>
          {intro}
        </div>
      ) : null}
    </div>
  ) : null;
  return (
    <section id={id} aria-labelledby={headingId} className={`page-x section-y scroll-mt-20 ${tones[tone]} ${className}`}>
      <Reveal className={`mx-auto max-w-[1360px] ${split ? "grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20" : ""}`}>
        {head}
        <div data-reveal-item>{children}</div>
      </Reveal>
    </section>
  );
}
