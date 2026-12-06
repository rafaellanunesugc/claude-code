import Image from "next/image";
import { Playfair_Display } from "next/font/google";
import { Check } from "lucide-react";
import { Cta, Faq, M, pad } from "@/components/mentoria/shared";
import { TestimonialsCarousel } from "@/components/mentoria/TestimonialsCarousel";

// Página da mentoria · visual "Premium noite": fundo vinho quase preto, creme e rosé,
// títulos com toque em serifa itálica. No celular é uma coluna só; a partir de
// tablet/computador (md e lg) as seções se abrem em colunas.
const serif = Playfair_Display({ subsets: ["latin"], style: ["italic"], weight: ["400", "500"] });

const bg = "bg-[#1A0A0F]";
const card = "rounded-2xl border border-[#F3E6DD]/10 bg-[#F3E6DD]/[0.04]";
// Largura do conteúdo: estreita no celular, larga no computador.
const wrap = "mx-auto max-w-md px-5 md:max-w-6xl md:px-10";
const section = "pt-16 md:pt-28";

function Label({ children }: { children: React.ReactNode }) {
  return <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#E7A9B4] md:text-xs">{children}</p>;
}
function Title({ main, accent }: { main: string; accent?: string }) {
  return (
    <h2 className="mt-4 font-display text-[2.1rem] font-semibold leading-[1.05] tracking-tight text-[#F3E6DD] md:text-5xl">
      {main} {accent && <span className={`${serif.className} font-normal text-[#E7A9B4]`}>{accent}</span>}
    </h2>
  );
}
const ctaClass = "rounded-full bg-[#E7A9B4] px-6 py-4 text-[#1A0A0F]";

