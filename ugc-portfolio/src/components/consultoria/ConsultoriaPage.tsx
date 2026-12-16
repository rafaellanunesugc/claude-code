import Image from "next/image";
import { Check } from "lucide-react";
import { CONSULTORIA_PAGE as C } from "@/lib/data/consultoria";
import { MENTORIA_PAGE } from "@/lib/data/mentoria";
import { TestimonialsCarousel } from "@/components/mentoria/TestimonialsCarousel";
import { Accent, FaqList, Label, LinkButton, Title, bg, card, ctaClass, section, serif, wrap } from "@/components/mentoria/noite";

const pad = (n: number) => String(n).padStart(2, "0");

function Cta({ className }: { className: string }) {
  return (
    <LinkButton href={C.ctaHref} className={className}>
      {C.cta}
    </LinkButton>
  );
}

// Página /consultoria · consultoria de conteúdo para profissionais liberais e empresárias.
// Mesmo visual da /mentoria. Os textos ficam em src/lib/data/consultoria.ts.
export function ConsultoriaPage() {
  return (
    <main className={`min-h-screen ${bg} font-sans text-[#F3E6DD]`}>
      {/* Abertura */}
      <section className="relative overflow-hidden">
        <header className={`${wrap} absolute inset-x-0 top-0 z-10 flex items-center justify-between py-5 md:static md:py-8`}>
          <a href="/" className="font-name text-lg font-extrabold uppercase md:text-xl">Rafa Nunes</a>
          <div className="flex items-center gap-4">
            <span className="rounded-full border border-[#F3E6DD]/30 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.25em]">Consultoria</span>
            <Cta className={`hidden text-sm md:inline-flex ${ctaClass} py-2.5`} />
          </div>
        </header>

        <div className={`${wrap} md:grid md:grid-cols-[1.1fr_1fr] md:items-center md:gap-12 md:pb-10`}>
          <div className="relative -mx-5 aspect-[3/4] overflow-hidden md:order-2 md:mx-0 md:aspect-[4/5]">
            <Image src="/images/foto-capa-2.png" alt="Rafa Nunes" fill sizes="(min-width: 768px) 50vw, 448px" className="object-cover object-top md:origin-[50%_30%] md:scale-[1.3]" priority />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A0A0F] via-[#1A0A0F]/30 to-transparent md:via-transparent" />
          </div>
          <div className="relative -mt-40 md:order-1 md:mt-0">
            <Label>{C.hero.eyebrow}</Label>
            <h1 className="mt-4 font-display text-[2.4rem] font-semibold leading-[1.02] tracking-tight md:text-6xl">
              Seus clientes já estão nas redes. <Accent>Falta eles te conhecerem.</Accent>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[#F3E6DD]/75 md:max-w-lg md:text-xl">{C.hero.text}</p>
            <Cta className={`mt-8 w-full md:w-auto md:px-10 ${ctaClass}`} />
            <div className="mt-8 grid grid-cols-3 gap-2 md:max-w-lg md:gap-3">
              {C.proof.map((p) => (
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
        {/* Por que conteúdo */}
        <section className={`${section} md:grid md:grid-cols-[1fr_1.2fr] md:gap-16`}>
          <div>
            <Label>Por que conteúdo</Label>
            <Title main={C.why.title} accent={C.why.accent} />
            <p className="mt-6 leading-relaxed text-[#F3E6DD]/75 md:text-lg">{C.why.text}</p>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 md:mt-0 md:gap-4">
            {C.why.reasons.map((r) => (
              <div key={r.title} className={`${card} p-5 md:p-7`}>
                <p className="font-display font-semibold md:text-lg">{r.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#F3E6DD]/70 md:text-base">{r.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Jornada: do seguidor ao cliente */}
        <section className={section}>
          <Label>Vender com conexão</Label>
          <Title main={C.journey.title} accent={C.journey.accent} />
          <ol className="mt-8 grid grid-cols-2 gap-3 md:mt-10 md:grid-cols-4 md:gap-4">
            {C.journey.steps.map((s, i) => (
              <li key={s.title} className={`${card} p-5 md:p-7`}>
                <span className={`${serif.className} text-3xl leading-none text-[#E7A9B4] md:text-5xl`}>{pad(i + 1)}</span>
                <p className="mt-3 font-display font-semibold md:text-lg">{s.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-[#F3E6DD]/70 md:text-base">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Profissões */}
        <section className={section}>
          <Label>Pra quem é</Label>
          <Title main="Conteúdo pensado" accent="pra sua profissão." />
          <div className="mt-8 grid gap-3 sm:grid-cols-2 md:mt-10 md:gap-4 lg:grid-cols-4">
            {C.professions.map((p) => (
              <div key={p.name} className={`${card} p-5 md:p-6`}>
                <p className={`${serif.className} text-2xl text-[#E7A9B4] md:text-3xl`}>{p.name}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#F3E6DD]/75 md:text-base">{p.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm leading-relaxed text-[#F3E6DD]/70 md:text-base">{C.professionsNote}</p>
        </section>

        {/* O que a gente trabalha */}
        <section className={section}>
          <Label>O que a gente trabalha</Label>
          <Title main="Do perfil" accent="ao agendamento." />
          <div className="md:mt-10 md:grid md:grid-cols-[1.3fr_1fr] md:gap-12">
            <ul className="mt-8 space-y-3 md:mt-0 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-4 md:space-y-0">
              {C.learn.map((t) => (
                <li key={t} className="flex gap-3 md:text-lg">
                  <Check className="mt-0.5 h-5 w-5 flex-none text-[#E7A9B4] md:mt-1" />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 self-start rounded-2xl border border-[#E7A9B4]/40 p-6 md:mt-0 md:p-8">
              <p className={`${serif.className} text-2xl leading-snug text-[#E7A9B4] md:text-3xl`}>{C.ethics.title}</p>
              <p className="mt-3 leading-relaxed text-[#F3E6DD]/80">{C.ethics.text}</p>
            </div>
          </div>
        </section>

        {/* Bônus: painel de gestão adaptado */}
        <section className={`${section} md:grid md:grid-cols-[1fr_1.5fr] md:items-center md:gap-14`}>
          <div>
            <Label>{C.panel.eyebrow}</Label>
            <Title main={C.panel.title} accent={C.panel.accent} />
            <p className="mt-6 leading-relaxed text-[#F3E6DD]/75 md:text-lg">{C.panel.text}</p>
            <ul className="mt-6 space-y-2.5">
              {C.panel.bullets.map((t) => (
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
                src="/images/mentoria/painel-dermatologista.jpg"
                alt="Painel de gestão de uma dermatologista com tarefas do dia, conteúdo da semana e faturamento"
                width={2000}
                height={1226}
                sizes="(min-width: 768px) 60vw, 100vw"
                className="h-auto w-full"
              />
            </div>
            <figcaption className="mt-3 text-xs text-[#F3E6DD]/50">{C.panel.caption}</figcaption>
          </figure>
        </section>

        {/* Como funciona */}
        <section className={section}>
          <Label>Como funciona</Label>
          <Title main="Feita sob medida" accent="pra você." />
          <div className="mt-8 space-y-3 md:mt-10 md:grid md:grid-cols-2 md:gap-4 md:space-y-0 lg:grid-cols-4">
            {C.steps.map((s, i) => (
              <div key={s.title} className={`${card} flex gap-4 p-5 md:flex-col md:p-7`}>
                <span className={`${serif.className} text-3xl leading-none text-[#E7A9B4] md:text-5xl`}>{pad(i + 1)}</span>
                <span>
                  <span className="block font-display font-semibold md:text-lg">{s.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-[#F3E6DD]/70 md:text-base">{s.text}</span>
                </span>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-[#E7A9B4]/40 p-6 md:p-8">
            <p className={`${serif.className} text-2xl leading-snug text-[#E7A9B4] md:text-3xl`}>{C.personal.title}</p>
            <p className="mt-3 leading-relaxed text-[#F3E6DD]/80 md:text-lg">{C.personal.text}</p>
          </div>
        </section>

        {/* Depoimentos */}
        <section className={section}>
          <Label>Quem já fez</Label>
          <Title main="Palavra" accent="das alunas." />
          <TestimonialsCarousel items={MENTORIA_PAGE.testimonials} serifClass={serif.className} />
        </section>

        {/* Sobre + vagas */}
        <section className={`${section} md:grid md:grid-cols-2 md:items-center md:gap-16`}>
          <div>
            <div className="flex items-center gap-4 md:block">
              <div className="relative h-20 w-20 flex-none overflow-hidden rounded-full ring-2 ring-[#E7A9B4] md:h-40 md:w-40">
                <Image src="/images/fotos/foto-estudio-bege.jpg" alt="Rafa Nunes" fill sizes="160px" className="object-cover" />
              </div>
              <div className="md:mt-8">
                <Label>Quem vai te acompanhar</Label>
                <p className={`${serif.className} mt-1 text-3xl text-[#F3E6DD] md:mt-3 md:text-5xl`}>{MENTORIA_PAGE.about.title}</p>
              </div>
            </div>
            <p className="mt-6 font-display text-xl font-semibold leading-snug md:text-2xl">
              {C.difference.title} <Accent>{C.difference.accent}</Accent>
            </p>
            <p className="mt-4 leading-relaxed text-[#F3E6DD]/80 md:text-lg">{C.difference.text}</p>
          </div>

          <div className="mt-16 rounded-3xl border border-[#E7A9B4]/40 bg-gradient-to-b from-[#5C0F24] to-[#2A0F16] p-7 text-center md:mt-0 md:p-10">
            <Label>Investimento</Label>
            <p className="mt-4 font-display text-6xl font-bold md:text-7xl">{C.offer.price}</p>
            <p className="mt-1 text-[#F3E6DD]/75 md:text-lg">{C.offer.installments}</p>
            <ul className="mt-6 space-y-2 text-left text-sm md:text-base">
              {C.offer.includes.map((t) => (
                <li key={t} className="flex gap-2">
                  <Check className="mt-0.5 h-4 w-4 flex-none text-[#E7A9B4]" />
                  {t}
                </li>
              ))}
            </ul>
            <Cta className={`mt-7 w-full ${ctaClass}`} />
            <p className="mt-3 text-xs text-[#F3E6DD]/60 md:text-sm">{C.offer.scarcity}</p>
          </div>
        </section>

        {/* Dúvidas */}
        <section className="py-16 md:mx-auto md:max-w-3xl md:py-28">
          <Label>Dúvidas</Label>
          <Title main="Antes de" accent="começar." />
          <div className="mt-8">
            <FaqList items={C.faq} itemClass={`${card} p-5 md:p-6 md:text-lg`} answerClass="text-sm text-[#F3E6DD]/75 md:text-base" />
          </div>
        </section>
      </div>

      {/* Fechamento */}
      <section className="border-t border-[#F3E6DD]/10 py-16 text-center md:py-28">
        <div className="mx-auto max-w-md px-5 md:max-w-2xl">
          <h2 className="font-display text-3xl font-semibold leading-tight md:text-6xl">
            O seu conhecimento merece <Accent>ser visto.</Accent>
          </h2>
          <p className="mt-4 text-[#F3E6DD]/75 md:text-lg">{C.final.text}</p>
          <Cta className={`mt-8 w-full md:w-auto md:px-12 ${ctaClass}`} />
          <p className="mt-8 text-sm text-[#F3E6DD]/60">
            Quer viver de criação de conteúdo e trabalhar com marcas?{" "}
            <a href="/mentoria" className="font-semibold text-[#E7A9B4] underline underline-offset-4">
              Conheça a mentoria
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
