import type { Metadata } from "next";
import { Photo } from "@/components/Photo";
import { Button, Container, Kicker, PageHero, TextLink } from "@/components/ui";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Sample projects from Bristeg Medicals: a CT scanner installation, community medical screening exercises and a rail-mounted X-ray installation.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        kicker="Sample projects"
        title="Work we have done, in our own photographs."
        lead="A selection of what our departments do day to day: a CT scanner taken from the crane truck to a tested room, screening exercises run by our mini laboratory team, and an X-ray system installed and wired by our technicians."
      >
        <Button href="/contact">Start a project</Button>
      </PageHero>

      <section id="ct">
        <Container className="py-16 sm:py-20 lg:py-24">
          <div className="grid gap-x-16 gap-y-6 lg:grid-cols-[1fr_1.1fr] lg:items-end">
            <div>
              <Kicker>Installation and Repair Department</Kicker>
              <h2 className="mt-5 text-[clamp(2rem,3.8vw,3rem)] font-semibold leading-[1.05] tracking-[-0.03em]">CT scanner installation</h2>
            </div>
            <p className="max-w-xl text-ink-soft lg:justify-self-end">
              A Fujifilm SCENARIA View CT scanner, from an empty room to a tested system. The gantry came in by crane truck, was moved into
              the prepared room, levelled and anchored, then aligned and checked on the service console.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
            <Photo
              name="ctInstalled"
              sizes="(min-width: 1024px) 720px, 100vw"
              className="flex flex-col"
              ratio="aspect-[4/3] lg:aspect-auto lg:min-h-[26rem] lg:flex-1"
              preload
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
              <Photo name="ctTechnician" sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw" ratio="aspect-[16/10]" />
              <Photo name="ctAnchoring" sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw" ratio="aspect-[16/10]" />
            </div>
          </div>

          <ol className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {(["ctRoom", "ctDelivery", "ctLift", "ctPositioned", "ctLaser", "ctSystemTest"] as const).map((name, i) => (
              <li key={name}>
                <span className="font-display text-sm font-semibold text-rose">0{i + 1}</span>
                <Photo name={name} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" ratio="aspect-[16/10]" className="mt-3" />
              </li>
            ))}
          </ol>
          <TextLink href="/services#installation" className="mt-10">
            About installation and repair
          </TextLink>
        </Container>
      </section>

      <section id="screening" className="bg-paper-deep">
        <Container className="py-16 sm:py-20 lg:py-24">
          <div className="grid gap-x-16 gap-y-6 lg:grid-cols-[1fr_1.1fr] lg:items-end">
            <div>
              <Kicker>Medical Screening Department</Kicker>
              <h2 className="mt-5 text-[clamp(2rem,3.8vw,3rem)] font-semibold leading-[1.05] tracking-[-0.03em]">Medical screening</h2>
            </div>
            <p className="max-w-xl text-ink-soft lg:justify-self-end">
              Our team carries the laboratory to the community: a table, a register, test kits and trained hands. Participants are registered,
              sampled and tested without leaving their neighbourhood.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
            <Photo
              name="bloodSample"
              sizes="(min-width: 1024px) 720px, 100vw"
              className="flex flex-col"
              ratio="aspect-[16/10] lg:aspect-auto lg:min-h-[26rem] lg:flex-1"
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
              <Photo name="registration" sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw" ratio="aspect-[16/10]" />
              <Photo name="results" sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw" ratio="aspect-[16/10]" />
            </div>
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            <Photo name="records" sizes="(min-width: 640px) 33vw, 100vw" />
            <Photo name="earlierA" sizes="(min-width: 640px) 33vw, 100vw" />
            <Photo name="earlierB" sizes="(min-width: 640px) 33vw, 100vw" />
          </div>
          <TextLink href="/services#screening" className="mt-10">
            About our screening service
          </TextLink>
        </Container>
      </section>

      <section id="xray">
        <Container className="py-16 sm:py-20 lg:py-24">
          <div className="grid gap-x-16 gap-y-6 lg:grid-cols-[1fr_1.1fr] lg:items-end">
            <div>
              <Kicker>Installation and Repair Department</Kicker>
              <h2 className="mt-5 text-[clamp(2rem,3.8vw,3rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
                Rail-mounted X-ray installation
              </h2>
            </div>
            <p className="max-w-xl text-ink-soft lg:justify-self-end">
              A ceiling-suspended X-ray system, from bare ceiling to working room: rails fixed and levelled, the tube carriage mounted, the
              column wired and the table and detector assembled.
            </p>
          </div>

          <ol className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {(["xrayRails", "xrayCarriage", "xrayColumn", "xrayDetector"] as const).map((name, i) => (
              <li key={name}>
                <span className="font-display text-sm font-semibold text-rose">0{i + 1}</span>
                <Photo name={name} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" ratio="aspect-[4/3]" className="mt-3" />
              </li>
            ))}
          </ol>
          <TextLink href="/services#installation" className="mt-10">
            About installation and repair
          </TextLink>
        </Container>
      </section>
    </>
  );
}
