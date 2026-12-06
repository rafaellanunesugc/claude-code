"use client";

import { useState } from "react";
import Image from "next/image";
import type { Translations } from "@/lib/i18n/translations";

export function Feedbacks({ t }: { t: Translations["feedbacks"] }) {
  const [index, setIndex] = useState(0);
  const total = t.items.length;
  const item = t.items[index];

  function goTo(next: number) {
    setIndex(((next % total) + total) % total);
  }

  return (
    <section id="feedbacks" className="bg-cream py-16">
      <div className="mx-auto max-w-4xl px-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">
          {t.eyebrow}
        </p>
        <h2 className="mt-2 text-2xl font-bold text-ink-900 md:text-3xl">{t.title}</h2>
        <p className="mt-2 max-w-lg text-ink-700">{t.subtitle}</p>

        <div className="mt-10 flex items-center justify-between gap-4">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-brand-600">
            {item.category}
          </span>
          <div className="flex flex-none gap-2">
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              aria-label="Anterior"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-900/15 bg-white text-ink-900 transition hover:bg-ink-900/5"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              aria-label="Próximo"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-900/15 bg-white text-ink-900 transition hover:bg-ink-900/5"
            >
              →
            </button>
          </div>
        </div>

        <div className="relative mt-4">
          <div className="absolute inset-x-3 -bottom-3 h-full rounded-2xl bg-brand-100" />
          <div className="absolute inset-x-1.5 -bottom-1.5 h-full rounded-2xl bg-white shadow-sm" />
          <div className="relative grid gap-6 rounded-2xl border border-ink-900/10 bg-white p-6 sm:p-8 md:grid-cols-[1fr_auto]">
            <div className={item.image ? "grid gap-6 sm:grid-cols-[0.6fr_1fr]" : undefined}>
              {item.image && (
                <div className="relative aspect-[9/13] w-full overflow-hidden rounded-xl">
                  <Image
                    src={item.image}
                    alt={item.name ?? item.category}
                    fill
                    sizes="(max-width: 640px) 100vw, 30vw"
                    className="object-cover"
                  />
                </div>
              )}
              <p className="text-lg leading-relaxed text-ink-800">{item.caption}</p>
            </div>
          </div>
        </div>

        <div className="relative mt-6 flex items-center gap-3 border-t border-ink-900/10 pt-4">
          <div className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-cream">
            {(item.name ?? "R").charAt(0)}
          </div>
          <div>
            {item.name && <p className="text-sm font-semibold text-ink-900">{item.name}</p>}
            {item.meta && <p className="text-xs text-ink-700/60">{item.meta}</p>}
          </div>
          <span className="ml-auto text-sm font-medium text-ink-700/50">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>
      </div>
    </section>
  );
}
