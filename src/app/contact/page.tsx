import type { Metadata } from "next";
import Link from "next/link";
import { EnvelopeSimple, MapPin, Phone } from "@phosphor-icons/react/ssr";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactForm } from "@/components/forms/ContactForm";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Email info@theleapstar.com or call 469-251-2324. Leapstar is a student mentorship nonprofit in Frisco, Texas.",
};

export default function ContactPage() {
  const rows = [
    { icon: EnvelopeSimple, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: Phone, label: "Phone", value: site.phone, href: site.phoneHref },
    { icon: MapPin, label: "Where", value: site.city, href: undefined },
  ];
  return (
    <main>
      <PageHeader kicker="Contact" title="Talk to a person at Leapstar." intro="Questions about a session, an invitation, speaking or partnering. Write, call, or use the form." />

      <section aria-labelledby="contact-form-title" className="page-x section-y bg-sky-50">
        <div className="mx-auto grid max-w-[1360px] gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="contact-form-title" className="h1">
              Reach us directly
            </h2>
            <dl className="mt-8 grid gap-5">
              {rows.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4">
                  <Icon aria-hidden size={26} className="mt-1 text-star-blue" />
                  <div>
                    <dt className="text-[14px] font-semibold text-ink-muted">{label}</dt>
                    <dd className="text-[19px] font-semibold">
                      {href ? (
                        <a href={href} className="underline-offset-4 hover:text-blue-700 hover:underline">
                          {value}
                        </a>
                      ) : (
                        value
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
            <p className="mt-10 max-w-[44ch] text-ink-muted">
              Want to speak or host?{" "}
              <Link href="/speak" className="font-semibold text-blue-700 underline underline-offset-4">
                Speak or host with us
              </Link>{" "}
              has the details. Common parent questions are in the{" "}
              <Link href="/faq" className="font-semibold text-blue-700 underline underline-offset-4">
                FAQ
              </Link>
              .
            </p>
          </div>
          <div className="rounded-lg bg-white p-6 shadow-md md:p-10">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