export function OptionNoite() {
  return (
    <main className={`min-h-screen ${bg} font-sans text-[#F3E6DD]`}>
      {/* Abertura */}
      <section className="relative overflow-hidden">
        <header className={`${wrap} absolute inset-x-0 top-0 z-10 flex items-center justify-between py-5 md:static md:py-8`}>
          <a href="/" className="font-name text-lg font-extrabold uppercase md:text-xl">Rafa Nunes</a>
          <div className="flex items-center gap-4">
            <span className="rounded-full border border-[#F3E6DD]/30 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.25em]">Mentoria 1:1</span>
            <Cta className={`hidden text-sm md:inline-flex ${ctaClass} py-2.5`} />
          </div>
        </header>

        <div className={`${wrap} md:grid md:grid-cols-[1.1fr_1fr] md:items-center md:gap-12 md:pb-10`}>
          <div className="relative -mx-5 aspect-[3/4] overflow-hidden md:order-2 md:mx-0 md:aspect-[4/5]">
            <Image src="/images/foto-capa-2.png" alt="Rafa Nunes" fill sizes="(min-width: 768px) 50vw, 448px" className="object-cover object-top md:origin-[50%_30%] md:scale-[1.3]" priority />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A0A0F] via-[#1A0A0F]/30 to-transparent md:via-transparent" />
          </div>
          <div className="relative -mt-40 md:order-1 md:mt-0">
            <Label>{M.hero.eyebrow}</Label>
            <h1 className="mt-4 font-display text-[2.5rem] font-semibold leading-[1.02] tracking-tight md:text-6xl lg:text-7xl">
              Eu te ajudo a faturar seus <span className={`${serif.className} font-normal text-[#E7A9B4]`}>primeiros 5 dígitos</span> com o digital.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[#F3E6DD]/75 md:max-w-lg md:text-xl">{M.hero.text}</p>
            <Cta className={`mt-8 w-full md:w-auto md:px-10 ${ctaClass}`} />
            <div className="mt-8 grid grid-cols-3 gap-2 md:max-w-lg md:gap-3">
              {M.proof.map((p) => (
                <div key={p.label} className={`${card} px-3 py-4 text-center`}>
                  <p className="font-display text-2xl font-bold md:text-3xl">{p.value}</p>
                  <p className="mt-1 text-[11px] leading-tight text-[#F3E6DD]/60 md:text-xs">{p.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className={wrap}>
        {/* Pra quem é */}
        <section className={`${section} md:grid md:grid-cols-2 md:gap-16`}>
          <div>
            <Label>Pra quem é</Label>
            <Title main="Funciona pra você que quer ser" accent="UGC ou influenciadora." />
            <ul className="mt-6 space-y-3 md:mt-10">
              {M.audience.pains.map((t) => (
                <li key={t} className="flex gap-3 text-[#F3E6DD]/85 md:text-lg">
                  <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-[#E7A9B4] md:mt-2.5" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-8 space-y-3 md:mt-0 md:space-y-4">
            {M.audience.paths.map((p) => (
              <div key={p.name} className={`${card} p-5 md:p-8`}>
                <p className={`${serif.className} text-2xl text-[#E7A9B4] md:text-4xl`}>{p.name}</p>
                <p className="mt-2 leading-relaxed text-[#F3E6DD]/75 md:mt-3 md:text-lg">{p.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Diferencial */}
        <section className={`${section} md:grid md:grid-cols-2 md:items-end md:gap-16`}>
          <div>
            <Label>O meu diferencial</Label>
            <Title main="Comigo não tem" accent="o óbvio." />
            <p className="mt-6 leading-relaxed text-[#F3E6DD]/75 md:text-lg">{M.difference.text}</p>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 md:mt-0 md:gap-4">
            {M.difference.pillars.map((p) => (
              <div key={p.title} className={`${card} p-5 md:p-7`}>
                <p className={`${serif.className} text-3xl text-[#E7A9B4] md:text-4xl`}>{p.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#F3E6DD]/75 md:text-base">{p.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* O que você aprende */}
        <section className={section}>
          <Label>O que você aprende</Label>
          <Title main="Do zero" accent="ao fechamento." />
          <div className="md:mt-10 md:grid md:grid-cols-[1.3fr_1fr] md:gap-12">
            <ul className="mt-8 space-y-3 md:mt-0 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-4 md:space-y-0">
              {M.learn.map((t) => (
                <li key={t} className="flex gap-3 md:text-lg">
                  <Check className="mt-0.5 h-5 w-5 flex-none text-[#E7A9B4] md:mt-1" />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 self-start rounded-2xl border border-[#E7A9B4]/40 p-6 md:mt-0 md:p-8">
              <p className={`${serif.className} text-2xl leading-snug text-[#E7A9B4] md:text-3xl`}>{M.personal.title}</p>
              <p className="mt-3 leading-relaxed text-[#F3E6DD]/80">{M.personal.text}</p>
            </div>
          </div>
        </section>

        {/* Como funciona */}
        <section className={section}>
          <Label>Como funciona</Label>
          <Title main="4 encontros," accent="60 dias comigo." />
          <div className="mt-8 space-y-3 md:mt-10 md:grid md:grid-cols-2 md:gap-4 md:space-y-0 lg:grid-cols-4">
            {M.steps.map((s, i) => (
              <div key={s.title} className={`${card} flex gap-4 p-5 md:flex-col md:p-7`}>
                <span className={`${serif.className} text-3xl leading-none text-[#E7A9B4] md:text-5xl`}>{pad(i + 1)}</span>
                <span>
                  <span className="block font-display font-semibold md:text-lg">{s.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-[#F3E6DD]/70 md:text-base">{s.text}</span>
                </span>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm leading-relaxed text-[#F3E6DD]/70 md:text-base">{M.stepsNote}</p>
        </section>

        {/* Bônus: painel de gestão da criadora */}
        <section className={`${section} md:grid md:grid-cols-[1fr_1.5fr] md:items-center md:gap-14`}>
          <div>
            <Label>{M.panel.eyebrow}</Label>
            <Title main={M.panel.title} accent={M.panel.accent} />
            <p className="mt-6 leading-relaxed text-[#F3E6DD]/75 md:text-lg">{M.panel.text}</p>
            <ul className="mt-6 space-y-2.5">
              {M.panel.bullets.map((t) => (
                <li key={t} className="flex gap-3 md:text-lg">
                  <Check className="mt-0.5 h-5 w-5 flex-none text-[#E7A9B4] md:mt-1" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <figure className="mt-8 md:mt-0">
            <div className="overflow-hidden rounded-2xl border border-[#F3E6DD]/15 bg-[#F3E6DD]/[0.06] shadow-2xl shadow-black/40">
              <div className="flex gap-1.5 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#F3E6DD]/25" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#F3E6DD]/25" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#F3E6DD]/25" />
              </div>
              <Image
                src="/images/mentoria/painel-criadora.jpg"
                alt="Painel de gestão da criadora com tarefas do dia, prospecção e faturamento"
                width={2000}
                height={1226}
                sizes="(min-width: 768px) 60vw, 100vw"
                className="h-auto w-full"
              />
            </div>
            <figcaption className="mt-3 text-xs text-[#F3E6DD]/50">{M.panel.caption}</figcaption>
          </figure>
        </section>

        {/* Depoimentos */}
        <section className={section}>
          <Label>Quem já fez</Label>
          <Title main="Palavra" accent="das alunas." />
          <TestimonialsCarousel items={M.testimonials} serifClass={serif.className} />
        </section>

        {/* Sobre + investimento */}
        <section className={`${section} md:grid md:grid-cols-2 md:items-center md:gap-16`}>
          <div>
            <div className="flex items-center gap-4 md:block">
              <div className="relative h-20 w-20 flex-none overflow-hidden rounded-full ring-2 ring-[#E7A9B4] md:h-40 md:w-40">
                <Image src="/images/fotos/foto-estudio-bege.jpg" alt="Rafa Nunes" fill sizes="160px" className="object-cover" />
              </div>
              <div className="md:mt-8">
                <Label>Quem vai te acompanhar</Label>
                <p className={`${serif.className} mt-1 text-3xl text-[#F3E6DD] md:mt-3 md:text-5xl`}>{M.about.title}</p>
              </div>
            </div>
            <div className="mt-6 space-y-4 leading-relaxed text-[#F3E6DD]/80 md:text-lg">
              {M.about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          <div className="mt-16 rounded-3xl border border-[#E7A9B4]/40 bg-gradient-to-b from-[#5C0F24] to-[#2A0F16] p-7 text-center md:mt-0 md:p-10">
            <Label>Investimento</Label>
            <p className="mt-4 font-display text-6xl font-bold md:text-7xl">{M.offer.price}</p>
            <p className="mt-1 text-[#F3E6DD]/75 md:text-lg">{M.offer.installments}</p>
            <ul className="mt-6 space-y-2 text-left text-sm md:text-base">
              {M.offer.includes.map((t) => (
                <li key={t} className="flex gap-2">
                  <Check className="mt-0.5 h-4 w-4 flex-none text-[#E7A9B4]" />
                  {t}
                </li>
              ))}
            </ul>
            <Cta className={`mt-7 w-full ${ctaClass}`} />
            <p className="mt-3 text-xs text-[#F3E6DD]/60 md:text-sm">{M.offer.scarcity}</p>
          </div>
        </section>

        {/* Dúvidas */}
        <section className="py-16 md:mx-auto md:max-w-3xl md:py-28">
          <Label>Dúvidas</Label>
          <Title main="Antes de" accent="fechar." />
          <div className="mt-8 space-y-3">
            <Faq itemClass={`${card} p-5 md:p-6 md:text-lg`} answerClass="text-sm text-[#F3E6DD]/75 md:text-base" />
          </div>
        </section>
      </div>

      {/* Fechamento */}
      <section className="border-t border-[#F3E6DD]/10 py-16 text-center md:py-28">
        <div className="mx-auto max-w-md px-5 md:max-w-2xl">
          <h2 className="font-display text-3xl font-semibold leading-tight md:text-6xl">
            Seu conteúdo pode virar <span className={`${serif.className} font-normal text-[#E7A9B4]`}>a sua profissão.</span>
          </h2>
          <p className="mt-4 text-[#F3E6DD]/75 md:text-lg">{M.final.text}</p>
          <Cta className={`mt-8 w-full md:w-auto md:px-12 ${ctaClass}`} />
        </div>
      </section>
    </main>
  );
}
