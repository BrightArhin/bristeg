import type { Metadata } from "next";
import { Button, Container, Kicker, PageHero } from "@/components/ui";
import { wa } from "@/lib/site";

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
            <p className="font-semibold text-ink">Our most vital asset is our customers.</p>
          </div>
        </Container>
      </section>

      {/* Mission and vision */}
      <section className="bg-paper-deep">
        <Container className="grid gap-x-16 gap-y-14 py-16 sm:py-20 lg:grid-cols-2 lg:py-24">
          <div>
            <Kicker>Mission</Kicker>
            <p className="mt-6 font-display text-[clamp(1.6rem,2.8vw,2.25rem)] font-semibold leading-[1.15] tracking-[-0.025em]">
              To serve our clients in today&rsquo;s healthcare industry and offer them the best, without compromise, by constantly providing
              competitive products and solutions that fit each client&rsquo;s unique needs.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="/services">See our services</Button>
              <Button href={wa.hello} variant="outline">
                Message us
              </Button>
            </div>
          </div>
          <div>
            <Kicker>Vision</Kicker>
            <dl className="mt-6 border-t border-ink/15">
              {vision.map((v) => (
                <div key={v.name} className="grid gap-x-6 gap-y-1 border-b border-ink/15 py-4 sm:grid-cols-[8.5rem_1fr]">
                  <dt className="font-display text-lg font-semibold">{v.name}</dt>
                  <dd className="text-ink-soft">{v.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>
    </>
  );
}
