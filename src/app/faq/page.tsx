import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "@phosphor-icons/react/ssr";
import { PageHeader } from "@/components/layout/PageHeader";
import { ClosingCta } from "@/components/pages/ClosingCta";
import { faq } from "@/data/faq";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers for parents: grades, invitations, where sessions happen, photos and parking at Leapstar in Frisco, Texas.",
};

export default function FaqPage() {
  const answered = faq.filter((f) => f.answer);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: answered.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: (f.answer ?? []).join(" ") },
    })),
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeader
        kicker="FAQ"
        title="Questions parents ask."
        intro={
          <>
            Short, true answers. Something missing? Email{" "}
            <a href={`mailto:${site.email}`} className="font-semibold text-blue-700 underline underline-offset-4">
              {site.email}
            </a>{" "}
            or call{" "}
            <a href={site.phoneHref} className="font-semibold whitespace-nowrap text-blue-700 underline underline-offset-4">
              {site.phone}
            </a>
            .
          </>
        }
      />

      <section aria-label="Frequently asked questions" className="page-x section-y bg-sky-50">
        <div className="mx-auto max-w-[920px] border-t border-sky-200">
          {faq.map((f) => (
            <details key={f.id} id={f.id} className="group scroll-mt-28 border-b border-sky-200 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-[clamp(22px,2.2vw,28px)] font-medium leading-tight transition-colors duration-200 hover:text-blue-700">
                {f.q}
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white shadow-sm transition-transform duration-300 ease-ui group-open:rotate-45">
                  <Plus aria-hidden size={20} />
                </span>
              </summary>
              <div className="grid max-w-[64ch] gap-3 pb-8 text-[16.5px]">
                {f.answer?.map((p) => <p key={p}>{p}</p>)}
                {f.needed ? (
                  <p className="rounded-md border-[1.5px] border-dashed border-sky-200 bg-white px-4 py-3 text-[15px] text-ink-muted">
                    [ANSWER NEEDED: {f.needed}]
                  </p>
                ) : null}
              </div>
            </details>
          ))}
          <p className="pt-8 text-[15px] text-ink-muted">
            More detail on photos and data is in the{" "}
            <Link href="/childrens-privacy" className="font-semibold text-blue-700 underline underline-offset-4">
              children&rsquo;s privacy policy
            </Link>
            .
          </p>
        </div>
      </section>

      <ClosingCta
        title="Ready for the next session?"
        line="See who's coming to Frisco next, the grades each session is for and how to get a spot."
        href="/events"
        cta="See upcoming events"
        secondary={{ href: "/contact", label: "Ask us something else" }}
      />
    </main>
  );
}
