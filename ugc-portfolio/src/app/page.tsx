import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { CouponCard } from "@/components/links/CouponCard";
import { MentoriaContent } from "@/components/links/MentoriaContent";
import {
  CONTACT_HREF,
  Eyebrow,
  Headline,
  IndexRow,
  SolidButton,
  THEMES,
  linkProps,
  pad,
  themeStyle,
} from "@/components/links/editorial";
import {
  COUPONS,
  LINKS_PROFILE,
  LINKS_SOCIALS,
  SETUP_INTRO,
  SETUP_ITEMS,
  whatsappLink,
  CRIA_HREF,
} from "@/lib/data/links";

export const metadata: Metadata = {
  title: "Rafa Nunes | UGC Creator",
  description:
    "UGC Creator, influenciadora e mentora de creators. +80 marcas atendidas e +15 alunas. Portfólio, mentoria individual, cupons de desconto e contato para parcerias.",
  alternates: { canonical: "/" },
  // Prévia ao mandar o link (WhatsApp, Instagram etc.). A imagem vem de app/opengraph-image.png.
  openGraph: {
    title: "Rafa Nunes | UGC Creator",
    description: "Portfólio, mentoria, cupons e contato: tudo num link só.",
    siteName: "Rafa Nunes",
    locale: "pt_BR",
    type: "website",
  },
};

