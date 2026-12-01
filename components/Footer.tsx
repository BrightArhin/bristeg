import Image from "next/image";
import Link from "next/link";
import { nav, services, site } from "@/lib/site";
import { FooterCta } from "./FooterCta";
import { Container } from "./ui";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div aria-hidden="true" className="slant dots pointer-events-none absolute -right-20 top-0 h-full w-[30rem] text-paper/[0.07]" />

      <Container className="relative">
        <FooterCta />

        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Image src="/logo-white.png" alt="Bristeg Medicals" width={755} height={263} className="h-11 w-auto" />
            <p className="mt-5 font-display text-lg font-semibold tracking-[-0.01em]">{site.tagline}</p>
            <p className="mt-2 max-w-xs text-[0.95rem] text-paper/65">
              Supply, installation, screening, courier and IT for healthcare facilities, from one team in Accra.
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
              <p>
                <Link href="/contact" className="hover:text-white hover:underline hover:underline-offset-4">
                  Contact details
                </Link>
              </p>
            </address>
          </div>
        </div>

        <div className="border-t border-paper/15 py-6 text-sm text-paper/50">
          <p>© {site.legalName}. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}
