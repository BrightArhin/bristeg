import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyContact } from "@/components/StickyContact";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Bristeg Medicals — Medical equipment, screening and hospital services in Accra",
    template: "%s — Bristeg Medicals",
  },
  description:
    "Bristeg Medicals Ltd supplies medical equipment and disposables, installs and maintains it, and runs medical screening, courier and IT services for healthcare facilities in Ghana.",
  openGraph: {
    title: "Bristeg Medicals",
    description:
      "A total hospital solution from Accra: equipment supply, installation and repair, medical screening, courier and IT services.",
    type: "website",
    locale: "en_GH",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bricolage.variable} ${figtree.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col pb-[4.25rem] md:pb-0">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <StickyContact />
      </body>
    </html>
  );
}
