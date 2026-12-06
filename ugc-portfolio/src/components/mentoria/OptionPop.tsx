import Image from "next/image";
import { Check, Sparkles } from "lucide-react";
import { Cta, Faq, M, pad } from "@/components/mentoria/shared";

// Opção 3 · Creator pop: creme, bordô e rosa, cartões arredondados e selos. Mais leve e com cara de rede social.
const pink = "#F6C6D0";

function Pill({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <span className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${className}`}>{children}</span>;
}
function Title({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-3 font-display text-[2rem] font-bold leading-[1.05] tracking-tight text-[#6B1430]">{children}</h2>;
}

export function OptionPop() {
  return (
    <main className="min-h-screen bg-[#FFF8F1] font-sans text-[#2B1A1E]">
      <div className="mx-auto max-w-md px-5">
        <header className="flex items-center justify-between py-5">
          <p className="font-name text-xl font-extrabold uppercase text-[#6B1430]">Rafa Nunes</p>
          <Pill className="bg-[#6B1430] text-white">Mentoria 1:1</Pill>
        </header>

        <section className="pt-4">
          <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-[2.5rem]" style={{ background: pink }}>
            <Image src="/images/foto-principal.jpg" alt="Rafa Nunes" fill sizes="448px" className="object-cover object-top mix-blend-multiply" priority />
            <span className="absolute left-4 top-4 -rotate-6 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-[#6B1430] shadow">+110 campanhas ✨</span>
            <span className="absolute bottom-5 right-4 rotate-6 rounded-full bg-[#6B1430] px-3 py-1.5 text-xs font-bold text-white shadow">UGC + Influência</span>
          </div>
          <Pill className="mt-6 bg-[#F6C6D0] text-[#6B1430]">{M.hero.eyebrow}</Pill>
          <h1 className="mt-3 font-display text-[2.35rem] font-bold leading-[1.03] tracking-tight text-[#6B1430]">{M.hero.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-[#2B1A1E]/80">{M.hero.text}</p>
          <Cta className="mt-6 w-full rounded-2xl bg-[#6B1430] px-6 py-4 text-white shadow-lg shadow-[#6B1430]/25" />
          <div className="mt-6 grid grid-cols-3 gap-2">
            {M.proof.map((p) => (
              <div key={p.label} className="rounded-2xl bg-white px-3 py-4 text-center shadow-sm">
                <p className="font-display text-2xl font-bold text-[#6B1430]">{p.value}</p>
                <p className="mt-1 text-[11px] leading-tight text-[#2B1A1E]/60">{p.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="pt-14">
          <Pill className="bg-white text-[#6B1430]">Pra quem é</Pill>
          <Title>{M.audience.title}</Title>
          <div className="mt-6 grid grid-cols-2 gap-3">
            {M.audience.paths.map((p, i) => (
              <div key={p.name} className={`rounded-3xl p-5 ${i === 0 ? "bg-[#6B1430] text-white" : "bg-[#F6C6D0] text-[#6B1430]"}`}>
                <Sparkles className="h-5 w-5" />
                <p className="mt-3 font-display text-lg font-bold leading-tight">{p.name}</p>
                <p className={`mt-2 text-sm leading-relaxed ${i === 0 ? "text-white/80" : "text-[#6B1430]/80"}`}>{p.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-3xl bg-white p-5 shadow-sm">
            <p className="font-display font-bold text-[#6B1430]">Você se identifica?</p>
            <ul className="mt-3 space-y-2.5">
              {M.audience.pains.map((t) => (
                <li key={t} className="flex gap-2.5 text-[#2B1A1E]/85">
                  <span>🙋‍♀️</span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="pt-14">
          <Pill className="bg-white text-[#6B1430]">O meu diferencial</Pill>
          <Title>{M.difference.title}</Title>
          <p className="mt-4 leading-relaxed text-[#2B1A1E]/80">{M.difference.text}</p>
          <div className="mt-6 flex items-stretch gap-2">
            {M.difference.pillars.map((p, i) => (
              <div key={p.title} className="flex-1 rounded-3xl border-2 border-[#6B1430] p-4">
                <p className="font-display text-2xl font-bold text-[#6B1430]">{p.title}</p>
                <p className="mt-2 text-sm leading-relaxed">{p.text}</p>
                {i === 0 && <span className="sr-only">+</span>}
              </div>
            ))}
          </div>
        </section>

        <section className="pt-14">
          <Pill className="bg-white text-[#6B1430]">O que você aprende</Pill>
          <Title>Do zero ao fechamento.</Title>
          <div className="mt-6 flex flex-wrap gap-2">
            {M.learn.map((t, i) => (
              <span key={t} className={`rounded-full px-4 py-2.5 text-sm font-semibold ${i % 3 === 0 ? "bg-[#6B1430] text-white" : i % 3 === 1 ? "bg-[#F6C6D0] text-[#6B1430]" : "bg-white text-[#6B1430] shadow-sm"}`}>
                {t}
              </span>
            ))}
          </div>
          <div className="mt-6 rounded-3xl bg-[#6B1430] p-6 text-white">
            <p className="font-display text-xl font-bold leading-snug">✨ {M.personal.title}</p>
            <p className="mt-3 leading-relaxed text-white/85">{M.personal.text}</p>
          </div>
        </section>

        <section className="pt-14">
          <Pill className="bg-white text-[#6B1430]">Como funciona</Pill>
          <Title>4 encontros, 30 dias comigo.</Title>
          <div className="mt-6 space-y-3">
            {M.steps.map((s, i) => (
              <div key={s.title} className="flex gap-4 rounded-3xl bg-white p-5 shadow-sm">
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-2xl bg-[#F6C6D0] font-display font-bold text-[#6B1430]">{pad(i + 1)}</span>
                <span>
                  <span className="block font-display font-bold text-[#6B1430]">{s.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-[#2B1A1E]/75">{s.text}</span>
                </span>
              </div>
            ))}
          </div>
          <p className="mt-4 rounded-3xl bg-[#F6C6D0]/50 p-4 text-sm leading-relaxed text-[#6B1430]">💬 {M.stepsNote}</p>
        </section>
      </div>

      <section className="mt-14 bg-[#6B1430] py-14">
        <div className="mx-auto max-w-md px-5">
          <Pill className="bg-[#F6C6D0] text-[#6B1430]">Quem já fez</Pill>
          <h2 className="mt-3 font-display text-[2rem] font-bold leading-tight text-white">Palavra das alunas 💌</h2>
          <div className="mt-6 space-y-4">
            {M.testimonials.map((t, i) => (
              <figure key={t.name} className={`rounded-3xl bg-white p-6 ${i % 2 ? "rotate-1" : "-rotate-1"}`}>
                <p className="font-display text-xl font-bold leading-snug text-[#6B1430]">“{t.highlight}”</p>
                <p className="mt-3 text-sm leading-relaxed text-[#2B1A1E]/80">{t.text}</p>
                <figcaption className="mt-4 flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F6C6D0] font-bold text-[#6B1430]">{t.name[0]}</span>
                  <span className="text-sm">
                    <span className="block font-bold">{t.name}</span>
                    <span className="text-[#2B1A1E]/60">{t.context}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-md px-5">
        <section className="pt-14">
          <div className="flex items-center gap-4">
            <div className="relative h-20 w-20 flex-none overflow-hidden rounded-full bg-[#F6C6D0]">
              <Image src="/images/foto-perfil.jpg" alt="Rafa Nunes" fill sizes="80px" className="object-cover mix-blend-multiply" />
            </div>
            <div>
              <Pill className="bg-white text-[#6B1430]">Quem vai te acompanhar</Pill>
              <p className="mt-2 font-display text-2xl font-bold text-[#6B1430]">{M.about.title}</p>
            </div>
          </div>
          <div className="mt-5 space-y-3 leading-relaxed text-[#2B1A1E]/80">
            {M.about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        <section className="pt-14">
          <div className="rounded-[2rem] bg-white p-7 text-center shadow-xl shadow-[#6B1430]/10 ring-2 ring-[#6B1430]">
            <Pill className="bg-[#F6C6D0] text-[#6B1430]">Investimento</Pill>
            <p className="mt-4 font-display text-6xl font-bold text-[#6B1430]">{M.offer.price}</p>
            <p className="mt-1 font-semibold text-[#2B1A1E]/70">{M.offer.installments}</p>
            <ul className="mt-6 space-y-2 text-left text-sm">
              {M.offer.includes.map((t) => (
                <li key={t} className="flex gap-2">
                  <Check className="h-4 w-4 flex-none text-[#6B1430]" />
                  {t}
                </li>
              ))}
            </ul>
            <Cta className="mt-7 w-full rounded-2xl bg-[#6B1430] px-6 py-4 text-white" />
            <p className="mt-3 text-xs text-[#2B1A1E]/60">⏳ {M.offer.scarcity}</p>
          </div>
        </section>

        <section className="py-14">
          <Pill className="bg-white text-[#6B1430]">Dúvidas</Pill>
          <Title>Antes de fechar.</Title>
          <div className="mt-6 space-y-3">
            <Faq itemClass="rounded-3xl bg-white p-5 text-[#6B1430] shadow-sm" answerClass="text-sm text-[#2B1A1E]/75" />
          </div>
        </section>
      </div>

      <section className="rounded-t-[2.5rem] py-14 text-center" style={{ background: pink }}>
        <div className="mx-auto max-w-md px-5">
          <h2 className="font-display text-3xl font-bold leading-tight text-[#6B1430]">{M.final.title}</h2>
          <p className="mt-3 text-[#6B1430]/80">{M.final.text}</p>
          <Cta className="mt-7 w-full rounded-2xl bg-[#6B1430] px-6 py-4 text-white" />
        </div>
      </section>
    </main>
  );
}