export default function LinksPage() {
  const withPhoto = SETUP_ITEMS.filter((item) => item.image);
  const textOnly = SETUP_ITEMS.filter((item) => !item.image);

  // Caminhos principais de quem chega pelo link da bio.
  const paths = [
    { title: "CRIA", description: "O método pra transformar conteúdo em profissão", href: CRIA_HREF },
    { title: "Consultoria", description: "Pra profissionais: atraia clientes com conteúdo", href: "/consultoria" },
    { title: "Portfólio", description: "Pra marcas: meus vídeos e como me contratar", href: "#marca" },
    { title: "Achadinhos", description: "O que eu uso pra gravar, com link", href: "#setup" },
    { title: "Cupons", description: "Descontos das marcas que eu uso", href: "#cupons" },
  ];

  return (
    <main className="min-h-screen bg-duo-off font-sans text-duo" style={themeStyle(THEMES.marrom)}>
      <div className="mx-auto max-w-md px-5 md:max-w-6xl md:px-10">
        {/* Cabeçalho */}
        <header className="flex items-center justify-between gap-4 border-b border-duo/20 py-6">
          <div>
            <p className="font-name text-2xl font-extrabold uppercase leading-none tracking-tight">{LINKS_PROFILE.name}</p>
            <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-duo/80">UGC Creator & Mentora</p>
          </div>
          <a
            href={CONTACT_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-none items-center gap-3 bg-duo px-4 py-3 text-xs font-semibold text-duo-off"
          >
            Vamos conversar? <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </header>

        <div className="md:grid md:grid-cols-2 md:gap-16 md:pt-6">
        {/* Caminhos */}
        <nav aria-label="Caminhos" className="pt-8 md:order-2 md:pt-10">
          <Eyebrow>Comece por aqui</Eyebrow>
          <div className="mt-4 border-t border-duo/20">
            {paths.map((item, i) => (
              <IndexRow key={item.title} n={i + 1} title={item.title} description={item.description} href={item.href} />
            ))}
          </div>
        </nav>

        {/* Abertura */}
        <section className="py-10 md:order-1">
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-duo/10">
            <Image src={LINKS_PROFILE.photo} alt={LINKS_PROFILE.name} fill sizes="(min-width: 768px) 50vw, 448px" className="object-cover object-[center_25%]" priority />
          </div>
          <div className="mt-8">
            <Eyebrow>{LINKS_PROFILE.role}</Eyebrow>
            <h1 className="mt-4 font-name text-[2.9rem] font-extrabold uppercase leading-[0.95] tracking-tight md:text-6xl">
              Conteúdo que vira resultado.
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-duo/80">{LINKS_PROFILE.bio}</p>
          </div>
          <div className="mt-8 grid grid-cols-3 border-y border-duo/20">
            {LINKS_PROFILE.stats.map((stat, i) => (
              <div key={stat.label} className={`py-5 ${i > 0 ? "border-l border-duo/20 pl-4" : ""}`}>
                <p className="font-name text-3xl font-extrabold">{stat.value}</p>
                <p className="mt-1 text-xs text-duo/70">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>
        </div>
      </div>

      {/* Para marcas */}
      <section id="marca" className="scroll-mt-4 bg-duo py-14 text-duo-off md:py-24">
        <div className="mx-auto max-w-md px-5 md:max-w-6xl md:px-10">
          <Eyebrow light>Para marcas</Eyebrow>
          <Headline light>Vídeos que vendem pra sua marca.</Headline>
          <p className="mt-5 leading-relaxed text-duo-off/80">Escolha como prefere começar.</p>
          <div className="mt-8 space-y-4 md:grid md:grid-cols-2 md:gap-6 md:space-y-0">
            {/* Opção 1: contratar direto (destaque) */}
            <a href="/contratar" className="group block bg-duo-off p-6 text-duo transition hover:opacity-95">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-duo/70">Opção 01</p>
              <p className="mt-3 font-name text-3xl font-extrabold uppercase leading-none tracking-tight">Contratar a Rafa</p>
              <p className="mt-3 text-sm leading-relaxed text-duo/80">
                Responda 4 perguntas rápidas, veja vídeos parecidos que eu já fiz e mande o briefing pronto no WhatsApp.
              </p>
              <span className="mt-5 inline-flex items-center gap-6 bg-duo px-5 py-3.5 text-sm font-semibold text-duo-off">
                Quero contratar <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>
            {/* Opção 2: portfólio, sempre puxando pra contratação */}
            <div className="border border-duo-off/30 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-duo-off/70">Opção 02</p>
              <p className="mt-3 font-name text-3xl font-extrabold uppercase leading-none tracking-tight">Ver o portfólio</p>
              <p className="mt-3 text-sm leading-relaxed text-duo-off/80">
                Vídeos, marcas que já confiaram em mim e resultados. Gostou do que viu? Me contrata em 2 minutos.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href="/portfolio"
                  className="inline-flex items-center gap-2 border border-duo-off/50 px-5 py-3 text-sm font-semibold transition hover:bg-duo-off hover:text-duo"
                >
                  Ver portfólio <ArrowUpRight className="h-4 w-4" />
                </a>
                <a href="/contratar" className="text-sm font-semibold underline underline-offset-4">
                  ou contratar a Rafa
                </a>
              </div>
            </div>
          </div>
          <p className="mt-6 text-sm text-duo-off/75">
            Prefere e-mail?{" "}
            <a href={`mailto:${LINKS_PROFILE.email}`} className="font-semibold text-duo-off underline underline-offset-4">
              {LINKS_PROFILE.email}
            </a>
          </p>
        </div>
      </section>

      {/* Mentoria: em bordô, como na página /mentoria */}
      <section id="mentoria" className="scroll-mt-4 bg-duo-off text-duo" style={themeStyle(THEMES.bordo)}>
        <div className="mx-auto max-w-md px-5 md:max-w-6xl md:px-10 py-14 md:py-24">
          <MentoriaContent />
          <a href="/mentoria" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4">
            Ver a página completa da mentoria <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* Meu setup */}
      <section id="setup" className="scroll-mt-4 bg-duo/[0.07] py-14 md:py-24">
        <div className="mx-auto max-w-md px-5 md:max-w-6xl md:px-10">
          <Eyebrow>{SETUP_INTRO.eyebrow}</Eyebrow>
          <Headline>
            {SETUP_INTRO.title} {SETUP_INTRO.accent}
          </Headline>
          <p className="mt-5 leading-relaxed text-duo/80">{SETUP_INTRO.text}</p>

          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-6">
            {withPhoto.map((item) => (
              <a key={item.name} href={item.href} target="_blank" rel="noopener noreferrer sponsored" className="group block">
                <span className="relative block aspect-[4/5] overflow-hidden bg-duo-off">
                  <Image src={item.image!} alt={item.name} fill sizes="200px" className="object-contain p-4 transition group-hover:scale-105" />
                </span>
                <span className="mt-3 block text-xs text-duo/60">
                  {item.category} / {item.store}
                </span>
                <span className="mt-1 flex items-start justify-between gap-2 text-sm font-bold leading-snug">
                  {item.name}
                  <ArrowUpRight className="mt-0.5 h-4 w-4 flex-none" />
                </span>
              </a>
            ))}
          </div>

          {textOnly.length > 0 && (
            <div className="mt-10 border-t border-duo/20 md:grid md:grid-cols-2 md:gap-x-10">
              {textOnly.map((item, i) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="group flex items-center gap-4 border-b border-duo/20 py-4"
                >
                  <span className="text-sm text-duo/60">{pad(withPhoto.length + i + 1)}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-bold">{item.name}</span>
                    <span className="block text-xs text-duo/60">
                      {item.category} / {item.store}
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 flex-none" />
                </a>
              ))}
            </div>
          )}

          <p className="mt-6 text-xs leading-relaxed text-duo/60">{SETUP_INTRO.disclosure}</p>
        </div>
      </section>

      <div className="mx-auto max-w-md px-5 md:max-w-6xl md:px-10">
        {/* Cupons */}
        {COUPONS.length > 0 && (
          <section id="cupons" className="scroll-mt-4 py-14 md:max-w-2xl md:py-24">
            <Eyebrow>Descontos que eu uso</Eyebrow>
            <Headline>Meus cupons.</Headline>
            <div className="mt-6 border-t border-duo/20">
              {COUPONS.map((coupon, i) => (
                <CouponCard key={coupon.code} n={i + 1} {...coupon} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Fechamento */}
      <section className="bg-duo py-14 text-duo-off md:py-24">
        <div className="mx-auto max-w-md px-5 md:max-w-6xl md:px-10">
          <Eyebrow light>Vamos criar juntas</Eyebrow>
          <Headline light>Ficou com alguma dúvida?</Headline>
          <p className="mt-5 leading-relaxed text-duo-off/80">Me manda uma mensagem. Quem responde sou eu.</p>
          <div className="mt-8">
            <SolidButton href={whatsappLink("Oi, Rafa! Vim pelo seu link da bio e fiquei com uma dúvida.")} light>
              Falar comigo no WhatsApp
            </SolidButton>
          </div>
          <div className="mt-10 flex gap-3 border-t border-duo-off/25 pt-8">
            {LINKS_SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                {...linkProps(social.href)}
                aria-label={social.label}
                className="flex h-12 w-12 items-center justify-center border border-duo-off/30 transition hover:bg-duo-off hover:text-duo"
              >
                <SocialIcon name={social.icon} className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="mx-auto max-w-md px-5 md:max-w-6xl md:px-10 py-8 text-xs uppercase tracking-[0.25em] text-duo/60">
        © {new Date().getFullYear()} {LINKS_PROFILE.name} · Goiânia-GO
      </footer>
    </main>
  );
}
