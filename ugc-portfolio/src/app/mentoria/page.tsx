import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow, Headline, SolidButton, THEMES, pad, themeStyle } from "@/components/links/editorial";
import { LINKS_PROFILE, MENTORIA } from "@/lib/data/links";
import { MENTORIA_PAGE } from "@/lib/data/mentoria";

export const metadata: Metadata = {
  title: "Mentoria | Rafa Nunes",
  description:
    "Mentoria individual com a Rafa Nunes: 30 dias e 4 encontros para transformar conteúdo em profissão. +15 alunas mentoradas.",
  alternates: { canonical: "/mentoria" },
};

// Página da mentoria, nas duas cores da mentoria (bordô escuro + off-white).
// Os textos ficam em src/lib/data/mentoria.ts e em MENTORIA (links.ts).
export default function MentoriaPage() {
  return (
    <main className="min-h-screen bg-duo-off font-sans text-duo" style={themeStyle(THEMES.bordo)}>
      <div className="mx-auto max-w-md px-5">
        <header className="flex items-center justify-between gap-4 border-b border-duo/20 py-6">
          <a href="/">
            <p className="font-name text-2xl font-extrabold uppercase leading-none tracking-tight">{LINKS_PROFILE.name}</p>
            <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-duo/80">Mentoria individual</p>
          </a>
          <a
            href={MENTORIA.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-none items-center gap-3 bg-duo px-4 py-3 text-xs font-semibold text-duo-off"
          >
            Quero minha vaga <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </header>

        {/* Abertura */}
        <section className="py-10">
          <Eyebrow>{MENTORIA.tag}</Eyebrow>
          <Headline>{MENTORIA.slogan}</Headline>
          <p className="mt-8 text-lg leading-relaxed text-duo/80">{MENTORIA.pitch}</p>
          <div className="mt-8">
            <SolidButton href={MENTORIA.href}>{MENTORIA.cta}</SolidButton>
          </div>
          <div className="mt-10 grid grid-cols-2 border-y border-duo/20">
            {MENTORIA.proof.map((item, i) => (
              <div key={item.label} className={`py-5 ${i > 0 ? "border-l border-duo/20 pl-4" : ""}`}>
                <p className="font-name text-4xl font-extrabold">{item.value}</p>
                <p className="mt-1 text-sm text-duo/70">{item.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Pra quem é */}
        <section className="py-10">
          <Eyebrow>Pra quem é</Eyebrow>
          <Headline>É pra você se...</Headline>
          <ul className="mt-8 border-t border-duo/20">
            {MENTORIA_PAGE.forYou.map((item, i) => (
              <li key={item} className="flex gap-4 border-b border-duo/20 py-4">
                <span className="pt-0.5 text-sm text-duo/60">{pad(i + 1)}</span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Como funciona */}
        <section className="py-10">
          <Eyebrow>Como funciona</Eyebrow>
          <Headline>4 encontros em 30 dias.</Headline>
          <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8">
            {MENTORIA.steps.map((step, i) => (
              <div key={step.title}>
                <p className="text-sm text-duo/60">
                  {pad(i + 1)} / Encontro {i + 1}
                </p>
                <h3 className="mt-3 font-name text-xl font-extrabold leading-tight">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-duo/75">{step.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 border-l-2 border-duo pl-4 leading-relaxed text-duo/80">{MENTORIA.bonus}</p>
        </section>

        {/* Você sai com */}
        <section className="py-10">
          <Eyebrow>Depois dos 30 dias</Eyebrow>
          <Headline>Você sai com tudo pronto.</Headline>
          <div className="mt-8 border-t border-duo/20">
            {MENTORIA_PAGE.outcomes.map((item) => (
              <div key={item.title} className="border-b border-duo/20 py-5">
                <h3 className="font-name text-xl font-extrabold">{item.title}</h3>
                <p className="mt-1 leading-relaxed text-duo/75">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Quem vai te acompanhar */}
        <section className="py-10">
          <Eyebrow>Quem vai te acompanhar</Eyebrow>
          <Headline>Prazer, eu sou a Rafa.</Headline>
          <div className="mt-8 space-y-4 text-lg leading-relaxed text-duo/80">
            {MENTORIA_PAGE.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="mt-8 border-t border-duo/20">
            {MENTORIA_PAGE.results.map((r) => (
              <div key={r.label} className="flex items-baseline gap-4 border-b border-duo/20 py-4">
                <p className="w-32 flex-none font-name text-3xl font-extrabold">{r.value}</p>
                <p className="text-sm text-duo/75">{r.label}</p>
              </div>
            ))}
          </div>
          <a href="/portfolio" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4">
            Ver meu portfólio <ArrowUpRight className="h-4 w-4" />
          </a>
        </section>
      </div>

      {/* Depoimentos */}
      <section className="bg-duo py-14 text-duo-off">
        <div className="mx-auto max-w-md px-5">
          <Eyebrow light>Feedback das alunas</Eyebrow>
          <Headline light>Quem já aprendeu comigo.</Headline>
          <div className="mt-10 space-y-10">
            {MENTORIA_PAGE.testimonials.map((t) => (
              <figure key={t.name} className="border-t border-duo-off/25 pt-6">
                <blockquote>
                  <p className="font-name text-2xl font-extrabold leading-tight">“{t.highlight}”</p>
                  <p className="mt-4 leading-relaxed text-duo-off/80">{t.text}</p>
                </blockquote>
                <figcaption className="mt-5 text-xs font-semibold uppercase tracking-[0.25em] text-duo-off/70">
                  {t.name} · {t.context}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-md px-5">
        {/* Investimento */}
        <section className="py-12">
          <div className="border border-duo/25 p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-duo/70">Investimento</p>
            <p className="mt-3 font-name text-5xl font-extrabold">{MENTORIA.price}</p>
            <p className="mt-2 text-sm text-duo/70">{MENTORIA.priceNote}</p>
            <ul className="mt-6 border-t border-duo/20">
              {MENTORIA_PAGE.includes.map((item) => (
                <li key={item} className="border-b border-duo/20 py-3 text-sm">
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <SolidButton href={MENTORIA.href}>{MENTORIA.cta}</SolidButton>
            </div>
            <p className="mt-3 text-xs text-duo/60">Vagas limitadas. Você fala direto comigo no WhatsApp.</p>
          </div>
        </section>

        {/* Perguntas frequentes */}
        <section className="pb-12">
          <Eyebrow>Dúvidas frequentes</Eyebrow>
          <Headline>Antes de decidir.</Headline>
          <div className="mt-8 border-t border-duo/20">
            {MENTORIA_PAGE.faq.map((item) => (
              <details key={item.question} className="group border-b border-duo/20 py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-bold">
                  {item.question}
                  <span className="text-xl leading-none transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 leading-relaxed text-duo/75">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>

      <section className="bg-duo py-14 text-duo-off">
        <div className="mx-auto max-w-md px-5">
          <Eyebrow light>Ainda com dúvida?</Eyebrow>
          <Headline light>Me chama e a gente conversa.</Headline>
          <p className="mt-5 leading-relaxed text-duo-off/80">
            Me conta onde você está hoje e eu te digo se a mentoria faz sentido pra você agora.
          </p>
          <div className="mt-8">
            <SolidButton href={MENTORIA.href} light>
              {MENTORIA.cta}
            </SolidButton>
          </div>
        </div>
      </section>

      <footer className="mx-auto max-w-md px-5 py-8 text-xs uppercase tracking-[0.25em] text-duo/60">
        <a href="/" className="underline underline-offset-4">
          Voltar pro link da bio
        </a>
      </footer>
    </main>
  );
}
