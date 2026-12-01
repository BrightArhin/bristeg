import type { Metadata } from "next";
import { ProductArt } from "@/components/illustrations/ProductArt";
import { Button, ChatIcon, Container, Kicker, PageHero } from "@/components/ui";
import { consumables, equipment, wa, type ProductKey } from "@/lib/site";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Reagents, calibrators, control materials, test kits, specimen receptacles, disposables, analyzers and other medical equipment supplied by Bristeg Medicals.",
};

function Tile({ item }: { item: { key: ProductKey; name: string; note: string } }) {
  return (
    <li id={item.key} className="flex flex-col">
      <div className="rounded-2xl bg-mist px-6 py-7">
        <ProductArt name={item.key} className="mx-auto h-auto w-full max-w-[13rem]" />
      </div>
      <h3 className="mt-4 text-xl font-semibold leading-snug tracking-[-0.02em]">{item.name}</h3>
      <p className="mt-1.5 text-[0.95rem] text-ink-soft">{item.note}</p>
      <a
        href={wa.price(item.name)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto inline-flex items-center gap-2 self-start pt-4 text-[0.95rem] font-semibold text-ink underline decoration-rose decoration-2 underline-offset-[6px] transition-colors hover:text-brand-deep"
      >
        <ChatIcon className="text-rose" />
        Ask for price
        <span className="sr-only">: {item.name}</span>
      </a>
    </li>
  );
}

export default function ProductsPage() {
  return (
    <>
      <PageHero
        kicker="Products"
        title="Instruments, equipment and everything they consume."
        lead="These are the lines facilities ask us for most. Tap any item for a price on WhatsApp. If what you need is not listed, ask: sourcing it is part of the job."
      >
        <Button href={wa.quote}>Send us your list</Button>
      </PageHero>

      <section>
        <Container className="py-16 sm:py-20">
          <div className="grid gap-x-16 gap-y-4 lg:grid-cols-[1fr_1.2fr] lg:items-end">
            <div>
              <Kicker>Laboratory consumables</Kicker>
              <h2 className="mt-5 text-[clamp(2rem,3.8vw,3rem)] font-semibold leading-[1.05] tracking-[-0.03em]">What the bench uses up.</h2>
            </div>
            <p className="max-w-xl text-ink-soft lg:justify-self-end">
              The supplies a laboratory and ward go through daily, kept moving so testing never has to stop for stock.
            </p>
          </div>
          <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {consumables.map((item) => (
              <Tile key={item.key} item={item} />
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-paper-deep">
        <Container className="py-16 sm:py-20">
          <div className="grid gap-x-16 gap-y-4 lg:grid-cols-[1fr_1.2fr] lg:items-end">
            <div>
              <Kicker>Medical equipment</Kicker>
              <h2 className="mt-5 text-[clamp(2rem,3.8vw,3rem)] font-semibold leading-[1.05] tracking-[-0.03em]">What the bench is built on.</h2>
            </div>
            <p className="max-w-xl text-ink-soft lg:justify-self-end">
              Analyzers and laboratory equipment, supplied with installation, calibration and routine maintenance from our service team.
            </p>
          </div>
          <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {equipment.map((item) => (
              <Tile key={item.key} item={item} />
            ))}
            <li className="flex">
              <a
                href={wa.quote}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full flex-col justify-between rounded-2xl bg-ink p-7 text-paper transition-colors hover:bg-brand-deep"
              >
                <span>
                  <span className="block font-display text-2xl font-semibold leading-tight tracking-[-0.02em]">All other medical equipment</span>
                  <span className="mt-3 block text-[0.95rem] text-paper/70">
                    Imaging, theatre, ward or laboratory. Tell us what you are looking for.
                  </span>
                </span>
                <span className="mt-8 inline-flex items-center gap-2 font-semibold">
                  <ChatIcon /> Ask us on WhatsApp
                </span>
              </a>
            </li>
          </ul>
          <p className="mt-12 max-w-2xl border-t border-ink/15 pt-6 text-sm text-ink-soft">
            The drawings on this page are illustrations, not product photographs. Ask us for brands, models, specifications and current
            availability.
          </p>
        </Container>
      </section>
    </>
  );
}
