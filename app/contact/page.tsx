import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Button, Container, PageHero } from "@/components/ui";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Call or message Bristeg Medicals Ltd in Accra, Ghana for quotes, service requests and screening bookings.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker="Contact"
        title="Talk to the team in Accra."
        lead="For a quote, a service visit or a screening date, the quickest route is the phone. Tell us what you need and we will come back with a price and a plan."
      />

      <section>
        <Container className="grid gap-x-16 gap-y-14 py-16 sm:py-20 lg:grid-cols-[1fr_1.15fr] lg:py-24">
          <div>
            <h2 className="text-sm font-semibold text-brand-deep">Phone</h2>
            <ul className="mt-4 space-y-2">
              {site.phones.map((p) => (
                <li key={p.tel}>
                  <a
                    href={`tel:${p.tel}`}
                    className="font-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-semibold leading-tight tracking-[-0.03em] underline decoration-transparent decoration-2 underline-offset-8 transition-colors hover:decoration-rose"
                  >
                    {p.display}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={`tel:${site.phones[0].tel}`}>Call now</Button>
              <Button href={waLink("Hello Bristeg Medicals, I would like to make an enquiry.")} variant="outline">
                WhatsApp
              </Button>
            </div>

            <dl className="mt-12 border-t border-ink/15">
              <div className="grid grid-cols-[7rem_1fr] gap-x-6 border-b border-ink/15 py-4">
                <dt className="text-ink-soft">Company</dt>
                <dd className="font-semibold">{site.legalName}</dd>
              </div>
              <div className="grid grid-cols-[7rem_1fr] gap-x-6 border-b border-ink/15 py-4">
                <dt className="text-ink-soft">Location</dt>
                <dd className="font-semibold">{site.location}</dd>
              </div>
              <div className="grid grid-cols-[7rem_1fr] gap-x-6 border-b border-ink/15 py-4">
                <dt className="text-ink-soft">CEO</dt>
                <dd className="font-semibold">{site.ceo}</dd>
              </div>
            </dl>
          </div>

          <EnquiryForm />
        </Container>
      </section>
    </>
  );
}
