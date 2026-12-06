"use client";

import { useState, type CSSProperties } from "react";
import { WHATSAPP_NUMBER } from "@/lib/data/placeholders";

// Fluxo "Contratar a Rafa" (design do Claude Design): 4 perguntas, depois um
// resumo com vídeos parecidos do portfólio e o briefing pronto pro WhatsApp.

const C = {
  bg: "#F4F2EE",
  ink: "#1D1C1A",
  green: "#3F7A55",
  muted: "#6B675F",
  body: "#57534B",
  chip: "#E8E4DC",
  line: "#D6D1C7",
  photo: "#CFC6BA",
  error: "#A8402E",
  disabled: "#B9B4AA",
};
const SANS = "var(--font-dm-sans), system-ui, sans-serif";
const MONO = "var(--font-dm-mono), ui-monospace, monospace";

// [id do YouTube, título, formato, nicho]
const V: [string, string, string, string][] = [
  ["tYM3Yfi7EDk", "Pantene", "anúncio", "Beleza"],
  ["jzVlIs5gl4M", "Dove", "problema x solução", "Beleza"],
  ["LQi8DaLHtX4", "Corte de Cabelo", "storytelling", "Beleza"],
  ["Q8l1Uz9UX5k", "Protetor Solar La Roche-Posay", "dica", "Beleza"],
  ["funWzRJraI4", "Blush Rare Beauty", "review", "Beleza"],
  ["JPZnVicxNf4", "Skincare", "orgânico", "Beleza"],
  ["MMxeHitAygg", "Novo Mundo: Black Friday", "anúncio", "Tecnologia"],
  ["-SdnFZ25Idg", "Aplicativo de Fotos", "tutorial", "Tecnologia"],
  ["gXb65Jqo8i8", "Fone QCY", "depoimento", "Tecnologia"],
  ["es3NwubhE_A", "MDC Store", "anúncio", "Tecnologia"],
  ["7ebhVxDstu4", "E-lens", "educativo", "Saúde"],
  ["As-pzAEsqsg", "Personal Trainer", "storytelling", "Saúde"],
  ["pyr8yv1Abjc", "Processo de Emagrecimento", "storytelling", "Saúde"],
  ["QC6agZ_TC0U", "Itens Shopee", "unboxing", "Casa"],
  ["7C3w2l48Juk", "DIY", "casa e jardinagem", "Casa"],
  ["G4JGN3jncUw", "Don Cream", "anúncio", "Alimentação"],
];
const thumb = (id: string) => `https://img.youtube.com/vi/${id}/hqdefault.jpg`;

type Key = "obj" | "niche" | "fmt";
const QS: { q: string; hint: string; key: Key; multi?: boolean; opts: [string, string][] }[] = [
  {
    q: "Qual o objetivo do conteúdo?",
    hint: "Escolha um.",
    key: "obj",
    opts: [
      ["Vender em anúncio", "Criativos pra tráfego pago e performance"],
      ["Engajar no orgânico", "Publicação no perfil da marca ou no meu"],
      ["Lançar um produto", "Unboxing, review e primeira impressão"],
      ["Conteúdo pro site", "Depoimentos pra e-commerce e marketplace"],
    ],
  },
  {
    q: "Qual o nicho da marca?",
    hint: "Escolha um.",
    key: "niche",
    opts: [
      ["Beleza", "Cabelo, skincare, maquiagem"],
      ["Saúde", "Bem-estar, treino, lentes"],
      ["Tecnologia", "Apps, eletrônicos, varejo"],
      ["Casa", "Decoração, utilidades"],
      ["Alimentação", "Comidas e bebidas"],
      ["Outro", "Me conta no final"],
    ],
  },
  {
    q: "Quais formatos te interessam?",
    hint: "Pode escolher vários.",
    key: "fmt",
    multi: true,
    opts: [
      ["Anúncio", "Vídeo publicitário pra tráfego pago"],
      ["UGC", "Vídeo estilo depoimento real"],
      ["Publicidade no perfil", "Post no meu Instagram ou TikTok"],
      ["Stories", "Até 1.000 visualizadores"],
      ["UGC Canvas", "Criativos estáticos pra anúncio"],
      ["Videomaker", "Captação em eventos e lojas"],
      ["Não sei ainda", "Quero uma recomendação"],
    ],
  },
];
const DEADLINES = ["Essa semana", "Em até 30 dias", "Sem pressa"];
const BUDGETS = ["Até R$ 500", "R$ 500–1.500", "R$ 1.500–3.000", "Acima de R$ 3.000", "Ainda não tenho"];
const FAQ: [string, string][] = [
  ["Como posso usar o conteúdo?", "Redes sociais, tráfego pago, catálogos, sites, e-commerces e marketplaces."],
  ["Por quanto tempo?", "Uso vitalício pra redes sociais e alguns meses pra tráfego pago, a combinar por campanha."],
  ["Tem exclusividade?", "Exclusividade de nicho é possível, com conversa e investimento extra."],
  ["Qual o prazo de entrega?", "Até 7 dias úteis depois que o produto chega. Expresso em 48h, sob consulta."],
];
const PROOF = ["+80 marcas", "+110 campanhas", "435K views Nivea", "entrega em 7 dias", "emito nota fiscal"];
const BRANDS = "Dove · Pantene · Eudora · Riachuelo · E-lens · Growth · Herbéra · Peça Rara · Novo Mundo";

