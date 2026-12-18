// Checklist do dia: as tarefas de criadora de conteúdo, marcadas a cada dia, zeradas à meia-noite.
const TASKS = ["Gravar o Reels", "Editar o vídeo", "Postar no feed", "Fazer stories", "Responder DMs", "Mandar proposta"];
const N = TASKS.length;

const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const dayOf = (when, zone) => {
  if (typeof when === "string" && /^\d{4}-\d{2}-\d{2}([T ][\d:.]+)?$/.test(when)) return dayAt(+when.slice(0, 4), +when.slice(5, 7), +when.slice(8, 10));
  if (typeof when === "number" && Math.abs(when) < 1e7) return when;
  const date = new Date(typeof when === "number" && when >= 1e9 && when < 4e9 ? when * 1000 : when ?? NaN), p = {};
  if (isNaN(date)) return NaN;
  for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date)) p[type] = +value;
  return dayAt(p.year, p.month, p.day);
};
const sayDay = (day, locale, options = { weekday: "short", month: "short", day: "numeric" }) => formatOf(locale, { ...options, timeZone: "UTC" }).format(new Date(day * DAY));
const midnights = (now, n = 3) => Array.from({ length: n }, (_, i) => { const d = new Date(now); return { at: new Date(d.getFullYear(), d.getMonth(), d.getDate() + i + 1).getTime() + 1000, state: {} }; });

const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const system = ({ ground = { light: "#FFFFFF", dark: "#1F1F1F" }, well = { light: "#F4F4F4", dark: "#2C2C2C" }, ink = { light: "#1A1A1A", dark: "#EFEFEF" }, gray = { light: "#1A1A1AB3", dark: "#EFEFEFB3" }, accent = ink, muted = { light: "#1A1A1A9E", dark: "#EFEFEF8C" } } = {}) => {
  const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: ink, lineLimit: 1, ...o }), pill = (label, color, { icon, font = 15, ...o }) => HStack({ spacing: 6, clip: "capsule", ...o }, icon ? Icon(icon, { font: 17, weight: "semibold", color }) : null, t(label, font, "semibold", { color, padding: { trailing: icon ? 4 : 0 } }));
  return { ground, well, ink, gray, accent, muted, t, second: (s, font = 15, o = {}) => t(s, font, "regular", { color: gray, ...o }),
    main: (label, action, args, o = {}) => Button({ action, args }, pill(label, ground, { height: 40, padding: { horizontal: 16 }, background: ink, ...o })),
    quiet: (label, action, args, o = {}) => Button({ action, args }, pill(label, ink, { height: 32, padding: { horizontal: 12 }, border: { color: { color: ink, opacity: 0.2 }, width: 1 }, ...o })),
    hero: (label, value, font = 34, o = {}) => VStack({ align: "leading", spacing: 2 }, t(label, 15, "regular", { color: gray }), t(value, font, "bold", { contentTransition: "numericText", accentable: true, ...o })),
    box: (o, ...kids) => VStack({ align: "leading", spacing: 6, padding: 12, background: well, cornerRadius: 16, ...o }, kids),
    root: { containerBackground: { linear: [ground, ground] }, tint: accent, color: ink, lineGap: 3, padding: 4, ...FULL } }; };

const S = system({ ground: { light: "#045A7E", dark: "#003A54" }, well: { light: "#014867", dark: "#012A3E" }, ink: { light: "#FFFFFF", dark: "#FFFFFF" }, gray: { light: "#FFFFFFC7", dark: "#FFFFFFB8" }, accent: { light: "#FED48C", dark: "#FED48C" }, muted: { light: "#FFFFFFBF", dark: "#FFFFFF9E" } });
const { t, second, hero, main, box } = S;
const ACC = S.accent, FAINT = { color: "#FFFFFF", opacity: 0.25 };
const LEFT = { maxWidth: "infinity", frameAlign: "leading" }, WIDE = { maxWidth: "infinity", margin: { horizontal: -4, bottom: -4 } };

const today = ctx => dayOf(ctx.now, ctx.timeZone);
const doneOf = ctx => (ctx.state.log || {})[today(ctx)] || [];
const leftWord = n => (n === 0 ? "Tudo feito" : n === 1 ? "1 falta" : n + " faltam");

