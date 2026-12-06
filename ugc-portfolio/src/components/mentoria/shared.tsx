import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { MENTORIA_PAGE } from "@/lib/data/mentoria";

export const M = MENTORIA_PAGE;

export function pad(n: number) {
  return String(n).padStart(2, "0");
}

export function Cta({ className, children = M.cta }: { className: string; children?: ReactNode }) {
  return (
    <a href={M.ctaHref} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center justify-center gap-3 font-semibold transition hover:opacity-90 ${className}`}>
      {children} <ArrowUpRight className="h-4 w-4" />
    </a>
  );
}

export function Faq({ itemClass, answerClass }: { itemClass: string; answerClass: string }) {
  return (
    <div>
      {M.faq.map((item) => (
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
