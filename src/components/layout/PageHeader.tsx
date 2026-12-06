import type { ReactNode } from "react";
import { StarStroke } from "@/components/brand/StarStroke";

interface PageHeaderProps {
  /** Small context line above the title, e.g. "Events". Plain text, not a tracked eyebrow. */
  kicker?: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}

/**
 * Top of every inner page: big Oswald title on white, one intro paragraph,
 * optional actions. The faint open star sits at the right edge as the brand mark.
 */
export function PageHeader({ kicker, title, intro, children }: PageHeaderProps) {
  return (
    <header className="page-x relative overflow-hidden bg-white pt-32 pb-12 md:pt-40 md:pb-16">
      <StarStroke className="pointer-events-none absolute top-24 -right-24 hidden w-[440px] text-sky-100 md:block" strokeWidth={24} />
      <div className="relative mx-auto max-w-[1360px]">
        {kicker ? <p className="mb-5 text-[15px] font-semibold text-star-blue">{kicker}</p> : null}
        <h1 className="display-l max-w-[16ch] text-balance">{title}</h1>
        {intro ? <div className="body-l mt-7 max-w-[58ch] text-ink-muted">{intro}</div> : null}
        {children ? <div className="mt-9 flex flex-wrap items-center gap-4">{children}</div> : null}
      </div>
    </header>
  );
}
