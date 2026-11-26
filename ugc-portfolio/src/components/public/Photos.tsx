import Image from "next/image";
import { PORTFOLIO_PHOTOS } from "@/lib/data/placeholders";
import { Star } from "@/components/ui/Star";
import type { Translations } from "@/lib/i18n/translations";

export function Photos({ t }: { t: Translations["photos"] }) {
  if (PORTFOLIO_PHOTOS.length === 0) return null;

  return (
    <section id="fotos" className="bg-cream py-16">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="flex items-center gap-2 text-2xl font-bold text-ink-900 md:text-3xl">
          <Star className="h-5 w-5 flex-none text-brand-500 md:h-6 md:w-6" />
          {t.title}
        </h2>
        <p className="mt-2 max-w-2xl text-ink-700">{t.subtitle}</p>

        <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {PORTFOLIO_PHOTOS.map((photo) => (
            <div
              key={photo.src}
              className="relative aspect-[4/5] w-40 flex-none snap-start overflow-hidden rounded-2xl border border-ink-900/10 shadow-soft sm:w-52"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 40vw, 25vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
