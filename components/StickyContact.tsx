import { site, wa } from "@/lib/site";
import { ChatIcon, PhoneIcon } from "./ui";

/** Call and WhatsApp, always within thumb reach on phones. */
export function StickyContact() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 px-4 py-3 backdrop-blur-md md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
        <a
          href={`tel:${site.phones[0].tel}`}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/25 py-3 text-[0.95rem] font-semibold leading-none text-ink"
        >
          <PhoneIcon />
          Call
        </a>
        <a
          href={wa.quote}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-ink py-3 text-[0.95rem] font-semibold leading-none text-paper"
        >
          <ChatIcon />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
