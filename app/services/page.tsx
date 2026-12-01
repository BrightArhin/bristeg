import type { Metadata } from "next";
import { ServiceArt } from "@/components/illustrations/ServiceArt";
import { Button, Check, Container, PageHero, TextLink } from "@/components/ui";
import { screeningFor, services, wa, type ServiceKey } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Sales and supply, installation and repair, medical screening, medical courier and IT services from Bristeg Medicals in Accra, Ghana.",
};

const more: Partial<Record<ServiceKey, { href: string; label: string }>> = {
  supply: { href: "/products", label: "Browse products" },
  installation: { href: "/projects#xray", label: "See an X-ray installation" },
  screening: { href: "/projects#screening", label: "See past screenings" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="Services"
        title="Five departments. One company to call."
        lead="Whichever department you start with, the others are a conversation away, so supply, service and support come from people who already know your facility."
      >
        <Button href={wa.quote}>Get a quote on WhatsApp</Button>
      </PageHero>

      <nav aria-label="Services on this page" className="border-b border-line bg-paper">
        <Container>
          <ul className="-mx-2 flex gap-1 overflow-x-auto py-3 text-sm font-medium">
            {services.map((s) => (
              <li key={s.key} className="shrink-0">
                <a href={`#${s.key}`} className="block rounded-full px-3.5 py-2 text-ink-soft transition-colors hover:bg-mist hover:text-ink">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      {services.map((s, i) => {
        const link = more[s.key];
        return (
          <section key={s.key} id={s.key} className={i % 2 === 1 ? "bg-paper-deep" : ""}>
            <Container className="grid items-center gap-x-16 gap-y-10 py-16 sm:py-20 lg:grid-cols-2 lg:py-24">
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <ServiceArt name={s.key} className="mx-auto h-auto w-full max-w-[30rem]" />
              </div>
              <div>
                <p className="font-display text-sm font-semibold text-rose">0{i + 1}</p>
                <h2 className="mt-3 text-[clamp(2rem,3.8vw,3rem)] font-semibold leading-[1.05] tracking-[-0.03em]">{s.name}</h2>
                <p className="mt-3 font-display text-2xl font-semibold leading-snug tracking-[-0.02em] text-brand-deep">{s.hook}</p>
                <p className="mt-5 text-lg text-ink-soft">{s.body}</p>
                <ul className="mt-7 space-y-3 border-t border-ink/15 pt-7">
                  {s.includes.map((item) => (
                    <li key={item} className="flex gap-3">
                      <Check />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {s.key === "screening" ? (
                  <div className="mt-7 border-t border-ink/15 pt-6">
                    <h3 className="text-sm font-semibold text-brand-deep">Who books a screening day</h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {screeningFor.map((who) => (
                        <li key={who} className="rounded-full border border-ink/20 px-3.5 py-1.5 text-[0.92rem]">
                          {who}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <Button href={s.cta.href}>{s.cta.label}</Button>
                  {link ? <TextLink href={link.href}>{link.label}</TextLink> : null}
                </div>
              </div>
            </Container>
          </section>
        );
      })}
    </>
  );
}
