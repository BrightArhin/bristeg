"use client";

import { usePathname } from "next/navigation";
import { site, wa } from "@/lib/site";
import { Button } from "./ui";

/** Closing call to action. Left off the Contact page, which already is one. */
export function FooterCta() {
  const pathname = usePathname();
  if (pathname === "/contact") return null;

  return (
    <div className="grid gap-10 border-b border-paper/15 py-16 sm:py-20 lg:grid-cols-[1.3fr_1fr] lg:items-end">
      <div>
        <h2 className="max-w-xl text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.04] tracking-[-0.03em]">
          Send us your list. We&rsquo;ll send back a quote.
        </h2>
        <p className="mt-5 max-w-lg text-lg text-paper/70">
          One item, a full equipment list or a date for a screening day. Message it on WhatsApp, or call and tell us what you need.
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
        <Button href={wa.quote} variant="light">
          Get a quote on WhatsApp
        </Button>
      </div>
    </div>
  );
}
