import Image from "next/image";
import { Cta, Faq, M, pad } from "@/components/mentoria/shared";

// Opção 1 · Editorial bordô: revista de moda. Off-white, bordô, letras grandes e linhas finas.
const wine = "text-[#5C0F24]";

function Label({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`text-[11px] font-semibold uppercase tracking-[0.3em] ${light ? "text-[#FAF6F0]/70" : "text-[#5C0F24]/70"}`}>{children}</p>;
}
function Title({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <h2 className={`mt-4 font-name text-[2.4rem] font-extrabold uppercase leading-[0.95] tracking-tight ${light ? "text-[#FAF6F0]" : wine}`}>
      {children}
    </h2>
  );
}

export function OptionEditorial() {
  return (
    <main className={`min-h-screen bg-[#FAF6F0] font-sans ${wine}`}>
      <div className="mx-auto max-w-md px-5">
        <header className="flex items-center justify-between border-b border-[#5C0F24]/20 py-5">
          <p className="font-name text-xl font-extrabold uppercase">Rafa Nunes</p>
          <Cta className="bg-[#5C0F24] px-4 py-2.5 text-xs text-[#FAF6F0]" />
        </header>

        <section className="pt-8">
          <Label>{M.hero.eyebrow}</Label>
          <h1 className="mt-4 font-name text-[2.9rem] font-extrabold uppercase leading-[0.92] tracking-tight">{M.hero.title}</h1>
          <div className="relative mt-8 aspect-[4/5] overflow-hidden">
            <Image src="/images/fotos/foto-estudio-bege.jpg" alt="Rafa Nunes" fill sizes="448px" className="object-cover object-top" priority />
            <span className="absolute bottom-0 left-0 bg-[#5C0F24] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#FAF6F0]">
              Mentoria 1:1
            </span>
          </div>
          <p className="mt-8 text-lg leading-relaxed text-[#5C0F24]/80">{M.hero.text}</p>
          <Cta className="mt-6 w-full bg-[#5C0F24] px-6 py-4 text-[#FAF6F0]" />
          <div className="mt-10 grid grid-cols-3 border-y border-[#5C0F24]/20">
            {M.proof.map((p, i) => (
              <div key={p.label} className={`py-5 ${i > 0 ? "border-l border-[#5C0F24]/20 pl-3" : ""}`}>
                <p className="font-name text-3xl font-extrabold">{p.value}</p>
                <p className="mt-1 text-xs text-[#5C0F24]/70">{p.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-14">
          <Label>Pra quem é</Label>
          <Title>{M.audience.title}</Title>
          <div className="mt-8 grid grid-cols-2 gap-px bg-[#5C0F24]/20">
            {M.audience.paths.map((p) => (
              <div key={p.name} className="bg-[#FAF6F0] p-4 first:pl-0">
                <p className="font-name text-xl font-extrabold uppercase">{p.name}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#5C0F24]/75">{p.text}</p>
              </div>
            ))}
          </div>
          <ul className="mt-8 border-t border-[#5C0F24]/20">
            {M.audience.pains.map((t, i) => (
              <li key={t} className="flex gap-4 border-b border-[#5C0F24]/20 py-4">
                <span className="text-sm text-[#5C0F24]/50">{pad(i + 1)}</span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="bg-[#5C0F24] py-14 text-[#FAF6F0]">
        <div className="mx-auto max-w-md px-5">
          <Label light>O meu diferencial</Label>
          <Title light>{M.difference.title}</Title>
          <p className="mt-6 leading-relaxed text-[#FAF6F0]/80">{M.difference.text}</p>
          <div className="mt-8 grid grid-cols-2 gap-6 border-t border-[#FAF6F0]/25 pt-6">
            {M.difference.pillars.map((p) => (
              <div key={p.title}>
                <p className="font-name text-2xl font-extrabold uppercase">{p.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#FAF6F0]/75">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-md px-5">
        <section className="py-14">
          <Label>O que você aprende</Label>
          <Title>Tudo, do zero ao fechamento.</Title>
          <ul className="mt-8 border-t border-[#5C0F24]/20">
            {M.learn.map((t, i) => (
              <li key={t} className="flex gap-4 border-b border-[#5C0F24]/20 py-4">
                <span className="text-sm text-[#5C0F24]/50">{pad(i + 1)}</span>
                <span className="font-semibold">{t}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 bg-[#5C0F24] p-6 text-[#FAF6F0]">
            <p className="font-name text-2xl font-extrabold uppercase leading-tight">{M.personal.title}</p>
            <p className="mt-3 leading-relaxed text-[#FAF6F0]/80">{M.personal.text}</p>
          </div>
        </section>

        <section className="pb-14">
          <Label>Como funciona</Label>
          <Title>4 encontros em 30 dias.</Title>
          <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8">
            {M.steps.map((s, i) => (
              <div key={s.title}>
                <p className="text-sm text-[#5C0F24]/60">{pad(i + 1)} / Encontro</p>
                <p className="mt-2 font-name text-lg font-extrabold uppercase leading-tight">{s.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#5C0F24]/75">{s.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 border-l-2 border-[#5C0F24] pl-4 leading-relaxed text-[#5C0F24]/80">{M.stepsNote}</p>
        </section>
      </div>

      <section className="bg-[#5C0F24] py-14 text-[#FAF6F0]">
        <div className="mx-auto max-w-md px-5">
          <Label light>Quem já fez</Label>
          <Title light>Palavra das alunas.</Title>
          {M.testimonials.map((t) => (
            <figure key={t.name} className="mt-10 border-t border-[#FAF6F0]/25 pt-6">
              <p className="font-name text-2xl font-extrabold leading-tight">“{t.highlight}”</p>
              <p className="mt-4 leading-relaxed text-[#FAF6F0]/80">{t.text}</p>
              <figcaption className="mt-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#FAF6F0]/70">
                {t.name} · {t.context}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-md px-5">
        <section className="py-14">
          <Label>Quem vai te acompanhar</Label>
          <Title>{M.about.title}</Title>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-[#5C0F24]/80">
            {M.about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        <section className="pb-14">
          <div className="border border-[#5C0F24]/30 p-6">
            <Label>Investimento</Label>
            <p className="mt-4 font-name text-6xl font-extrabold">{M.offer.price}</p>
            <p className="mt-1 text-[#5C0F24]/75">{M.offer.installments}</p>
            <ul className="mt-6 border-t border-[#5C0F24]/20">
              {M.offer.includes.map((t) => (
                <li key={t} className="border-b border-[#5C0F24]/20 py-3 text-sm">{t}</li>
              ))}
            </ul>
            <Cta className="mt-6 w-full bg-[#5C0F24] px-6 py-4 text-[#FAF6F0]" />
            <p className="mt-3 text-xs text-[#5C0F24]/60">{M.offer.scarcity}</p>
          </div>
        </section>

        <section className="pb-14">
          <Label>Dúvidas</Label>
          <Title>Antes de fechar.</Title>
          <div className="mt-8 border-t border-[#5C0F24]/20">
            <Faq itemClass="border-b border-[#5C0F24]/20 py-5" answerClass="text-[#5C0F24]/75" />
          </div>
        </section>
      </div>

      <section className="bg-[#5C0F24] py-14 text-[#FAF6F0]">
        <div className="mx-auto max-w-md px-5">
          <Title light>{M.final.title}</Title>
          <p className="mt-5 text-[#FAF6F0]/80">{M.final.text}</p>
          <Cta className="mt-8 w-full bg-[#FAF6F0] px-6 py-4 text-[#5C0F24]" />
        </div>
      </section>
    </main>
  );
}
