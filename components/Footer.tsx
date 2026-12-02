import Image from "next/image";
import Link from "next/link";
import { nav, services, site, waLink } from "@/lib/site";
import { Button, Container } from "./ui";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div aria-hidden="true" className="slant dots pointer-events-none absolute -right-20 top-0 h-full w-[30rem] text-paper/[0.07]" />

      <Container className="relative">
        <div className="grid gap-10 border-b border-paper/15 py-16 sm:py-20 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <h2 className="max-w-xl text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.04] tracking-[-0.03em]">
              Tell us what your facility needs.
            </h2>
            <p className="mt-5 max-w-lg text-lg text-paper/70">
              A price for a single item, a full equipment list or a screening day for your organisation. Call us and we will take it from there.
            </p>
          </div>
          <div className="flex flex-col gap-5 lg:items-end">
            <ul className="space-y-1 lg:text-right">
              {site.phones.map((p) => (
                <li key={p.tel}>
                  <a href={`tel:${p.tel}`} className="font-display text-2xl font-semibold tracking-tight underline-offset-4 hover:underline sm:text-3xl">
                    {p.display}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <Button href={waLink("Hello Bristeg Medicals, I would like to make an enquiry.")} variant="light">
                Message on WhatsApp
              </Button>
            </div>
          </div>
        </div>

        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Image src="/logo-white.png" alt="Bristeg Medicals" width={755} height={263} className="h-11 w-auto" />
            <p className="mt-5 max-w-xs text-[0.95rem] text-paper/65">
              A total hospital solution: supply, installation, screening, courier and IT, from one coordinated company in Accra.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-paper/50">Company</h3>
            <ul className="mt-4 space-y-2.5 text-[0.95rem]">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-paper/85 hover:text-white hover:underline hover:underline-offset-4">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-paper/50">Services</h3>
            <ul className="mt-4 space-y-2.5 text-[0.95rem]">
              {services.map((s) => (
                <li key={s.key}>
                  <Link href={`/services#${s.key}`} className="text-paper/85 hover:text-white hover:underline hover:underline-offset-4">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-paper/50">Find us</h3>
            <address className="mt-4 space-y-2.5 text-[0.95rem] not-italic text-paper/85">
              <p>{site.legalName}</p>
              <p>{site.location}</p>
              {site.phones.map((p) => (
                <p key={p.tel}>
                  <a href={`tel:${p.tel}`} className="hover:text-white hover:underline hover:underline-offset-4">
                    {p.display}
                  </a>
                </p>
              ))}
            </address>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-paper/15 py-6 text-sm text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {site.legalName}. All rights reserved.</p>
          <p>Medical equipment supplies · {site.location}</p>
        </div>
      </Container>
    </footer>
  );
}
