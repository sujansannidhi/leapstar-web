import type { ReactNode } from "react";
import { StarStroke } from "@/components/brand/StarStroke";
import { ButtonLink } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";

interface ClosingCtaProps {
  title: ReactNode;
  line: ReactNode;
  href: string;
  cta: string;
  secondary?: { href: string; label: string };
}

/** Blue closing band with exactly one primary action. */
export function ClosingCta({ title, line, href, cta, secondary }: ClosingCtaProps) {
  return (
    <section className="on-blue page-x relative overflow-hidden bg-blue-600 py-24 text-white md:py-32">
      <StarStroke className="absolute -right-16 -bottom-24 w-[380px] text-white/10" strokeWidth={30} />
      <div className="relative mx-auto grid max-w-[1360px] gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
        <div>
          <h2 className="display-l max-w-[14ch] text-balance">{title}</h2>
          <p className="body-l mt-6 max-w-[48ch] text-white">{line}</p>
        </div>
        <div className="flex flex-wrap items-center gap-5 md:justify-end">
          <Magnetic>
            <ButtonLink href={href} variant="on-dark">
              {cta}
            </ButtonLink>
          </Magnetic>
          {secondary ? (
            <a href={secondary.href} className="inline-flex min-h-11 items-center font-semibold text-white underline decoration-1 underline-offset-4 hover:decoration-2">
              {secondary.label}
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
