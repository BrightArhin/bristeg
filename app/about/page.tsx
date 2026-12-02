import type { Metadata } from "next";
import { Button, Container, Kicker, PageHero } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Bristeg Medicals Ltd is an Accra company providing a total hospital solution through five coordinated departments. Our background, mission and vision.",
};

const vision = [
  { name: "People", text: "A team that is trained, trusted and proud of the care its work makes possible." },
  { name: "Products", text: "Quality equipment and consumables that anticipate what healthcare facilities will need next." },
  { name: "Partners", text: "A dependable network of customers and suppliers who grow with us." },
  { name: "Service", text: "Equipment that keeps working: installed, calibrated and supported long after delivery." },
  { name: "Pace", text: "A lean, fast-moving organisation that answers quickly and delivers on time." },
];

const overview = [
  { term: "Company name", value: site.legalName },
  { term: "CEO", value: site.ceo },
  { term: "Main business", value: "Medical equipment supplies" },
  { term: "Address", value: site.location },
  { term: "Team", value: `${site.employees} people` },
  { term: "Phone", value: site.phones.map((p) => p.display).join(" / ") },
];

const divisions = [
  {
    name: "Technical & service",
    text: "The service team works with facilities to develop routine maintenance plans for all of their devices, and performs the recommended calibration procedures with efficiency and care.",
  },
  {
    name: "Finance & accounting",
    text: "The finance division provides a range of support services, including financial operations and financial reporting, both management and statutory accounts.",
  },
  {
    name: "Sales & marketing",
    text: "The sales division takes the lead in setting strategy, and decides what marketing communication it needs to support its efforts.",
  },
  {
    name: "Operations & logistics",
    text: "Operations is at the core of Bristeg Medicals. For every trade agreed, every product launched and every transaction completed, it is operations that enables business to flow.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About Bristeg Medicals"
        title="A coordinated company, built around its customers."
        lead="Bristeg Medicals solves healthcare problems by providing a total hospital solution across many aspects of healthcare, from one company in Accra."
      />

      {/* Background */}
      <section>
        <Container className="grid gap-x-16 gap-y-10 py-16 sm:py-20 lg:grid-cols-[0.8fr_1.4fr] lg:py-24">
          <div>
            <Kicker>Company background</Kicker>
            <h2 className="mt-5 text-[clamp(2rem,3.8vw,3rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
              Good customer service is the lifeblood of our business.
            </h2>
          </div>
          <div className="space-y-6 text-lg text-ink-soft">
            <p>
              We are a coordinated company made up of five departments: Sales and Supply, Installation and Repair (in partnership), Medical
              Screening (our mini laboratory), IT and Computer Systems, and a Medical Courier service.
            </p>
            <p>
              We have been meeting, and proudly exceeding, our clients&rsquo; expectations through high quality and unbeatable service, so that
              customers return to us again. Their coming back is reward enough for us.
            </p>
            <p className="border-l-2 border-rose pl-6 font-display text-2xl font-semibold leading-snug tracking-[-0.02em] text-ink">
              We partner with our customers rather than transact with them. It forms a relationship in which the client feels they belong to the
              company.
            </p>
            <p>Our most vital asset is our customers.</p>
          </div>
        </Container>
      </section>

      {/* Mission and vision */}
      <section className="bg-ink text-paper">
        <Container className="grid gap-x-16 gap-y-14 py-16 sm:py-20 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="flex items-center gap-2.5 text-sm font-semibold text-sky">
              <span aria-hidden="true" className="inline-block h-2.5 w-4 -skew-x-[18deg] bg-rose" />
              Mission
            </p>
            <p className="mt-6 font-display text-[clamp(1.6rem,2.8vw,2.25rem)] font-semibold leading-[1.15] tracking-[-0.025em]">
              To serve our clients in today&rsquo;s healthcare industry and offer them the best, without compromise, by constantly providing
              competitive products and solutions that fit each client&rsquo;s unique needs.
            </p>
            <p className="mt-6 max-w-md text-paper/70">
              In short: to create value for the facilities we serve, and make a difference to the care they give.
            </p>
          </div>
          <div>
            <p className="flex items-center gap-2.5 text-sm font-semibold text-sky">
              <span aria-hidden="true" className="inline-block h-2.5 w-4 -skew-x-[18deg] bg-rose" />
              Vision
            </p>
            <p className="mt-6 text-lg text-paper/80">
              Our vision is the framework for our roadmap and strategy. It guides every aspect of the business, so that we accomplish our
              objectives and keep succeeding.
            </p>
            <dl className="mt-8 border-t border-paper/20">
              {vision.map((v) => (
                <div key={v.name} className="grid gap-x-6 gap-y-1 border-b border-paper/20 py-4 sm:grid-cols-[8.5rem_1fr]">
                  <dt className="font-display text-lg font-semibold">{v.name}</dt>
                  <dd className="text-paper/75">{v.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* Overview */}
      <section>
        <Container className="grid gap-x-16 gap-y-8 py-16 sm:py-20 lg:grid-cols-[0.8fr_1.4fr] lg:py-24">
          <div>
            <Kicker>Company overview</Kicker>
            <h2 className="mt-5 text-[clamp(2rem,3.8vw,3rem)] font-semibold leading-[1.05] tracking-[-0.03em]">The facts.</h2>
          </div>
          <dl className="border-t border-ink/15">
            {overview.map((o) => (
              <div key={o.term} className="grid grid-cols-[9rem_1fr] gap-x-6 border-b border-ink/15 py-4 sm:grid-cols-[12rem_1fr]">
                <dt className="text-ink-soft">{o.term}</dt>
                <dd className="font-semibold">{o.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Divisions */}
      <section className="bg-paper-deep">
        <Container className="py-16 sm:py-20 lg:py-24">
          <div className="max-w-2xl">
            <Kicker>Working divisions</Kicker>
            <h2 className="mt-5 text-[clamp(2rem,3.8vw,3rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
              Four divisions keep the departments moving.
            </h2>
          </div>
          <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {divisions.map((d, i) => (
              <li key={d.name} className="border-t-2 border-ink pt-5">
                <span className="font-display text-sm font-semibold text-rose">0{i + 1}</span>
                <h3 className="mt-2 text-2xl font-semibold leading-tight tracking-[-0.02em]">{d.name}</h3>
                <p className="mt-3 text-[0.98rem] text-ink-soft">{d.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-14 flex flex-wrap gap-4">
            <Button href="/services">See our services</Button>
            <Button href="/contact" variant="outline">
              Get in touch
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
