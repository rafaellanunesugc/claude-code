import type { ReactNode } from "react";
import { Playfair_Display } from "next/font/google";
import { ArrowUpRight } from "lucide-react";

// Peças do visual "Premium noite", usadas na /mentoria e na /consultoria:
// fundo vinho quase preto, creme e rosé, títulos com toque em serifa itálica.
export const serif = Playfair_Display({ subsets: ["latin"], style: ["italic"], weight: ["400", "500"] });

export const bg = "bg-[#1A0A0F]";
export const card = "rounded-2xl border border-[#F3E6DD]/10 bg-[#F3E6DD]/[0.04]";
// Largura do conteúdo: estreita no celular, larga no computador.
export const wrap = "mx-auto max-w-md px-5 md:max-w-6xl md:px-10";
export const section = "pt-16 md:pt-28";
export const ctaClass = "rounded-full bg-[#E7A9B4] px-6 py-4 text-[#1A0A0F]";

export function Label({ children }: { children: ReactNode }) {
  return <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#E7A9B4] md:text-xs">{children}</p>;
}

export function Title({ main, accent }: { main: string; accent?: string }) {
  return (
    <h2 className="mt-4 font-display text-[2.1rem] font-semibold leading-[1.05] tracking-tight text-[#F3E6DD] md:text-5xl">
      {main} {accent && <span className={`${serif.className} font-normal text-[#E7A9B4]`}>{accent}</span>}
    </h2>
  );
}

export function Accent({ children }: { children: ReactNode }) {
  return <span className={`${serif.className} font-normal text-[#E7A9B4]`}>{children}</span>;
}

export function LinkButton({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center justify-center gap-3 font-semibold transition hover:opacity-90 ${className}`}>
      {children} <ArrowUpRight className="h-4 w-4" />
    </a>
  );
}

export function FaqList({ items, itemClass, answerClass }: { items: { question: string; answer: string }[]; itemClass: string; answerClass: string }) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <details key={item.question} className={`group ${itemClass}`}>
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-bold">
            {item.question}
            <span className="text-xl leading-none transition group-open:rotate-45">+</span>
          </summary>
          <p className={`mt-3 leading-relaxed ${answerClass}`}>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
