import type { Metadata } from "next";
import localFont from "next/font/local";
import { ContratarFlow } from "@/components/contratar/ContratarFlow";

export const metadata: Metadata = {
  title: "Contratar a Rafa | Rafa Nunes",
  description:
    "Responda 4 perguntas rápidas, veja trabalhos parecidos que a Rafa já fez e mande o briefing pronto no WhatsApp.",
  alternates: { canonical: "/contratar" },
};

// Fontes do design "Contratar Rafa" (DM Sans + DM Mono), só nesta página.
const dmSans = localFont({
  src: [
    { path: "../../fonts/dm-sans/DMSans-400.woff2", weight: "400", style: "normal" },
    { path: "../../fonts/dm-sans/DMSans-500.woff2", weight: "500", style: "normal" },
    { path: "../../fonts/dm-sans/DMSans-600.woff2", weight: "600", style: "normal" },
    { path: "../../fonts/dm-sans/DMSans-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-dm-sans",
});
const dmMono = localFont({
  src: [
    { path: "../../fonts/dm-mono/DMMono-400.woff2", weight: "400", style: "normal" },
    { path: "../../fonts/dm-mono/DMMono-500.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-dm-mono",
});

export default function ContratarPage() {
  return (
    <div className={`${dmSans.variable} ${dmMono.variable}`}>
      <ContratarFlow />
    </div>
  );
}
