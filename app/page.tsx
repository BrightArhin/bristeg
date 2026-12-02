import Link from "next/link";
import { HeroScene } from "@/components/illustrations/HeroScene";
import Image from "next/image";
import { productPhotos, type ProductPhotoKey } from "@/lib/photos";
import { ServiceArt } from "@/components/illustrations/ServiceArt";
import { Photo } from "@/components/Photo";
import { Arrow, Button, Container, Kicker, TextLink } from "@/components/ui";
import { services, site } from "@/lib/site";

const facts = [
  { value: "5", label: "departments working as one company" },
  { value: String(site.employees), label: "people on the team" },
  { value: "Accra", label: "based in Ghana's capital" },
];

const shelf: { key: ProductPhotoKey; name: string }[] = [
  { key: "hematology", name: "Hematology analyzers" },
  { key: "chemistry", name: "Chemistry analyzers" },
  { key: "microscope", name: "Microscopes" },
  { key: "kits", name: "Test kits" },
  { key: "receptacles", name: "Specimen receptacles" },
  { key: "reagents", name: "Reagents" },
];

const steps = [
  { name: "Understand", text: "We partner with you to gain an intimate understanding of your needs and requirements." },
  { name: "Assess", text: "We look at where your facility is today: the equipment, the people and the workload." },
  { name: "Plan", text: "We carefully work out a personalised solution to your unique requirements." },
  { name: "Deliver", text: "We take you to exactly where you want to be, and stay on for service and supplies." },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="overflow-hidden">
        <Container className="grid items-center gap-x-10 gap-y-12 pb-16 pt-12 sm:pt-16 lg:grid-cols-[1.08fr_1fr] lg:pb-24 lg:pt-20">
          <div>
            <Kicker className="rise">Medical equipment supplies · {site.location}</Kicker>
            <h1
              className="rise mt-6 text-[clamp(2.7rem,6.3vw,5.1rem)] font-semibold leading-[0.98] tracking-[-0.035em]"
              style={{ animationDelay: "60ms" }}
            >
              One partner for everything your hospital <span className="text-brand">runs on.</span>
            </h1>
            <p className="rise mt-7 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl" style={{ animationDelay: "120ms" }}>
              Bristeg Medicals supplies medical equipment and consumables, installs and maintains them, and runs screening, courier and IT
              services for healthcare facilities.
            </p>
            <div className="rise mt-9 flex flex-wrap items-center gap-4" style={{ animationDelay: "180ms" }}>
              <Button href="/contact">Request a quote</Button>
              <Button href="/products" variant="outline">
                See what we supply
              </Button>
            </div>

            <dl className="rise mt-12 grid max-w-xl grid-cols-3 divide-x divide-line border-t border-line pt-6" style={{ animationDelay: "240ms" }}>
              {facts.map((f) => (
                <div key={f.label} className="px-4 first:pl-0 sm:px-6">
                  <dt className="sr-only">{f.label}</dt>
                  <dd>
                    <span className="block font-display text-3xl font-semibold tracking-tight sm:text-4xl">{f.value}</span>
                    <span className="mt-1 block text-sm leading-snug text-ink-soft">{f.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rise relative mx-auto w-full max-w-[36rem] lg:max-w-none" style={{ animationDelay: "150ms" }}>
            <HeroScene className="h-auto w-full" />
          </div>
        </Container>
      </section>

      {/* Departments */}
      <section className="border-t border-line">
        <Container className="grid gap-x-16 gap-y-10 py-20 sm:py-24 lg:grid-cols-[0.8fr_1.5fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Kicker>What we do</Kicker>
            <h2 className="mt-5 text-[clamp(2rem,3.8vw,3rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
              A total hospital solution, in five departments.
            </h2>
            <p className="mt-5 text-ink-soft">
              Each department does one job well. Together they cover a facility from the first order to the service visit years later.
            </p>
            <TextLink href="/services" className="mt-7">
              All services
            </TextLink>
          </div>

          <ol className="border-t border-ink/15">
            {services.map((s, i) => (
              <li key={s.key} className="border-b border-ink/15">
                <Link
                  href={`/services#${s.key}`}
                  className="group grid grid-cols-[2.25rem_1fr] items-center gap-x-4 py-6 sm:grid-cols-[3rem_1fr_8.5rem_1.5rem] sm:gap-x-6 sm:py-7"
                >
                  <span className="self-start pt-1.5 font-display text-sm font-semibold text-rose">0{i + 1}</span>
                  <span>
                    <span className="block font-display text-2xl font-semibold tracking-[-0.02em] transition-colors group-hover:text-brand-deep sm:text-[1.75rem]">
                      {s.name}
                    </span>
                    <span className="mt-1 block font-display text-[1.08rem] font-semibold tracking-[-0.01em] text-brand">{s.hook}</span>
                    <span className="mt-1.5 block max-w-md text-[0.98rem] text-ink-soft">{s.short}</span>
                  </span>
                  <ServiceArt name={s.key} className="hidden h-auto w-full transition-transform duration-300 group-hover:-translate-y-1 sm:block" />
                  <Arrow className="hidden text-ink/40 transition-all duration-200 group-hover:translate-x-1 group-hover:text-rose sm:block" />
                </Link>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Screening in the field */}
      <section className="bg-paper-deep">
        <Container className="py-20 sm:py-24">
          <div className="grid items-end gap-x-14 gap-y-10 lg:grid-cols-[1.25fr_1fr]">
            <Photo name="bloodSample" sizes="(min-width: 1024px) 640px, 100vw" ratio="aspect-[16/10]" />
            <div className="lg:pb-10">
              <Kicker>In the field</Kicker>
              <h2 className="mt-5 text-[clamp(2rem,3.8vw,3rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
                A mini laboratory that goes where people are.
              </h2>
              <p className="mt-5 text-ink-soft">
                Our screening team sets up under a canopy, in a courtyard or at a workplace, registers every participant and runs the tests on
                the spot. These are our own people at work on recent screening exercises.
              </p>
              <TextLink href="/projects" className="mt-7">
                See our projects
              </TextLink>
            </div>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-3 lg:mt-10">
            <Photo name="registration" sizes="(min-width: 640px) 33vw, 100vw" />
            <Photo name="records" sizes="(min-width: 640px) 33vw, 100vw" />
            <Photo name="results" sizes="(min-width: 640px) 33vw, 100vw" />
          </div>
        </Container>
      </section>

      {/* Installation on site */}
      <section>
        <Container className="py-20 sm:py-24">
          <div className="grid items-end gap-x-14 gap-y-10 lg:grid-cols-[1fr_1.25fr]">
            <div className="lg:pb-10">
              <Kicker>On site</Kicker>
              <h2 className="mt-5 text-[clamp(2rem,3.8vw,3rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
                From the crane truck to a tested CT scanner.
              </h2>
              <p className="mt-5 text-ink-soft">
                Supplying equipment is half the job. Our technicians moved this CT scanner into its room, levelled and anchored it, aligned
                it and ran the system tests, so the facility received a working scanner and not a crate.
              </p>
              <TextLink href="/projects#ct" className="mt-7">
                See the installation
              </TextLink>
            </div>
            <Photo name="ctInstalled" sizes="(min-width: 1024px) 640px, 100vw" ratio="aspect-[16/10]" className="lg:order-last" />
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-3 lg:mt-10">
            <Photo name="ctDelivery" sizes="(min-width: 640px) 33vw, 100vw" />
            <Photo name="ctAnchoring" sizes="(min-width: 640px) 33vw, 100vw" />
            <Photo name="ctLaser" sizes="(min-width: 640px) 33vw, 100vw" />
          </div>
        </Container>
      </section>

      {/* Supply shelf */}
      <section className="border-t border-line">
        <Container className="grid gap-x-16 gap-y-12 py-20 sm:py-24 lg:grid-cols-[0.85fr_1.4fr] lg:items-center">
          <div>
            <Kicker>What we supply</Kicker>
            <h2 className="mt-5 text-[clamp(2rem,3.8vw,3rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
              From a single reagent to a full analyzer line.
            </h2>
            <p className="mt-5 text-ink-soft">
              Reagents, calibrators, control materials, kits, specimen receptacles and disposables for every day. Chemistry, hematology and
              hormonal analyzers, and all other medical equipment, for the long run.
            </p>
            <TextLink href="/products" className="mt-7">
              Browse products
            </TextLink>
          </div>
          <div>
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5">
              {shelf.map((p) => (
                <li key={p.key}>
                  <Link href="/products" className="group block">
                    <span className="relative block aspect-square overflow-hidden rounded-2xl bg-mist">
                      <Image
                        src={productPhotos[p.key].src}
                        alt={productPhotos[p.key].alt}
                        fill
                        sizes="(min-width: 1024px) 220px, (min-width: 640px) 33vw, 50vw"
                        placeholder="blur"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                      />
                    </span>
                    <span className="mt-3 block font-display text-[1.05rem] font-semibold leading-snug tracking-[-0.01em]">{p.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* How we work */}
      <section className="border-t border-line">
        <Container className="py-20 sm:py-24">
          <div className="max-w-2xl">
            <Kicker>How we work</Kicker>
            <h2 className="mt-5 text-[clamp(2rem,3.8vw,3rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
              We assess where you are, then deliver you to where you want to be.
            </h2>
          </div>
          <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.name} className="border-t-2 border-ink pt-5">
                <span className="font-display text-sm font-semibold text-rose">Step {i + 1}</span>
                <h3 className="mt-2 text-2xl font-semibold tracking-[-0.02em]">{s.name}</h3>
                <p className="mt-3 text-[0.98rem] text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Partnership statement */}
      <section className="relative overflow-hidden bg-brand text-white">
        <div aria-hidden="true" className="dots pointer-events-none absolute inset-0 text-white/[0.09]" />
        <div aria-hidden="true" className="slant pointer-events-none absolute -left-40 top-0 h-full w-[28rem] bg-brand-deep/50" />
        <Container className="relative py-20 sm:py-28">
          <figure className="mx-auto max-w-4xl">
            <blockquote className="font-display text-[clamp(1.9rem,4.4vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.03em]">
              <span aria-hidden="true" className="mr-1 text-blush">“</span>
              We partner with our customers rather than transact with them. This makes all the difference.
              <span aria-hidden="true" className="text-blush">”</span>
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-3 text-white/80">
              <span aria-hidden="true" className="inline-block h-2.5 w-4 -skew-x-[18deg] bg-rose" />
              From our company profile. Customers who come back are the reward we work for.
            </figcaption>
          </figure>
        </Container>
      </section>
    </>
  );
}
