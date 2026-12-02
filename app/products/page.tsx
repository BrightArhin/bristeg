import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Photo } from "@/components/Photo";
import { productPhotos } from "@/lib/photos";
import { Arrow, Button, Container, Kicker, PageHero, TextLink } from "@/components/ui";
import { consumables, equipment, type ProductKey } from "@/lib/site";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Reagents, calibrators, control materials, test kits, specimen receptacles, disposables, analyzers and other medical equipment supplied by Bristeg Medicals.",
};

function Tile({ item }: { item: { key: ProductKey; name: string; note: string }; tone?: string }) {
  const photo = productPhotos[item.key];
  return (
    <li className="flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-mist">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          placeholder="blur"
          className="object-cover"
        />
      </div>
      <h3 className="mt-4 text-xl font-semibold leading-snug tracking-[-0.02em]">{item.name}</h3>
      <p className="mt-1.5 text-[0.95rem] text-ink-soft">{item.note}</p>
    </li>
  );
}

export default function ProductsPage() {
  return (
    <>
      <PageHero
        kicker="Products"
        title="Instruments, equipment and everything they consume."
        lead="We supply all medical instruments and disposables. These are the lines facilities ask us for most. If what you need is not listed, ask: sourcing it is part of the job."
      >
        <Button href="/contact">Ask for a price</Button>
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
          <ul className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {consumables.map((item) => (
              <Tile key={item.key} item={item} tone="bg-mist" />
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
          <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.45fr]">
            <Photo name="ctBore" sizes="(min-width: 1024px) 460px, 100vw" ratio="aspect-[4/5]" />
            <Photo
              name="ctInstalled"
              sizes="(min-width: 1024px) 680px, 100vw"
              className="flex flex-col"
              ratio="aspect-[4/3] lg:aspect-auto lg:flex-1"
            />
          </div>
          <ul className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {equipment.map((item) => (
              <Tile key={item.key} item={item} tone="bg-mist" />
            ))}
            <li className="flex">
              <Link
                href="/contact"
                className="group flex w-full flex-col justify-between rounded-2xl bg-ink p-7 text-paper transition-colors hover:bg-brand-deep"
              >
                <span>
                  <span className="block font-display text-2xl font-semibold leading-tight tracking-[-0.02em]">All other medical equipment</span>
                  <span className="mt-3 block text-[0.95rem] text-paper/70">
                    Imaging, theatre, ward or laboratory. Tell us what you are looking for.
                  </span>
                </span>
                <span className="mt-8 inline-flex items-center gap-2 font-semibold">
                  Ask us <Arrow className="transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          </ul>
          <p className="mt-12 max-w-2xl border-t border-ink/15 pt-6 text-sm text-ink-soft">
            Ask us for brands, models, specifications and current availability.
          </p>
        </Container>
      </section>

      <section>
        <Container className="grid gap-x-16 gap-y-8 py-16 sm:py-20 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <Kicker>Also from Bristeg</Kicker>
            <h2 className="mt-5 text-[clamp(1.8rem,3.2vw,2.5rem)] font-semibold leading-[1.08] tracking-[-0.03em]">
              Software development, and the service that keeps equipment working.
            </h2>
          </div>
          <div className="flex flex-col gap-4 lg:items-start">
            <TextLink href="/services#it">IT &amp; computer systems</TextLink>
            <TextLink href="/services#installation">Installation &amp; repair</TextLink>
          </div>
        </Container>
      </section>
    </>
  );
}
