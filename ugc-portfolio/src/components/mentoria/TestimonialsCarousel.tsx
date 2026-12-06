"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Testimonial = { name: string; context: string; highlight: string; text: string };

// Depoimentos um de cada vez, com setinhas dos lados e bolinhas embaixo.
// No celular também dá pra arrastar com o dedo. Na última, a seta volta pra primeira.
export function TestimonialsCarousel({ items, serifClass }: { items: Testimonial[]; serifClass: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => setCurrent(Math.round(el.scrollLeft / el.clientWidth));
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  function go(index: number) {
    const el = track.current;
    if (!el) return;
    const next = (index + items.length) % items.length;
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
  }

  const arrow =
    "absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#E7A9B4] text-[#1A0A0F] shadow-lg transition hover:scale-105 md:h-14 md:w-14";

  return (
    <div className="relative mt-8 md:mx-auto md:mt-10 md:max-w-3xl">
      <div
        ref={track}
        className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-roledescription="carrossel"
      >
        {items.map((t, i) => (
          <figure
            key={t.name}
            className="w-full flex-none snap-center rounded-2xl bg-[#F3E6DD] px-8 py-7 text-[#1A0A0F] md:px-16 md:py-12"
            aria-label={`Depoimento ${i + 1} de ${items.length}`}
          >
            <p className={`${serifClass} text-2xl leading-snug text-[#7A1F33] md:text-3xl`}>“{t.highlight}”</p>
            <p className="mt-4 text-sm leading-relaxed text-[#1A0A0F]/75 md:text-base">{t.text}</p>
            <figcaption className="mt-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#1A0A0F]/60">
              {t.name} · {t.context}
            </figcaption>
          </figure>
        ))}
      </div>

      {items.length > 1 && (
        <>
          <button type="button" aria-label="Depoimento anterior" onClick={() => go(current - 1)} className={`${arrow} -left-4 md:-left-7`}>
            <ChevronLeft className="h-5 w-5 md:h-6 md:w-6" />
          </button>
          <button type="button" aria-label="Próximo depoimento" onClick={() => go(current + 1)} className={`${arrow} -right-4 md:-right-7`}>
            <ChevronRight className="h-5 w-5 md:h-6 md:w-6" />
          </button>
          <div className="mt-5 flex items-center justify-center gap-2">
            {items.map((t, i) => (
              <button
                key={t.name}
                type="button"
                aria-label={`Ver depoimento de ${t.name}`}
                onClick={() => go(i)}
                className={`h-2 rounded-full transition-all ${i === current ? "w-6 bg-[#E7A9B4]" : "w-2 bg-[#F3E6DD]/30"}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
