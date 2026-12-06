import Image from "next/image";
import { Playfair_Display } from "next/font/google";
import { Check } from "lucide-react";
import { Cta, Faq, M, pad } from "@/components/mentoria/shared";

// Opção 2 · Premium noite: fundo vinho quase preto, creme e rosé, títulos com toque em serifa itálica.
const serif = Playfair_Display({ subsets: ["latin"], style: ["italic"], weight: ["400", "500"] });

const bg = "bg-[#1A0A0F]";
const card = "rounded-2xl border border-[#F3E6DD]/10 bg-[#F3E6DD]/[0.04]";

function Label({ children }: { children: React.ReactNode }) {
  return <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#E7A9B4]">{children}</p>;
}
function Title({ main, accent }: { main: string; accent?: string }) {
  return (
    <h2 className="mt-4 font-display text-[2.1rem] font-semibold leading-[1.05] tracking-tight text-[#F3E6DD]">
      {main} {accent && <span className={`${serif.className} font-normal text-[#E7A9B4]`}>{accent}</span>}
    </h2>
  );
}

export function OptionNoite() {
  return (
    <main className={`min-h-screen ${bg} font-sans text-[#F3E6DD]`}>
      <section className="relative overflow-hidden">
        <div className="relative mx-auto aspect-[3/4] max-w-md">
          <Image src="/images/foto-capa-2.png" alt="Rafa Nunes" fill sizes="448px" className="object-cover object-top" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A0A0F] via-[#1A0A0F]/30 to-transparent" />
          <header className="absolute inset-x-0 top-0 flex items-center justify-between px-5 py-5">
            <p className="font-name text-lg font-extrabold uppercase">Rafa Nunes</p>
            <span className="rounded-full border border-[#F3E6DD]/30 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.25em]">Mentoria 1:1</span>
          </header>
        </div>
        <div className="mx-auto -mt-40 max-w-md px-5 relative">
          <Label>{M.hero.eyebrow}</Label>
          <h1 className="mt-4 font-display text-[2.5rem] font-semibold leading-[1.02] tracking-tight">
            Eu te ajudo a faturar seus <span className={`${serif.className} font-normal text-[#E7A9B4]`}>primeiros 5 dígitos</span> com o digital.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-[#F3E6DD]/75">{M.hero.text}</p>
          <Cta className="mt-8 w-full rounded-full bg-[#E7A9B4] px-6 py-4 text-[#1A0A0F]" />
          <div className="mt-8 grid grid-cols-3 gap-2">
            {M.proof.map((p) => (
              <div key={p.label} className={`${card} px-3 py-4 text-center`}>
                <p className="font-display text-2xl font-bold">{p.value}</p>
                <p className="mt-1 text-[11px] leading-tight text-[#F3E6DD]/60">{p.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-md px-5">
        <section className="pt-16">
          <Label>Pra quem é</Label>
          <Title main="Funciona pra você que quer ser" accent="UGC ou influenciadora." />
          <div className="mt-8 space-y-3">
            {M.audience.paths.map((p) => (
              <div key={p.name} className={`${card} p-5`}>
                <p className={`${serif.className} text-2xl text-[#E7A9B4]`}>{p.name}</p>
                <p className="mt-2 leading-relaxed text-[#F3E6DD]/75">{p.text}</p>
              </div>
            ))}
          </div>
          <ul className="mt-6 space-y-3">
            {M.audience.pains.map((t) => (
              <li key={t} className="flex gap-3 text-[#F3E6DD]/85">
                <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-[#E7A9B4]" />
                {t}
              </li>
            ))}
          </ul>
        </section>

        <section className="pt-16">
          <Label>O meu diferencial</Label>
          <Title main="Comigo não tem" accent="o óbvio." />
          <p className="mt-6 leading-relaxed text-[#F3E6DD]/75">{M.difference.text}</p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            {M.difference.pillars.map((p) => (
              <div key={p.title} className={`${card} p-5`}>
                <p className={`${serif.className} text-3xl text-[#E7A9B4]`}>{p.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#F3E6DD]/75">{p.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="pt-16">
          <Label>O que você aprende</Label>
          <Title main="Do zero" accent="ao fechamento." />
          <ul className="mt-8 space-y-3">
            {M.learn.map((t) => (
              <li key={t} className="flex gap-3">
                <Check className="mt-0.5 h-5 w-5 flex-none text-[#E7A9B4]" />
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-2xl border border-[#E7A9B4]/40 p-6">
            <p className={`${serif.className} text-2xl leading-snug text-[#E7A9B4]`}>{M.personal.title}</p>
            <p className="mt-3 leading-relaxed text-[#F3E6DD]/80">{M.personal.text}</p>
          </div>
        </section>

        <section className="pt-16">
          <Label>Como funciona</Label>
          <Title main="4 encontros," accent="30 dias comigo." />
          <div className="mt-8 space-y-3">
            {M.steps.map((s, i) => (
              <div key={s.title} className={`${card} flex gap-4 p-5`}>
                <span className={`${serif.className} text-3xl leading-none text-[#E7A9B4]`}>{pad(i + 1)}</span>
                <span>
                  <span className="block font-display font-semibold">{s.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-[#F3E6DD]/70">{s.text}</span>
                </span>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm leading-relaxed text-[#F3E6DD]/70">{M.stepsNote}</p>
        </section>

        <section className="pt-16">
          <Label>Quem já fez</Label>
          <Title main="Palavra" accent="das alunas." />
          <div className="mt-8 space-y-4">
            {M.testimonials.map((t) => (
              <figure key={t.name} className="rounded-2xl bg-[#F3E6DD] p-6 text-[#1A0A0F]">
                <p className={`${serif.className} text-2xl leading-snug text-[#7A1F33]`}>“{t.highlight}”</p>
                <p className="mt-4 text-sm leading-relaxed text-[#1A0A0F]/75">{t.text}</p>
                <figcaption className="mt-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#1A0A0F]/60">
                  {t.name} · {t.context}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="pt-16">
          <div className="flex items-center gap-4">
            <div className="relative h-20 w-20 flex-none overflow-hidden rounded-full ring-2 ring-[#E7A9B4]">
              <Image src="/images/fotos/foto-estudio-bege.jpg" alt="Rafa Nunes" fill sizes="80px" className="object-cover" />
            </div>
            <div>
              <Label>Quem vai te acompanhar</Label>
              <p className={`${serif.className} mt-1 text-3xl text-[#F3E6DD]`}>Prazer, eu sou a Rafa.</p>
            </div>
          </div>
          <div className="mt-6 space-y-4 leading-relaxed text-[#F3E6DD]/80">
            {M.about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        <section className="pt-16">
          <div className="rounded-3xl border border-[#E7A9B4]/40 bg-gradient-to-b from-[#5C0F24] to-[#2A0F16] p-7 text-center">
            <Label>Investimento</Label>
            <p className="mt-4 font-display text-6xl font-bold">{M.offer.price}</p>
            <p className="mt-1 text-[#F3E6DD]/75">{M.offer.installments}</p>
            <ul className="mt-6 space-y-2 text-left text-sm">
              {M.offer.includes.map((t) => (
                <li key={t} className="flex gap-2">
                  <Check className="h-4 w-4 flex-none text-[#E7A9B4]" />
                  {t}
                </li>
              ))}
            </ul>
            <Cta className="mt-7 w-full rounded-full bg-[#E7A9B4] px-6 py-4 text-[#1A0A0F]" />
            <p className="mt-3 text-xs text-[#F3E6DD]/60">{M.offer.scarcity}</p>
          </div>
        </section>

        <section className="py-16">
          <Label>Dúvidas</Label>
          <Title main="Antes de" accent="fechar." />
          <div className="mt-8 space-y-3">
            <Faq itemClass={`${card} p-5`} answerClass="text-sm text-[#F3E6DD]/75" />
          </div>
        </section>
      </div>

      <section className="border-t border-[#F3E6DD]/10 py-16 text-center">
        <div className="mx-auto max-w-md px-5">
          <h2 className="font-display text-3xl font-semibold leading-tight">
            Seu conteúdo pode virar <span className={`${serif.className} font-normal text-[#E7A9B4]`}>a sua profissão.</span>
          </h2>
          <p className="mt-4 text-[#F3E6DD]/75">{M.final.text}</p>
          <Cta className="mt-8 w-full rounded-full bg-[#E7A9B4] px-6 py-4 text-[#1A0A0F]" />
        </div>
      </section>
    </main>
  );
}
