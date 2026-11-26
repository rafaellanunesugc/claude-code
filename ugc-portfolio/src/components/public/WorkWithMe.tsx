import Image from "next/image";
import {
  Calendar,
  Lightbulb,
  MapPin,
  Megaphone,
  MessageCircle,
  Play,
  ShoppingBag,
  Users,
  Video,
} from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/data/placeholders";
import type { Translations } from "@/lib/i18n/translations";

const ICONS = [
  Megaphone,
  Play,
  Users,
  Lightbulb,
  MessageCircle,
  MapPin,
  ShoppingBag,
  Video,
  Calendar,
];

export function WorkWithMe({ t }: { t: Translations["work"] }) {
  return (
    <section id="trabalhar-comigo" className="bg-cream py-16">
      <div className="mx-auto max-w-3xl px-5">
        <div className="relative overflow-hidden rounded-2xl">
          <Image
            src="/images/foto-principal.jpg"
            alt=""
            width={1200}
            height={900}
            className="h-64 w-full object-cover sm:h-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/70 to-ink-900/20" />
          <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wide text-cream/80">
              {t.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold leading-tight text-cream md:text-4xl">
              {t.formats.length} <em className="text-brand-200">{t.titleSuffix}</em>
            </h2>
            <p className="mt-2 max-w-md text-sm text-cream/85">{t.scrollHint}</p>
          </div>
        </div>
        <p className="mt-3 text-center text-sm text-ink-700/70">{t.localNote}</p>

        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t.mentoria.whatsappMessage)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-6 block overflow-hidden rounded-2xl bg-wine-900 p-6 transition hover:-translate-y-0.5 sm:p-8"
        >
          <span className="inline-block rounded-full bg-wine-500 px-3 py-1 text-xs font-bold uppercase tracking-wide text-cream">
            {t.mentoria.tag}
          </span>
          <h3 className="mt-3 text-xl font-bold text-cream md:text-2xl">{t.mentoria.title}</h3>
          <p className="mt-2 max-w-2xl text-cream/85">{t.mentoria.description}</p>
          <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-cream px-5 py-3 text-sm font-semibold text-wine-900">
            {t.mentoria.cta} · {t.mentoria.price}
          </span>
        </a>

        <div className="mt-8 space-y-4">
          {t.formats.map((format, index) => {
            const Icon = ICONS[index % ICONS.length];
            const message = encodeURIComponent(
              `Olá Rafa! Quero saber mais sobre: ${format.title}`
            );
            const tilt = index % 2 === 0 ? "-rotate-1" : "rotate-1";
            return (
              <div
                key={format.title}
                className={`relative rounded-2xl border border-ink-900/10 bg-white p-5 shadow-soft transition hover:-translate-y-0.5 hover:rotate-0 sm:p-6 ${tilt}`}
              >
                <span className="absolute -top-2 left-6 h-4 w-4 rounded-full border-2 border-cream bg-brand-600 shadow" />
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-brand-600 text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-bold text-ink-900">{format.title}</h3>
                      <span className="flex-none rounded-full bg-brand-50 px-2 py-0.5 text-xs font-bold text-brand-700">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-ink-700">{format.description}</p>
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 rounded-full border border-ink-900/15 px-4 py-2 text-xs font-semibold text-ink-900 transition hover:border-brand-500 hover:text-brand-700"
                    >
                      <MessageCircle className="h-4 w-4" />
                      {t.ctaLabel}
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 grid gap-4 rounded-2xl border border-ink-900/10 bg-white p-6 shadow-soft sm:grid-cols-3">
          <div>
            <p className="text-xs font-semibold uppercase text-ink-700/60">
              {t.deliveryLabels.prazoPadrao}
            </p>
            <p className="mt-1 text-sm text-ink-900">{t.delivery.prazoPadrao}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase text-ink-700/60">
              {t.deliveryLabels.prazoExpress}
            </p>
            <p className="mt-1 text-sm text-ink-900">{t.delivery.prazoExpress}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase text-ink-700/60">
              {t.deliveryLabels.nota}
            </p>
            <p className="mt-1 text-sm text-ink-900">{t.delivery.emiteNota}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