widget = {
  layout: 2,
  initialState: { log: {} },
  refreshMinutes: 720,
  timeline(ctx) { return midnights(ctx.now); },
  actions: {
    toggle(ctx, a) {
      const d = today(ctx), log = { ...(ctx.state.log || {}) }, cur = log[d] || [];
      log[d] = cur.includes(a.name) ? cur.filter(n => n !== a.name) : [...cur, a.name];
      for (const k of Object.keys(log)) if (+k < d - 30) delete log[k];
      ctx.state.log = log;
    },
    reset(ctx) { ctx.state.log = { ...(ctx.state.log || {}), [today(ctx)]: [] }; },
  },
  lockScreen: {
    circular: ctx => Gauge({ value: doneOf(ctx).length, min: 0, max: N, valueLabel: String(doneOf(ctx).length), label: "Feitas", style: "circularCapacity" }),
    rectangular: ctx => VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" },
      Text("Checklist do dia", { font: 15, weight: "semibold", lineLimit: 1 }),
      Text(doneOf(ctx).length + " de " + N + " feitas", { font: 15, lineLimit: 1, minScale: 0.6 }),
      Progress({ value: doneOf(ctx).length, total: N })),
    inline: ctx => Text("Checklist: " + leftWord(N - doneOf(ctx).length).toLowerCase()),
  },
  extraWide: ctx => widget.render(ctx),
  render(ctx) {
    const f = ctx.family, W = ctx.width, H = ctx.height, done = doneOf(ctx), left = N - done.length;
    const open = TASKS.filter(n => !done.includes(n));
    const root = { ...S.root, align: "leading", spacing: 0 };

    // The motif: story bars, one segment per task, filled when done.
    const bars = (o = {}) => HStack({ spacing: 4, maxWidth: "infinity", label: done.length + " de " + N + " feitas", ...o },
      TASKS.map(n => Capsule({ fill: done.includes(n) ? ACC : FAINT, height: 6, maxWidth: "infinity" })));
    const tick = (on, name, font = 20) => Icon(on ? "check-circle" : "circle", { style: on ? "fill" : "regular", font, color: on ? ACC : S.gray, label: (on ? "Feita, " : "A fazer, ") + name });
    const row = (h, font = 15) => name => { const on = done.includes(name);
      return Button({ action: "toggle", args: { name } }, HStack({ spacing: font > 13 ? 12 : 8, height: h, maxWidth: "infinity" },
        tick(on, name, font > 13 ? 20 : 17), on ? t(name, font, "regular", { color: S.muted, ...LEFT }) : t(name, font, "semibold", LEFT))); };
    const again = main("Recomeçar", "reset", undefined, WIDE);
    const resetBtn = Button({ action: "reset", hidden: !done.length }, HStack({ spacing: 6, height: 32, padding: { horizontal: 12 }, clip: "capsule", border: { color: FAINT, width: 1 } },
      Icon("arrow-counter-clockwise", { font: 17, weight: "semibold", color: S.ink }), t("Recomeçar", 15, "semibold", { padding: { trailing: 4 } })));
    const history = (w, barH) => {
      const d0 = today(ctx), days = Array.from({ length: 7 }, (_, i) => d0 - 6 + i), cw = Math.min(28, (w - 6 * 8) / 7);
      return VStack({ align: "leading", spacing: 8, maxWidth: "infinity" },
        t("Últimos 7 dias", 15, "semibold"),
        HStack({ spacing: 0, maxWidth: "infinity" }, days.map(d => { const c = ((ctx.state.log || {})[d] || []).length, isToday = d === d0;
          return VStack({ spacing: 4, maxWidth: "infinity" },
            ZStack({ align: "bottom", width: cw, height: barH, label: sayDay(d, ctx.locale, { weekday: "long" }) + ": " + c + " de " + N },
              Capsule({ fill: c > 0 || isToday ? ACC : FAINT, opacity: c > 0 || isToday ? 1 : 1, width: cw, height: Math.max(cw / 3, c / N * barH) })),
            t(sayDay(d, ctx.locale, { weekday: "narrow" }), 13, isToday ? "semibold" : "regular", { color: isToday ? S.ink : S.muted })); })));
    };

    if (f === "small") return VStack(root, bars(), VStack({ height: 12 }),
      hero("Checklist", leftWord(left), 28, { minScale: 0.8 }), Spacer({ minLength: 0 }),
      left ? Button({ action: "toggle", args: { name: open[0] } }, box({ height: 40, padding: { horizontal: 10 }, ...WIDE },
        HStack({ spacing: 8, height: 40 }, tick(false, open[0], 17), t(open[0], 13, "semibold", { lineLimit: 2, ...LEFT })))) : again);

    if (f === "medium") return HStack({ ...root, align: "top", spacing: 16 },
      VStack({ align: "leading", spacing: 0, width: 130, maxHeight: "infinity" },
        hero("Checklist", leftWord(left), 28, { minScale: 0.8 }), Spacer({ minLength: 0 }),
        second(done.length + " de " + N + " feitas", 13), VStack({ height: 8 }), bars()),
      left ? VStack({ ...FULL, margin: { vertical: -4 } }, List({ id: "tasks", spacing: 0 },
          Header({ height: 32 }, t("Hoje", 15, "semibold", { minScale: 0.9, ...LEFT })), TASKS.map(row((H - 64) / 3, 13))))
        : VStack({ align: "leading", spacing: 4, ...FULL }, t("Dia concluído", 17, "semibold"), second("Tudo marcado", 13), Spacer({ minLength: 0 }), again));

    const top = VStack({ align: "leading", spacing: 0, maxWidth: "infinity", height: 81, frameAlign: "top" }, bars(), VStack({ height: 16 }),
      HStack({ align: "bottom", spacing: 8, maxWidth: "infinity", height: 59 }, hero("Checklist do dia", leftWord(left), 34, { minScale: 0.8, height: 41 }), Spacer({ minLength: 0 }), resetBtn));
    const week = () => { const d0 = today(ctx), bw = 76;
      return VStack({ align: "leading", spacing: 0, width: 112, maxHeight: "infinity", frameAlign: "top" },
        VStack({ height: 32, frameAlign: "leading", maxWidth: "infinity" }, t("Semana", 15, "semibold")),
        Array.from({ length: 7 }, (_, i) => d0 - 6 + i).map(d => { const c = ((ctx.state.log || {})[d] || []).length, isToday = d === d0;
          return HStack({ spacing: 8, height: 40, maxWidth: "infinity", label: sayDay(d, ctx.locale, { weekday: "long" }) + ": " + c + " de " + N },
            t(sayDay(d, ctx.locale, { weekday: "narrow" }), 13, isToday ? "semibold" : "regular", { color: isToday ? S.ink : S.muted, width: 16, frameAlign: "leading" }),
            HStack({ width: bw, frameAlign: "leading" }, Capsule({ fill: c > 0 || isToday ? ACC : FAINT, height: 10, width: Math.max(10, c / N * bw) }))); }));
    };
    const TOP = 6 + 16 + 59 + 16;

    if (f === "extraWide") {
      const colW = (W - 40 - 32) / 2;
      return HStack({ ...root, align: "top", spacing: 32 },
        VStack({ align: "leading", spacing: 0, width: colW, maxHeight: "infinity" }, top, Spacer({ minLength: 16 }), history(colW, 72)),
        VStack({ width: colW, maxHeight: "infinity" }, List({ id: "tasks", spacing: 0 }, TASKS.map(row(Math.min(56, (H - 40) / N))))));
    }
    const xl = f === "extraLarge";
    const h = Math.min(56, (H - 40 - TOP) / N);
    const list = VStack({ maxWidth: "infinity", height: h * N, frameAlign: "top" }, List({ id: "tasks", spacing: 0 }, TASKS.map(row(h))));
    return VStack(root, top, VStack({ height: 16 }),
      xl ? HStack({ align: "top", spacing: 16, maxWidth: "infinity" }, list, week()) : list, Spacer({ minLength: 0 }));
  },
};
