import type { Metadata } from "next";
import { Photo } from "@/components/Photo";
import { Button, Check, Container, Kicker, PageHero, TextLink } from "@/components/ui";
import { screeningFor, wa } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description: "Sample projects from Bristeg Medicals: community medical screening exercises and a rail-mounted X-ray installation.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        kicker="Sample projects"
        title="Work we have done, in our own photographs."
        lead="A selection of what our departments do day to day: screening exercises run by our mini laboratory team, and an X-ray system installed and wired by our technicians."
      >
        <Button href={wa.quote}>Start a project on WhatsApp</Button>
      </PageHero>

      <section id="screening">
        <Container className="py-16 sm:py-20 lg:py-24">
          <div className="grid gap-x-16 gap-y-6 lg:grid-cols-[1fr_1.1fr] lg:items-end">
            <div>
              <Kicker>Sample project</Kicker>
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
              preload
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
              <Photo name="registration" sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw" ratio="aspect-[16/10]" />
              <Photo name="results" sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw" ratio="aspect-[16/10]" />
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.6fr]">
            <Photo name="records" sizes="(min-width: 1024px) 420px, 100vw" ratio="aspect-[16/10]" />
            <div className="flex flex-col justify-center rounded-2xl bg-ink p-7 text-paper sm:p-10">
              <h3 className="text-[clamp(1.6rem,2.8vw,2.25rem)] font-semibold leading-[1.1] tracking-[-0.025em]">
                Want this at your church, school or workplace?
              </h3>
              <ul className="mt-6 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                {screeningFor.map((who) => (
                  <li key={who} className="flex gap-3 text-paper/85">
                    <Check />
                    {who}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button href={wa.screening} variant="light">
                  Book a screening day
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section id="xray" className="bg-paper-deep">
        <Container className="py-16 sm:py-20 lg:py-24">
          <div className="grid gap-x-16 gap-y-6 lg:grid-cols-[1fr_1.1fr] lg:items-end">
            <div>
              <Kicker>Sample project</Kicker>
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
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button href={wa.service}>Request a service visit</Button>
            <TextLink href="/services#installation">About installation and repair</TextLink>
          </div>
        </Container>
      </section>
    </>
  );
}