const label: CSSProperties = {
  font: `500 11px ${MONO}`,
  color: C.green,
  textTransform: "uppercase",
  letterSpacing: ".08em",
};
const title: CSSProperties = {
  font: `600 30px/1.08 ${SANS}`,
  letterSpacing: "-.025em",
  marginTop: 8,
  textWrap: "balance",
};

function Pill({ on, children, onClick }: { on: boolean; children: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        height: 40,
        padding: "0 14px",
        borderRadius: 99,
        border: `1.5px solid ${on ? C.ink : C.line}`,
        background: on ? C.ink : "transparent",
        color: on ? C.bg : C.ink,
        font: `600 13px ${SANS}`,
        cursor: "pointer",
      }}
    >
      {children}
    </button>
  );
}

export function ContratarFlow() {
  const [step, setStep] = useState(0);
  const [obj, setObj] = useState<string | null>(null);
  const [niche, setNiche] = useState<string | null>(null);
  const [fmt, setFmt] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [deadline, setDeadline] = useState<string | null>(null);
  const [budget, setBudget] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [err, setErr] = useState(false);
  const [faq, setFaq] = useState(-1);
  const [vid, setVid] = useState<{ id: string; title: string } | null>(null);

  function go(next: number) {
    setStep(next);
    setErr(false);
    window.scrollTo({ top: 0 });
  }

  const q = step >= 1 && step <= 3 ? QS[step - 1] : null;
  const answers: Record<Key, string | string[] | null> = { obj, niche, fmt };
  const has = step === 0 || step === 4 || (q ? (q.multi ? fmt.length > 0 : !!answers[q.key]) : true);

  function choose(key: Key, value: string) {
    if (key === "fmt") setFmt((list) => (list.includes(value) ? list.filter((x) => x !== value) : [...list, value]));
    else if (key === "obj") setObj(value);
    else setNiche(value);
  }

  function next() {
    if (!has) return;
    if (step === 4 && (!name.trim() || !brand.trim())) return setErr(true);
    go(step + 1);
  }

  function restart() {
    setObj(null);
    setNiche(null);
    setFmt([]);
    setName("");
    setBrand("");
    setDeadline(null);
    setBudget(null);
    setNote("");
    setFaq(-1);
    go(0);
  }

  let recs = V.filter((v) => v[3] === niche);
  if (obj === "Vender em anúncio") recs = [...recs.filter((v) => v[2] === "anúncio"), ...recs.filter((v) => v[2] !== "anúncio")];
  if (recs.length < 4) recs = [...recs, ...V.filter((v) => v[3] !== niche && v[2] === "anúncio")];

  const lines = [
    `Olá Rafa! Sou ${name.trim()}, da marca ${brand.trim()}. Quero contratar você.`,
    "",
    `Objetivo: ${obj}`,
    `Nicho: ${niche}`,
    `Formatos: ${fmt.join(", ")}`,
  ];
  if (deadline) lines.push(`Prazo: ${deadline}`);
  if (budget) lines.push(`Orçamento: ${budget}`);
  if (note.trim()) lines.push(`Detalhes: ${note.trim()}`);
  const wa = `https://wa.me/55${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;

  const stepLabel = step === 0 ? "Para marcas" : step === 5 ? "Briefing pronto" : `Passo ${step} de 4`;
  const errBorder = (v: string) => (err && !v.trim() ? C.error : C.line);
  const input: CSSProperties = {
    height: 52,
    borderRadius: 14,
    background: "#FFFFFF",
    padding: "0 14px",
    font: `400 16px ${SANS}`,
    color: C.ink,
    outline: "none",
  };
  const fieldLabel: CSSProperties = { display: "flex", flexDirection: "column", gap: 6, font: `600 13px ${SANS}` };

  const summary = [
    { k: "Marca", v: brand },
    { k: "Objetivo", v: obj ?? "" },
    { k: "Nicho", v: niche ?? "" },
    { k: "Formatos", v: fmt.join(", ") },
    { k: "Prazo", v: deadline ?? "A combinar" },
    { k: "Orçamento", v: budget ?? "A combinar" },
  ];

  return (
    <div style={{ minHeight: "100vh", display: "flex", justifyContent: "center", background: C.bg, color: C.ink, fontFamily: SANS }}>
      <div style={{ position: "relative", width: "100%", maxWidth: 480, minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        {/* Topo fixo com progresso */}
        <div style={{ position: "sticky", top: 0, zIndex: 5, background: C.bg, padding: "16px 22px 12px", display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <a
              href="/"
              aria-label="Voltar pro link da bio"
              style={{ width: 40, height: 40, borderRadius: "50%", background: `${C.photo} url('/images/foto-principal.jpg') center/cover`, flex: "none" }}
            />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ font: `600 15px ${SANS}` }}>Rafa Nunes</div>
              <div style={{ font: `400 11.5px ${MONO}`, color: C.muted }}>UGC creator · +80 marcas</div>
            </div>
            <span style={{ font: `500 11px ${MONO}`, color: C.muted, whiteSpace: "nowrap" }}>{stepLabel}</span>
          </div>
          <div style={{ height: 3, borderRadius: 2, background: "#E2DED6", overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${(step / 5) * 100}%`, background: C.green, transition: "width .35s" }} />
          </div>
        </div>

        <div style={{ flex: 1, padding: "12px 22px 130px" }}>
          {step === 0 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              <div
                style={{
                  aspectRatio: "4 / 4.2",
                  borderRadius: 24,
                  overflow: "hidden",
                  background: `${C.photo} url('/images/fotos/foto-estudio-bege.jpg') center 25% / cover`,
                }}
                role="img"
                aria-label="Rafa Nunes"
              />
              <div style={{ font: `600 34px/1.05 ${SANS}`, letterSpacing: "-.025em", textWrap: "balance" }}>
                Sua marca quer vídeos que vendem?
              </div>
              <div style={{ font: `400 15.5px/1.5 ${SANS}`, color: C.body, textWrap: "pretty" }}>
                Responda 4 perguntas rápidas. No final eu te mostro trabalhos parecidos que já fiz e você me manda o briefing pronto no WhatsApp.
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {PROOF.map((p) => (
                  <span key={p} style={{ padding: "7px 11px", borderRadius: 8, background: C.chip, font: `500 11.5px ${MONO}` }}>
                    {p}
                  </span>
                ))}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <span style={{ ...label, color: C.muted }}>Já trabalhei com</span>
                <span style={{ font: `500 14px/1.6 ${SANS}`, color: C.body }}>{BRANDS}</span>
              </div>
              <a href="/portfolio" style={{ font: `500 13px ${SANS}`, color: C.green, textDecoration: "underline", textUnderlineOffset: 4 }}>
                Prefiro ver o portfólio completo antes
              </a>
            </div>
          )}

          {q && (
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div>
                <div style={label}>{stepLabel}</div>
                <div style={title}>{q.q}</div>
                <div style={{ font: `400 14px ${SANS}`, color: C.body, marginTop: 6 }}>{q.hint}</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {q.opts.map(([l, sub]) => {
                  const on = q.multi ? fmt.includes(l) : answers[q.key] === l;
                  return (
                    <button
                      key={l}
                      type="button"
                      onClick={() => choose(q.key, l)}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 14,
                        textAlign: "left",
                        padding: 16,
                        borderRadius: 16,
                        border: `1.5px solid ${on ? C.green : C.line}`,
                        background: on ? "#FFFFFF" : "transparent",
                        color: C.ink,
                        cursor: "pointer",
                      }}
                    >
                      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 3 }}>
                        <span style={{ font: `600 15.5px ${SANS}` }}>{l}</span>
                        <span style={{ font: `400 13px/1.4 ${SANS}`, color: C.muted }}>{sub}</span>
                      </div>
                      <span
                        style={{
                          width: 22,
                          height: 22,
                          flex: "none",
                          borderRadius: q.multi ? 6 : "50%",
                          border: `1.5px solid ${on ? C.green : C.line}`,
                          background: on ? C.green : "transparent",
                          color: "#fff",
                          display: "grid",
                          placeItems: "center",
                          fontSize: 12,
                        }}
                      >
                        {on ? "✓" : ""}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 4 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div>
                <div style={label}>Passo 4 de 4</div>
                <div style={title}>Sobre você e a marca</div>
                <div style={{ font: `400 14px ${SANS}`, color: C.body, marginTop: 6 }}>Só pra eu saber com quem estou falando.</div>
              </div>
              <label style={fieldLabel}>
                Seu nome
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Como posso te chamar?"
                  style={{ ...input, border: `1.5px solid ${errBorder(name)}` }}
                />
              </label>
              <label style={fieldLabel}>
                Marca
                <input
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  placeholder="Nome ou @ da marca"
                  style={{ ...input, border: `1.5px solid ${errBorder(brand)}` }}
                />
              </label>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <span style={{ font: `600 13px ${SANS}` }}>Pra quando você precisa?</span>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {DEADLINES.map((d) => (
                    <Pill key={d} on={deadline === d} onClick={() => setDeadline(deadline === d ? null : d)}>
                      {d}
                    </Pill>
                  ))}
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <span style={{ font: `600 13px ${SANS}` }}>Você já tem um orçamento definido?</span>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {BUDGETS.map((d) => (
                    <Pill key={d} on={budget === d} onClick={() => setBudget(budget === d ? null : d)}>
                      {d}
                    </Pill>
                  ))}
                </div>
              </div>
              <label style={fieldLabel}>
                Algo mais? <span style={{ fontWeight: 400, color: C.muted, marginTop: -4 }}>Opcional</span>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Produto, quantidade de vídeos, referências…"
                  rows={3}
                  style={{
                    borderRadius: 14,
                    border: `1.5px solid ${C.line}`,
                    background: "#FFFFFF",
                    padding: "12px 14px",
                    font: `400 15px/1.4 ${SANS}`,
                    color: C.ink,
                    outline: "none",
                    resize: "none",
                  }}
                />
              </label>
              {err && <span style={{ font: `600 13px ${SANS}`, color: C.error }}>Preencha seu nome e a marca pra continuar.</span>}
            </div>
          )}

          {step === 5 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <div>
                <div style={label}>Pronto, {name.trim().split(" ")[0]}</div>
                <div style={title}>Já fiz algo bem parecido.</div>
              </div>
              <div style={{ padding: 18, borderRadius: 18, background: C.ink, color: C.bg, display: "flex", flexDirection: "column", gap: 12 }}>
                {summary.map((r) => (
                  <div key={r.k} style={{ display: "flex", justifyContent: "space-between", gap: 16, font: `400 13.5px ${SANS}` }}>
                    <span style={{ color: "#A8A39A", flex: "none" }}>{r.k}</span>
                    <span style={{ fontWeight: 600, textAlign: "right" }}>{r.v}</span>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => go(1)}
                  style={{
                    font: `600 12.5px ${SANS}`,
                    color: "#9FCBAE",
                    cursor: "pointer",
                    paddingTop: 10,
                    borderTop: "1px solid #3A3833",
                    background: "none",
                    textAlign: "left",
                  }}
                >
                  Editar respostas
                </button>
              </div>
              <div style={{ font: `600 16px ${SANS}` }}>Referências do portfólio</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {recs.slice(0, 4).map(([id, t, f]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setVid({ id, title: t })}
                    style={{ cursor: "pointer", display: "flex", flexDirection: "column", gap: 6, background: "none", padding: 0, textAlign: "left", color: C.ink }}
                  >
                    <div style={{ width: "100%", aspectRatio: "9 / 13", borderRadius: 14, background: `${C.photo} url('${thumb(id)}') center/cover`, position: "relative" }}>
                      <span style={{ position: "absolute", top: 8, left: 8, padding: "3px 7px", borderRadius: 6, background: C.bg, font: `500 10px ${MONO}`, textTransform: "uppercase" }}>
                        {f}
                      </span>
                      <span
                        style={{
                          position: "absolute",
                          left: 8,
                          bottom: 8,
                          width: 30,
                          height: 30,
                          borderRadius: "50%",
                          background: "rgba(244,242,238,.92)",
                          display: "grid",
                          placeItems: "center",
                          fontSize: 10,
                        }}
                      >
                        ▶
                      </span>
                    </div>
                    <span style={{ font: `600 13px/1.25 ${SANS}` }}>{t}</span>
                  </button>
                ))}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <div style={{ font: `600 16px ${SANS}`, marginBottom: 6 }}>Dúvidas comuns</div>
                {FAQ.map(([qq, a], i) => (
                  <button
                    key={qq}
                    type="button"
                    onClick={() => setFaq(faq === i ? -1 : i)}
                    style={{
                      padding: "14px 0",
                      borderTop: `1px solid #DDD8CF`,
                      cursor: "pointer",
                      display: "flex",
                      flexDirection: "column",
                      gap: 6,
                      background: "none",
                      textAlign: "left",
                      color: C.ink,
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", gap: 10, width: "100%", font: `600 14.5px ${SANS}` }}>
                      <span>{qq}</span>
                      <span>{faq === i ? "−" : "+"}</span>
                    </div>
                    {faq === i && <span style={{ font: `400 14px/1.5 ${SANS}`, color: C.body }}>{a}</span>}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={restart}
                style={{ alignSelf: "center", font: `500 13px ${SANS}`, color: C.body, cursor: "pointer", padding: 6, background: "none" }}
              >
                ↺ Recomeçar
              </button>
            </div>
          )}
        </div>

        {/* Barra de ação fixa */}
        <div
          style={{
            position: "fixed",
            bottom: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: "100%",
            maxWidth: 480,
            boxSizing: "border-box",
            zIndex: 5,
            padding: "16px 22px 26px",
            display: "flex",
            gap: 10,
            background: `linear-gradient(rgba(244,242,238,0), ${C.bg} 30%)`,
          }}
        >
          {step > 0 && (
            <button
              type="button"
              onClick={() => go(step - 1)}
              aria-label="Voltar"
              style={{ width: 56, height: 56, flex: "none", borderRadius: 16, border: "1.5px solid #CFC9BE", background: C.bg, color: C.ink, font: `600 18px ${SANS}`, cursor: "pointer" }}
            >
              ←
            </button>
          )}
          {step < 5 ? (
            <button
              type="button"
              onClick={next}
              style={{ flex: 1, height: 56, borderRadius: 16, border: 0, background: has ? C.ink : C.disabled, color: C.bg, font: `600 15.5px ${SANS}`, cursor: "pointer" }}
            >
              {step === 0 ? "Quero contratar a Rafa" : step === 4 ? "Ver meu briefing" : "Continuar"}
            </button>
          ) : (
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              style={{ flex: 1, height: 56, borderRadius: 16, background: C.green, color: C.bg, display: "grid", placeItems: "center", textDecoration: "none", font: `600 15.5px ${SANS}` }}
            >
              Enviar briefing no WhatsApp
            </a>
          )}
        </div>

        {vid && (
          <div
            onClick={() => setVid(null)}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 10,
              background: "rgba(29,28,26,.92)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 14,
              padding: 20,
            }}
          >
            <iframe
              src={`https://www.youtube.com/embed/${vid.id}?autoplay=1&rel=0`}
              title={vid.title}
              allow="autoplay; encrypted-media"
              allowFullScreen
              style={{ width: "min(320px, 86vw)", aspectRatio: "9 / 16", maxHeight: "78vh", border: 0, borderRadius: 18, background: "#000" }}
            />
            <span style={{ color: C.bg, font: `500 12px ${MONO}` }}>{vid.title} · toque fora pra fechar</span>
          </div>
        )}
      </div>
    </div>
  );
}
