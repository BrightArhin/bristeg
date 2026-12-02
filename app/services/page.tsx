import type { Metadata } from "next";
import { ServiceArt } from "@/components/illustrations/ServiceArt";
import { Photo } from "@/components/Photo";
import type { PhotoKey } from "@/lib/photos";
import { Button, Check, Container, PageHero, TextLink } from "@/components/ui";
import { services, type ServiceKey } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Sales and supply, installation and repair, medical screening, medical courier and IT services from Bristeg Medicals in Accra, Ghana.",
};

const more: Record<ServiceKey, { href: string; label: string }> = {
  supply: { href: "/products", label: "Browse products" },
  installation: { href: "/projects#ct", label: "See a CT scanner installation" },
  screening: { href: "/projects#screening", label: "See screening in the field" },
  courier: { href: "/contact", label: "Arrange a delivery" },
  it: { href: "/contact", label: "Talk to us about a system" },
};

// Services shown with a photograph; the rest keep their illustration.
const photoFor: Partial<Record<ServiceKey, PhotoKey>> = {
  supply: "stethoscope",
  installation: "ctAnchoring",
  screening: "bloodSample",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="Services"
        title="Five departments. One company to call."
        lead="Bristeg Medicals is a coordinated company. Whichever department you start with, the others are a conversation away, so supply, service and support come from people who already know your facility."
      >
        <Button href="/contact">Request a quote</Button>
      </PageHero>

      <nav aria-label="Services on this page" className="border-b border-line bg-paper">
        <Container>
          <ul className="-mx-2 flex gap-1 overflow-x-auto py-3 text-sm font-medium [scrollbar-width:none]">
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

      {services.map((s, i) => (
        <section key={s.key} id={s.key} className={i % 2 === 1 ? "bg-paper-deep" : ""}>
          <Container className="grid items-center gap-x-16 gap-y-10 py-16 sm:py-20 lg:grid-cols-2 lg:py-24">
            <div className={i % 2 === 1 ? "lg:order-2" : ""}>
              {photoFor[s.key] ? (
                <Photo name={photoFor[s.key]!} sizes="(min-width: 1024px) 560px, 100vw" ratio="aspect-[4/3]" />
              ) : (
                <ServiceArt name={s.key} className="mx-auto h-auto w-full max-w-[30rem]" />
              )}
            </div>
            <div>
              <p className="flex items-baseline gap-3 text-sm font-semibold text-brand-deep">
                <span className="font-display text-rose">0{i + 1}</span>
                {s.department}
              </p>
              <h2 className="mt-4 text-[clamp(2rem,3.8vw,3rem)] font-semibold leading-[1.05] tracking-[-0.03em]">{s.name}</h2>
              <p className="mt-3 font-display text-2xl font-semibold leading-snug tracking-[-0.02em] text-brand">{s.hook}</p>
              <p className="mt-5 text-lg text-ink-soft">{s.body}</p>
              <ul className="mt-7 space-y-3 border-t border-ink/15 pt-7">
                {s.includes.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <TextLink href={more[s.key].href} className="mt-8">
                {more[s.key].label}
              </TextLink>
            </div>
          </Container>
        </section>
      ))}
    </>
  );
}
