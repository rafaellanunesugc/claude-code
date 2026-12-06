"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { Star } from "@/components/ui/Star";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import type { ContentCategory, PortfolioVideo } from "@/lib/data/placeholders";
import type { Translations } from "@/lib/i18n/translations";

const ALL_CATEGORIES = "todos";

export function Portfolio({
  t,
  videos,
}: {
  t: Translations["portfolio"];
  videos: PortfolioVideo[];
}) {
  const [category, setCategory] = useState<string>(ALL_CATEGORIES);

  const categories = [
    { key: ALL_CATEGORIES, label: t.filters.todos },
    { key: "influenciadora" as ContentCategory, label: t.filters.influenciadora },
    { key: "ugc" as ContentCategory, label: t.filters.ugc },
  ];

  const videosInCategory = useMemo(
    () =>
      category === ALL_CATEGORIES
        ? videos
        : videos.filter((video) => video.category === category),
    [videos, category]
  );

  const rows = useMemo(() => {
    const order: string[] = [];
    const groups = new Map<string, PortfolioVideo[]>();
    for (const video of videosInCategory) {
      if (!groups.has(video.niche)) {
        groups.set(video.niche, []);
        order.push(video.niche);
      }
      groups.get(video.niche)!.push(video);
    }
    return order.map((niche) => ({ niche, items: groups.get(niche)! }));
  }, [videosInCategory]);

  return (
    <section id="portfolio" className="bg-cream py-16">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="flex items-center gap-2 text-2xl font-bold text-ink-900 md:text-3xl">
          <Star className="h-5 w-5 flex-none text-brand-500 md:h-6 md:w-6" />
          {t.title}
        </h2>
        <p className="mt-2 max-w-2xl text-ink-700">{t.subtitle}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              key={item.key}
              onClick={() => setCategory(item.key)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-semibold transition",
                category === item.key
                  ? "border-brand-600 bg-brand-600 text-white"
                  : "border-ink-900/15 bg-white text-ink-900 hover:bg-ink-900/5"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="mt-8 space-y-8">
          {rows.map((row) => (
            <div key={row.niche}>
              <div className="flex items-baseline gap-2">
                <h3 className="text-sm font-bold uppercase tracking-wide text-ink-900">
                  {row.niche}
                </h3>
                <span className="text-xs font-medium text-ink-700/50">
                  {String(row.items.length).padStart(2, "0")}
                </span>
              </div>
              <div className="mt-3 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {row.items.map((video) => (
                  <div key={video.id} className="w-44 flex-none snap-start sm:w-56">
                    <VideoPlayer
                      video={video}
                      title={video.title ?? t.videoTitles[video.id] ?? video.id}
                      formatLabel={video.format ?? video.niche}
                      categoryLabel={t.filters[video.category]}
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
