"use client";

import { useState, type FormEvent } from "react";
import { waLink } from "@/lib/site";
import { Arrow } from "./ui";

const topics = [
  "Equipment or consumables",
  "Installation or repair",
  "Medical screening",
  "Medical courier",
  "IT or software",
  "Something else",
];

const field =
  "mt-2 block w-full rounded-xl border border-ink/20 bg-white px-4 py-3 text-base text-ink placeholder:text-ink-soft/60 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25";

export function EnquiryForm() {
  const [name, setName] = useState("");
  const [facility, setFacility] = useState("");
  const [topic, setTopic] = useState(topics[0]);
  const [details, setDetails] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const lines = [
      "Hello Bristeg Medicals,",
      "",
      `Name: ${name.trim()}`,
      facility.trim() ? `Facility: ${facility.trim()}` : null,
      `Enquiry: ${topic}`,
      "",
      details.trim(),
    ].filter((l) => l !== null);
    window.open(waLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} className="rounded-3xl border border-line bg-paper-deep p-6 sm:p-9">
      <h2 className="text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">Send an enquiry</h2>
      <p className="mt-2 text-[0.95rem] text-ink-soft">
        This opens WhatsApp with your message filled in. Nothing is sent until you press send there.
      </p>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold">
          Your name
          <input className={field} value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" placeholder="Ama Mensah" />
        </label>
        <label className="block text-sm font-semibold">
          Facility or organisation <span className="font-normal text-ink-soft">(optional)</span>
          <input
            className={field}
            value={facility}
            onChange={(e) => setFacility(e.target.value)}
            autoComplete="organization"
            placeholder="Clinic, hospital, laboratory…"
          />
        </label>
        <label className="block text-sm font-semibold sm:col-span-2">
          What do you need?
          <select className={field} value={topic} onChange={(e) => setTopic(e.target.value)}>
            {topics.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-semibold sm:col-span-2">
          Details
          <textarea
            className={`${field} min-h-36 resize-y`}
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            required
            placeholder="Items and quantities, the equipment that needs attention, or the date and place for a screening."
          />
        </label>
      </div>

      <button
        type="submit"
        className="group mt-7 inline-flex items-center justify-center gap-2.5 rounded-full bg-ink px-6 py-3.5 text-[0.95rem] font-semibold leading-none text-paper transition-colors hover:bg-brand-deep"
      >
        Continue in WhatsApp
        <Arrow className="transition-transform duration-200 group-hover:translate-x-0.5" />
      </button>
    </form>
  );
}
