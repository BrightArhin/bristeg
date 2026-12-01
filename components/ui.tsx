import Link from "next/link";
import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[76rem] px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={`size-4 shrink-0 ${className}`} fill="none">
      <path d="M4 10h11m-4.5-4.5L15 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "light";
  external?: boolean;
  className?: string;
};

const variants = {
  solid: "bg-ink text-paper hover:bg-brand-deep",
  outline: "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-paper",
  light: "bg-paper text-ink hover:bg-white",
};

export function ChatIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`size-[1.15rem] shrink-0 ${className}`} fill="none">
      <path
        d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PhoneIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`size-[1.05rem] shrink-0 ${className}`} fill="none">
      <path
        d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Button({ href, children, variant = "solid", external, className = "" }: ButtonProps) {
  const cls = `group inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-[0.95rem] font-semibold leading-none transition-colors duration-200 ${variants[variant]} ${className}`;
  const isChat = href.includes("wa.me");
  const isCall = href.startsWith("tel:");
  const inner = (
    <>
      {isChat ? <ChatIcon /> : isCall ? <PhoneIcon /> : null}
      {children}
      {isChat || isCall ? null : <Arrow className="transition-transform duration-200 group-hover:translate-x-0.5" />}
    </>
  );
  if (external || href.startsWith("tel:") || href.startsWith("http")) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

export function TextLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 font-semibold text-ink underline decoration-rose decoration-2 underline-offset-[6px] transition-colors hover:text-brand-deep ${className}`}
    >
      {children}
      <Arrow className="transition-transform duration-200 group-hover:translate-x-0.5" />
    </Link>
  );
}

/** Small label that sits above a heading. */
export function Kicker({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`flex items-center gap-2.5 text-sm font-semibold text-brand-deep ${className}`}>
      <span aria-hidden="true" className="inline-block h-2.5 w-4 -skew-x-[18deg] bg-rose" />
      {children}
    </p>
  );
}

export function PageHero({
  kicker,
  title,
  lead,
  children,
}: {
  kicker: string;
  title: ReactNode;
  lead: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div aria-hidden="true" className="pointer-events-none absolute -right-28 top-0 hidden h-full w-[26rem] xl:block">
        <div className="slant absolute inset-0 bg-mist" />
        <div className="slant dots absolute inset-0 text-brand/25" />
      </div>
      <Container className="relative py-16 sm:py-20 lg:py-24">
        <div className="max-w-3xl">
          <Kicker className="rise">{kicker}</Kicker>
          <h1 className="rise mt-5 text-[clamp(2.4rem,5.4vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.03em]" style={{ animationDelay: "60ms" }}>
            {title}
          </h1>
          <p className="rise mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl" style={{ animationDelay: "120ms" }}>
            {lead}
          </p>
          {children ? (
            <div className="rise mt-9 flex flex-wrap items-center gap-4" style={{ animationDelay: "180ms" }}>
              {children}
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}

export function Check() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="mt-[0.3rem] size-4 shrink-0 text-rose" fill="none">
      <path d="M4 10.5l4 4 8-9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
