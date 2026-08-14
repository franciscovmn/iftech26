const PptxGenJS = require("pptxgenjs");

const pptx = new PptxGenJS();
pptx.layout = "LAYOUT_WIDE";
pptx.author = "Francisco Viana Maia Neto e Victor Alexsander Véras Moreira";
pptx.subject = "Minicurso IFTech 2026 sobre agentes de IA, n8n e Claude Code";
pptx.title = "O Novo Desenvolvedor";
pptx.company = "IFTech 2026 — IFPB Campus João Pessoa";
pptx.lang = "pt-BR";
pptx.theme = {
  headFontFace: "Avenir Next",
  bodyFontFace: "Avenir Next",
  lang: "pt-BR",
};
pptx.defineLayout({ name: "IFTECH_WIDE", width: 13.333, height: 7.5 });
pptx.layout = "IFTECH_WIDE";

const C = {
  bg: "090B0F",
  panel: "11151C",
  panel2: "171C24",
  ink: "F5F1E8",
  muted: "9AA3B2",
  line: "2B323E",
  orange: "FF6B35",
  lime: "C7F34F",
  green: "47D597",
  red: "FF5D6C",
  white: "FFFFFF",
  black: "000000",
};

const FONT = {
  sans: "Avenir Next",
  mono: "Menlo",
};

const SW = 13.333;
const SH = 7.5;
const M = 0.62;

function addText(slide, text, x, y, w, h, opts = {}) {
  slide.addText(text, {
    x, y, w, h,
    fontFace: opts.mono ? FONT.mono : FONT.sans,
    fontSize: opts.fontSize || 18,
    color: opts.color || C.ink,
    bold: opts.bold || false,
    italic: opts.italic || false,
    breakLine: false,
    margin: opts.margin === undefined ? 0 : opts.margin,
    align: opts.align || "left",
    valign: opts.valign || "mid",
    fit: opts.fit || "shrink",
    paraSpaceAfterPt: opts.paraSpaceAfterPt || 0,
    bullet: opts.bullet,
    charSpacing: opts.charSpacing,
    isTextBox: true,
    transparency: opts.transparency,
    rotate: opts.rotate,
  });
}

function addRichText(slide, runs, x, y, w, h, opts = {}) {
  slide.addText(runs, {
    x, y, w, h,
    fontFace: opts.mono ? FONT.mono : FONT.sans,
    fontSize: opts.fontSize || 18,
    color: opts.color || C.ink,
    bold: opts.bold || false,
    margin: opts.margin === undefined ? 0 : opts.margin,
    align: opts.align || "left",
    valign: opts.valign || "mid",
    breakLine: false,
    fit: "shrink",
    isTextBox: true,
  });
}

function shape(slide, type, x, y, w, h, opts = {}) {
  const sh = pptx.ShapeType[type] || type;
  slide.addShape(sh, {
    x, y, w, h,
    fill: opts.fill === false ? { color: C.bg, transparency: 100 } : {
      color: opts.fill || C.panel,
      transparency: opts.transparency || 0,
    },
    line: opts.line === false ? { color: opts.fill || C.panel, transparency: 100 } : {
      color: opts.line || C.line,
      transparency: opts.lineTransparency || 0,
      width: opts.lineWidth || 1,
      dash: opts.dash,
      beginArrowType: opts.beginArrowType,
      endArrowType: opts.endArrowType,
    },
    radius: opts.radius,
    rotate: opts.rotate,
    shadow: opts.shadow,
  });
}

function line(slide, x1, y1, x2, y2, color = C.line, width = 1, endArrow = false, dash) {
  slide.addShape(pptx.ShapeType.line, {
    x: x1,
    y: y1,
    w: x2 - x1,
    h: y2 - y1,
    line: {
      color,
      width,
      endArrowType: endArrow ? "triangle" : undefined,
      dash,
    },
  });
}

function addBackground(slide, accent = C.orange) {
  slide.background = { color: C.bg };
  for (let x = 0; x <= SW; x += 0.52) {
    line(slide, x, 0, x, SH, "171B22", 0.35);
  }
  for (let y = 0; y <= SH; y += 0.52) {
    line(slide, 0, y, SW, y, "171B22", 0.35);
  }
  shape(slide, "ellipse", -1.35, -1.2, 4.5, 3.4, {
    fill: accent,
    transparency: 88,
    line: false,
  });
  shape(slide, "ellipse", 10.9, 5.1, 3.2, 2.9, {
    fill: C.lime,
    transparency: 94,
    line: false,
  });
}

function addFooter(slide, slideNo, block, time, accent = C.orange) {
  line(slide, M, 7.08, SW - M, 7.08, C.line, 0.7);
  addText(slide, block.toUpperCase(), M, 7.15, 3.3, 0.18, {
    mono: true, fontSize: 7.5, color: accent, bold: true, charSpacing: 1.3,
  });
  addText(slide, time, 5.1, 7.15, 3.1, 0.18, {
    mono: true, fontSize: 7.5, color: C.muted, align: "center",
  });
  addText(slide, String(slideNo).padStart(2, "0"), SW - 1.25, 7.12, 0.62, 0.22, {
    mono: true, fontSize: 8, color: C.muted, align: "right", bold: true,
  });
}

function addEyebrow(slide, text, x = M, y = 0.48, accent = C.lime) {
  shape(slide, "rect", x, y + 0.12, 0.29, 0.03, { fill: accent, line: false });
  addText(slide, text.toUpperCase(), x + 0.42, y, 5.8, 0.27, {
    mono: true, fontSize: 8, color: accent, bold: true, charSpacing: 1.7,
  });
}

function addTitle(slide, title, subtitle, opts = {}) {
  addEyebrow(slide, opts.eyebrow || "IFTECH 2026", opts.x || M, opts.y || 0.48, opts.accent || C.lime);
  addText(slide, title, opts.x || M, (opts.y || 0.48) + 0.46, opts.w || 11.7, opts.h || 0.88, {
    fontSize: opts.fontSize || 34,
    bold: true,
    color: opts.color || C.ink,
    valign: "top",
    charSpacing: -0.7,
  });
  if (subtitle) {
    addText(slide, subtitle, opts.x || M, (opts.y || 0.48) + 1.42, opts.sw || 10.2, opts.sh || 0.58, {
      fontSize: opts.subSize || 15,
      color: opts.subColor || C.muted,
      valign: "top",
    });
  }
}

function addPill(slide, text, x, y, w, accent = C.lime, opts = {}) {
  shape(slide, "roundRect", x, y, w, opts.h || 0.34, {
    fill: accent,
    transparency: opts.transparency === undefined ? 88 : opts.transparency,
    line: accent,
    lineTransparency: opts.lineTransparency === undefined ? 35 : opts.lineTransparency,
    lineWidth: 0.8,
  });
  addText(slide, text, x + 0.11, y + 0.02, w - 0.22, (opts.h || 0.34) - 0.04, {
    mono: true,
    fontSize: opts.fontSize || 7.8,
    color: accent,
    bold: true,
    align: opts.align || "center",
    charSpacing: 0.6,
  });
}

function addCard(slide, x, y, w, h, opts = {}) {
  shape(slide, "roundRect", x, y, w, h, {
    fill: opts.fill || C.panel,
    transparency: opts.transparency || 0,
    line: opts.line || C.line,
    lineWidth: opts.lineWidth || 1,
    lineTransparency: opts.lineTransparency || 0,
    shadow: opts.shadow ? { type: "outer", color: C.black, blur: 2, angle: 45, distance: 2, opacity: 0.25 } : undefined,
  });
  if (opts.accent) {
    shape(slide, "rect", x, y, 0.06, h, { fill: opts.accent, line: false });
  }
}

function addNumberCard(slide, num, title, body, x, y, w, h, accent = C.orange) {
  addCard(slide, x, y, w, h, { accent, shadow: true });
  const badge = /^\d+$/.test(String(num)) ? String(num).padStart(2, "0") : String(num);
  addPill(slide, badge, x + 0.22, y + 0.23, 0.54, accent, { transparency: 82 });
  addText(slide, title, x + 0.22, y + 0.77, w - 0.44, 0.42, {
    fontSize: 16, bold: true, color: C.ink,
  });
  addText(slide, body, x + 0.22, y + 1.27, w - 0.44, h - 1.48, {
    fontSize: 11.5, color: C.muted, valign: "top",
  });
}

function addNode(slide, x, y, w, h, label, sub, accent = C.orange, opts = {}) {
  addCard(slide, x, y, w, h, { fill: opts.fill || C.panel2, line: opts.line || C.line, shadow: opts.shadow });
  shape(slide, "ellipse", x + 0.18, y + 0.17, 0.38, 0.38, {
    fill: accent, transparency: 82, line: accent, lineTransparency: 28, lineWidth: 1,
  });
  addText(slide, opts.badge || "●", x + 0.18, y + 0.17, 0.38, 0.38, {
    mono: true, fontSize: opts.badge === "AI" ? 6.5 : 8, color: accent, bold: true, align: "center",
  });
  addText(slide, label, x + 0.67, y + 0.13, w - 0.82, 0.32, {
    fontSize: opts.titleSize || 11.2, bold: true, color: C.ink,
  });
  if (sub) {
    addText(slide, sub, x + 0.67, y + 0.47, w - 0.82, h - 0.56, {
      mono: true, fontSize: opts.subSize || 6.8, color: C.muted, valign: "top",
    });
  }
}

function connectNodes(slide, nodes, color = C.muted) {
  for (let i = 0; i < nodes.length - 1; i++) {
    const a = nodes[i];
    const b = nodes[i + 1];
    line(slide, a.x + a.w, a.y + a.h / 2, b.x, b.y + b.h / 2, color, 1.4, true);
  }
}

function addCodeBox(slide, code, x, y, w, h, opts = {}) {
  addCard(slide, x, y, w, h, { fill: "0C0F14", line: opts.line || C.line, shadow: true });
  shape(slide, "ellipse", x + 0.18, y + 0.17, 0.08, 0.08, { fill: C.red, line: false });
  shape(slide, "ellipse", x + 0.33, y + 0.17, 0.08, 0.08, { fill: C.orange, line: false });
  shape(slide, "ellipse", x + 0.48, y + 0.17, 0.08, 0.08, { fill: C.green, line: false });
  addText(slide, code, x + 0.24, y + 0.43, w - 0.48, h - 0.58, {
    mono: true, fontSize: opts.fontSize || 10, color: opts.color || "DDE4EC", valign: "top",
  });
}

function addQuote(slide, text, x, y, w, h, accent = C.orange) {
  shape(slide, "rect", x, y, 0.07, h, { fill: accent, line: false });
  addText(slide, text, x + 0.28, y, w - 0.28, h, {
    fontSize: 22, bold: true, color: C.ink, valign: "mid", charSpacing: -0.3,
  });
}

function addScreenshotPlaceholder(slide, x, y, w, h, label, accent = C.orange) {
  addCard(slide, x, y, w, h, { fill: C.panel, line: accent, lineTransparency: 20, shadow: true });
  for (let xx = x + 0.4; xx < x + w - 0.1; xx += 0.52) {
    line(slide, xx, y + 0.4, xx, y + h - 0.4, C.line, 0.35);
  }
  for (let yy = y + 0.4; yy < y + h - 0.1; yy += 0.52) {
    line(slide, x + 0.4, yy, x + w - 0.4, yy, C.line, 0.35);
  }
  addPill(slide, "CAPTURA REAL", x + 0.35, y + 0.32, 1.45, accent);
  addText(slide, label, x + 0.5, y + h / 2 - 0.25, w - 1.0, 0.5, {
    mono: true, fontSize: 10, color: C.muted, bold: true, align: "center",
  });
}

function addNotes(slide, { objective, time, speaker, points, question, transition, contingency }) {
  const note = [
    `OBJETIVO: ${objective}`,
    `TEMPO: ${time}`,
    `CONDUÇÃO: ${speaker}`,
    "",
    "PONTOS DE FALA:",
    ...(points || []).map((p) => `• ${p}`),
    question ? `\nPERGUNTA À TURMA: ${question}` : "",
    transition ? `\nTRANSIÇÃO: ${transition}` : "",
    contingency ? `\nCONTINGÊNCIA: ${contingency}` : "",
  ].filter(Boolean).join("\n");
  slide.addNotes(note);
}

function newSlide(slideNo, block, time, accent = C.orange) {
  const slide = pptx.addSlide();
  addBackground(slide, accent);
  addFooter(slide, slideNo, block, time, accent);
  return slide;
}

// 01 — CAPA
{
  const s = newSlide(1, "Abertura", "13h00–13h10", C.orange);
  addEyebrow(s, "IFTECH 2026 · A ERA DOS AGENTES", M, 0.57, C.lime);
  addText(s, "O NOVO", M, 1.25, 7.2, 0.9, { fontSize: 43, bold: true, color: C.ink, charSpacing: -1.6 });
  addText(s, "DESENVOLVEDOR", M, 2.02, 9.7, 1.05, { fontSize: 51, bold: true, color: C.orange, charSpacing: -2.1 });
  addText(s, "Criando sistemas com agentes de IA, n8n e Claude Code", M, 3.3, 6.9, 0.78, {
    fontSize: 19, color: C.ink, bold: true,
  });
  addText(s, "14 AGO 2026  ·  13H–17H  ·  IFPB JOÃO PESSOA", M, 4.38, 6.8, 0.3, {
    mono: true, fontSize: 8.5, color: C.muted, charSpacing: 1.3,
  });
  addText(s, "Francisco Viana Maia Neto  +  Victor Alexsander Véras Moreira", M, 4.83, 7.5, 0.38, {
    fontSize: 11.5, color: C.muted,
  });
  const nodes = [
    { x: 8.15, y: 1.14, w: 1.72, h: 0.95, label: "ENTRADA", sub: "mensagem" },
    { x: 10.15, y: 2.48, w: 1.72, h: 0.95, label: "AGENTE", sub: "decide", accent: C.lime },
    { x: 8.45, y: 4.14, w: 1.72, h: 0.95, label: "AÇÃO", sub: "executa", accent: C.green },
    { x: 10.65, y: 5.16, w: 1.72, h: 0.95, label: "VALOR", sub: "mede", accent: C.orange },
  ];
  nodes.forEach((n, i) => addNode(s, n.x, n.y, n.w, n.h, n.label, n.sub, n.accent || (i === 0 ? C.orange : C.lime), { badge: String(i + 1).padStart(2, "0") }));
  line(s, 9.8, 1.65, 10.12, 2.65, C.orange, 1.4, true);
  line(s, 10.65, 3.45, 9.72, 4.12, C.lime, 1.4, true);
  line(s, 10.18, 5.0, 10.68, 5.42, C.green, 1.4, true);
  addNotes(s, {
    objective: "Abrir o minicurso com uma promessa clara e situar a turma.",
    time: "2 minutos dentro do bloco de abertura",
    speaker: "Francisco abre; Victor observa o laboratório.",
    points: [
      "Apresentar o nome do minicurso e a ideia central: entender, construir e transformar automações em soluções.",
      "Avisar que a aula alternará demonstração, prática em duplas e construção ao vivo.",
    ],
    question: "Quem aqui já abriu o n8n alguma vez?",
    transition: "Apresentar os dois ministrantes e combinar a dinâmica de apoio no laboratório.",
  });
}

// 02 — MINISTRANTES
{
  const s = newSlide(2, "Abertura", "13h00–13h10", C.lime);
  addTitle(s, "Duas frentes, uma construção", "Enquanto um conduz, o outro acompanha o laboratório e as execuções.", {
    eyebrow: "MINISTRANTES", accent: C.lime,
  });
  const data = [
    { name: "Francisco Viana\nMaia Neto", role: "NARRATIVA · N8N · CLAUDE CODE", accent: C.orange, x: 0.78, initials: "FV" },
    { name: "Victor Alexsander\nVéras Moreira", role: "AGENTE IFTECH · LAB · TELEGRAM", accent: C.lime, x: 6.86, initials: "VV" },
  ];
  data.forEach((d) => {
    addCard(s, d.x, 2.22, 5.7, 3.55, { fill: C.panel, line: d.accent, lineTransparency: 38, shadow: true });
    shape(s, "ellipse", d.x + 0.4, 2.63, 1.25, 1.25, { fill: d.accent, transparency: 84, line: d.accent, lineTransparency: 20, lineWidth: 1.5 });
    addText(s, d.initials, d.x + 0.4, 2.63, 1.25, 1.25, { mono: true, fontSize: 17, color: d.accent, bold: true, align: "center" });
    addText(s, d.name, d.x + 1.95, 2.55, 3.35, 1.05, { fontSize: 22, bold: true, color: C.ink, valign: "top" });
    addPill(s, d.role, d.x + 1.95, 3.87, 3.15, d.accent, { fontSize: 6.5 });
    addText(s, "INSERIR FOTO, SE DESEJADO", d.x + 0.4, 4.58, 4.7, 0.32, { mono: true, fontSize: 7.2, color: C.muted });
    addText(s, "Condução compartilhada e apoio contínuo às duplas.", d.x + 0.4, 5.03, 4.75, 0.45, { fontSize: 11.5, color: C.muted });
  });
  addNotes(s, {
    objective: "Apresentar os ministrantes e explicar como funcionará o apoio.",
    time: "2 minutos",
    speaker: "Ambos se apresentam em até 30 segundos cada.",
    points: [
      "Evitar biografias longas; explicar o papel de cada um durante a prática.",
      "Combinar que dúvidas de ambiente serão atendidas pelo ministrante que estiver circulando.",
    ],
    transition: "Apresentar a dor que justifica automação.",
  });
}

// 03 — PROBLEMA
{
  const s = newSlide(3, "Abertura", "13h00–13h10", C.orange);
  addTitle(s, "Trabalho repetitivo cobra juros", "Mensagens acumulam, decisões atrasam e pessoas viram ponte entre sistemas.", {
    eyebrow: "O PROBLEMA", accent: C.orange,
  });
  const xs = [0.78, 3.77, 6.76, 9.75];
  const items = [
    ["01", "REPETIR", "A mesma tarefa, todos os dias"],
    ["02", "ESPERAR", "Uma pessoa precisa assumir"],
    ["03", "ERRAR", "Dados se perdem no caminho"],
    ["04", "ATRASAR", "O cliente desiste"],
  ];
  items.forEach((it, i) => addNumberCard(s, it[0], it[1], it[2], xs[i], 2.32, 2.65, 2.35, i === 3 ? C.red : (i === 0 ? C.orange : C.lime)));
  addQuote(s, "Qual tarefa repetitiva mais incomoda você?", 2.05, 5.28, 9.25, 0.72, C.lime);
  addNotes(s, {
    objective: "Fazer a turma reconhecer problemas automatizáveis.",
    time: "3 minutos",
    speaker: "Francisco pergunta; Victor coleta duas respostas rápidas.",
    points: [
      "Usar exemplos da rotina acadêmica, atendimento, relatórios e busca de informações.",
      "Não prometer que qualquer problema deve ser automatizado.",
    ],
    question: "Qual tarefa repetitiva mais incomoda você?",
    transition: "Mostrar que a aula produzirá três artefatos concretos.",
  });
}

// 04 — RESULTADOS
{
  const s = newSlide(4, "Abertura", "13h00–13h10", C.green);
  addTitle(s, "Três entregas, uma evolução", "Cada etapa adiciona uma nova camada de decisão e integração.", {
    eyebrow: "O QUE VAMOS CONSTRUIR", accent: C.green,
  });
  addNumberCard(s, 1, "BUSCA DE VAGAS", "Automação determinística para ler uma API, separar itens e formatar resultados.", 0.78, 2.33, 3.67, 3.12, C.orange);
  addNumberCard(s, 2, "ASSISTENTE IFTECH", "Agente conectado por webhook, com memória, formato estruturado e encaminhamento humano.", 4.83, 2.33, 3.67, 3.12, C.lime);
  addNumberCard(s, 3, "ATENDIMENTO COMERCIAL", "Workflow criado com Claude Code, integrado ao Telegram e orientado por uma dor real.", 8.88, 2.33, 3.67, 3.12, C.green);
  line(s, 4.48, 3.87, 4.78, 3.87, C.muted, 1.2, true);
  line(s, 8.53, 3.87, 8.83, 3.87, C.muted, 1.2, true);
  addPill(s, "AUTOMAÇÃO", 1.81, 5.78, 1.64, C.orange);
  addPill(s, "LLM + DECISÃO", 5.76, 5.78, 1.81, C.lime);
  addPill(s, "AGENTE + FERRAMENTAS", 9.77, 5.78, 1.95, C.green, { fontSize: 6.8 });
  addNotes(s, {
    objective: "Explicitar os resultados práticos da aula.",
    time: "2 minutos",
    speaker: "Francisco conduz.",
    points: [
      "Explicar que os três artefatos formam uma escada de complexidade.",
      "Avisar que o Claude Code será apresentado só depois que a turma souber ler workflows.",
    ],
    transition: "Exibir o mapa de tempo da aula.",
  });
}

// 05 — ROTA
{
  const s = newSlide(5, "Abertura", "13h00–13h10", C.lime);
  addTitle(s, "A rota das próximas quatro horas", "Demonstração, prática, construção ao vivo e aplicação comercial.", {
    eyebrow: "CRONOGRAMA", accent: C.lime,
  });
  const stages = [
    { time: "13:00", title: "ENTENDER", sub: "ambiente + demo", accent: C.orange },
    { time: "13:30", title: "AUTOMATIZAR", sub: "Adzuna + JSON", accent: C.orange },
    { time: "14:25", title: "DIFERENCIAR", sub: "LLM + agentes", accent: C.lime },
    { time: "15:00", title: "CONECTAR", sub: "agente + webhook", accent: C.lime },
    { time: "15:55", title: "CONSTRUIR", sub: "Claude Code + MCP", accent: C.green },
    { time: "16:50", title: "VALORIZAR", sub: "serviço + mercado", accent: C.green },
  ];
  line(s, 1.12, 3.63, 12.18, 3.63, C.line, 2.1);
  stages.forEach((st, i) => {
    const x = 0.85 + i * 2.08;
    shape(s, "ellipse", x + 0.62, 3.36, 0.54, 0.54, { fill: st.accent, transparency: 76, line: st.accent, lineWidth: 1.4 });
    addText(s, st.time, x, 2.54, 1.8, 0.3, { mono: true, fontSize: 8.5, color: st.accent, bold: true, align: "center" });
    addText(s, st.title, x, 4.13, 1.8, 0.32, { mono: true, fontSize: 8, color: C.ink, bold: true, align: "center" });
    addText(s, st.sub, x, 4.56, 1.8, 0.36, { fontSize: 9.5, color: C.muted, align: "center" });
  });
  addPill(s, "INTERVALO 14:40 → 15:00", 4.92, 5.55, 3.5, C.orange, { h: 0.42, fontSize: 8 });
  addNotes(s, {
    objective: "Apresentar a sequência e estabelecer expectativas de tempo.",
    time: "1 minuto",
    speaker: "Victor apresenta a dinâmica; Francisco prepara o ambiente da demonstração.",
    points: [
      "Explicar que o intervalo pode virar uma clínica de dúvidas caso não seja permitido.",
      "Avisar que os desafios avançados serão cortados antes do exemplo final se houver atraso.",
    ],
    transition: "Mostrar os componentes técnicos que aparecerão ao longo da aula.",
  });
}

// 06 — PEÇAS
{
  const s = newSlide(6, "Abertura", "13h10–13h20", C.orange);
  addTitle(s, "Quem faz o quê?", "Uma solução útil combina canal, contrato, orquestração, inteligência e ação.", {
    eyebrow: "MAPA DO SISTEMA", accent: C.orange,
  });
  const ns = [
    { x: 0.72, y: 3.03, w: 1.55, h: 1.02, label: "USUÁRIO", sub: "mensagem", accent: C.lime, badge: "IN" },
    { x: 2.58, y: 3.03, w: 1.68, h: 1.02, label: "CANAL", sub: "web · Telegram", accent: C.lime, badge: "UI" },
    { x: 4.57, y: 3.03, w: 1.62, h: 1.02, label: "WEBHOOK", sub: "contrato JSON", accent: C.orange, badge: "API" },
    { x: 6.5, y: 3.03, w: 1.62, h: 1.02, label: "N8N", sub: "orquestra", accent: C.orange, badge: "N8" },
    { x: 8.43, y: 3.03, w: 1.62, h: 1.02, label: "LLM", sub: "interpreta", accent: C.green, badge: "AI" },
    { x: 10.36, y: 3.03, w: 2.2, h: 1.02, label: "FERRAMENTAS", sub: "API · dados · ação", accent: C.green, badge: "FX" },
  ];
  ns.forEach((n) => addNode(s, n.x, n.y, n.w, n.h, n.label, n.sub, n.accent, { badge: n.badge }));
  connectNodes(s, ns, C.muted);
  const labels = ["ENTRA", "ENVIA", "RECEBE", "DECIDE", "EXECUTA"];
  labels.forEach((lab, i) => {
    const a = ns[i], b = ns[i + 1];
    addText(s, lab, a.x + a.w, 2.55, b.x - (a.x + a.w), 0.22, { mono: true, fontSize: 5.8, color: C.muted, align: "center", bold: true });
  });
  addQuote(s, "A inteligência não substitui o processo. Ela ocupa um lugar dentro dele.", 2.2, 5.23, 8.95, 0.65, C.orange);
  addNotes(s, {
    objective: "Criar um modelo mental dos componentes.",
    time: "3 minutos",
    speaker: "Francisco explica; Victor confirma se todos acessaram o n8n Cloud.",
    points: [
      "Diferenciar canal de workflow e LLM de orquestrador.",
      "Apontar que cada componente será revisto em uma atividade.",
    ],
    question: "Qual desses componentes vocês já utilizaram?",
    transition: "Executar os dois exemplos antes de abri-los por dentro.",
  });
}

// 07 — DEMO
{
  const s = newSlide(7, "Demonstração", "13h20–13h30", C.orange);
  addTitle(s, "Primeiro, veja funcionando", "Observe a entrada, o resultado e o tempo. A arquitetura fica escondida por alguns minutos.", {
    eyebrow: "DEMONSTRAÇÃO", accent: C.orange,
  });
  addScreenshotPlaceholder(s, 0.78, 2.2, 5.75, 3.72, "INSERIR CAPTURA DA BUSCA DE VAGAS", C.orange);
  addScreenshotPlaceholder(s, 6.8, 2.2, 5.75, 3.72, "INSERIR CAPTURA DO ASSISTENTE IFTECH", C.lime);
  addPill(s, "ENTRADA → ? → RESULTADO", 4.92, 6.16, 3.5, C.lime, { h: 0.4 });
  addNotes(s, {
    objective: "Criar curiosidade antes de explicar a implementação.",
    time: "10 minutos",
    speaker: "Francisco executa a Adzuna; Victor testa o assistente IFTech.",
    points: [
      "Mostrar uma busca, uma pergunta conhecida, uma pergunta sem informação e uma solicitação humana.",
      "Não mencionar ainda que o Claude Code ajudará a desenvolver workflows.",
      "Pedir que a turma observe apenas o que entrou e o que saiu.",
    ],
    question: "O que vocês imaginam que aconteceu entre a entrada e a resposta?",
    transition: "Definir workflow e abrir a busca de vagas.",
    contingency: "Se a Adzuna falhar, usar a execução salva ou o JSON de exemplo.",
  });
}

// 08 — WORKFLOW
{
  const s = newSlide(8, "Fundamentos", "13h30–13h50", C.lime);
  addTitle(s, "Workflow é um caminho executável", "Ele recebe dados, transforma informações, decide e produz uma ação observável.", {
    eyebrow: "FUNDAMENTO 01", accent: C.lime,
  });
  const ns = [
    { x: 1.05, y: 3.1, w: 2.0, h: 1.05, label: "GATILHO", sub: "quando começa?", accent: C.orange, badge: "01" },
    { x: 3.75, y: 3.1, w: 2.0, h: 1.05, label: "PROCESSAR", sub: "o que muda?", accent: C.lime, badge: "02" },
    { x: 6.45, y: 3.1, w: 2.0, h: 1.05, label: "DECIDIR", sub: "qual caminho?", accent: C.lime, badge: "03" },
    { x: 9.15, y: 3.1, w: 2.0, h: 1.05, label: "AGIR", sub: "qual resultado?", accent: C.green, badge: "04" },
  ];
  ns.forEach((n) => addNode(s, n.x, n.y, n.w, n.h, n.label, n.sub, n.accent, { badge: n.badge }));
  connectNodes(s, ns, C.muted);
  addQuote(s, "O canvas mostra o processo. A execução mostra a verdade.", 2.48, 5.24, 8.37, 0.68, C.orange);
  addNotes(s, {
    objective: "Definir workflow por meio das quatro responsabilidades básicas.",
    time: "4 minutos",
    speaker: "Francisco conduz; Victor circula pelo laboratório.",
    points: [
      "Mostrar que nós são etapas e conexões definem o fluxo.",
      "Introduzir a execução como fonte de depuração.",
    ],
    question: "No exemplo da busca de vagas, qual nó inicia o processo?",
    transition: "Mapear essas quatro responsabilidades no workflow da Adzuna.",
  });
}

// 09 — ADZUNA
{
  const s = newSlide(9, "Fundamentos", "13h30–13h50", C.orange);
  addTitle(s, "Uma busca de vagas em cinco passos", "O caminho é fixo. Os dados mudam; a sequência permanece.", {
    eyebrow: "WORKFLOW ADZUNA", accent: C.orange,
  });
  const ns = [
    { x: 0.72, y: 2.88, w: 2.05, h: 1.12, label: "08H", sub: "Schedule Trigger", accent: C.orange, badge: "T" },
    { x: 3.02, y: 2.88, w: 2.05, h: 1.12, label: "PARÂMETROS", sub: "cargo · cidade", accent: C.lime, badge: "{}" },
    { x: 5.32, y: 2.88, w: 2.05, h: 1.12, label: "ADZUNA API", sub: "HTTP Request", accent: C.orange, badge: "API" },
    { x: 7.62, y: 2.88, w: 2.05, h: 1.12, label: "SEPARAR", sub: "Split Out", accent: C.lime, badge: "[]" },
    { x: 9.92, y: 2.88, w: 2.65, h: 1.12, label: "FORMATAR", sub: "vaga pronta", accent: C.green, badge: "TXT" },
  ];
  ns.forEach((n) => addNode(s, n.x, n.y, n.w, n.h, n.label, n.sub, n.accent, { badge: n.badge }));
  connectNodes(s, ns, C.muted);
  addPill(s, "FIXO", 1.33, 4.48, 0.83, C.orange);
  addPill(s, "CONFIGURA", 3.64, 4.48, 0.86, C.lime, { fontSize: 6.5 });
  addPill(s, "CONSULTA", 5.96, 4.48, 0.85, C.orange, { fontSize: 6.5 });
  addPill(s, "EXPLODE", 8.22, 4.48, 0.86, C.lime, { fontSize: 6.5 });
  addPill(s, "ENTREGA", 10.78, 4.48, 0.94, C.green, { fontSize: 6.5 });
  addCodeBox(s, "entrada: cargo + cidade\nsaída: lista de vagas formatadas", 3.8, 5.25, 5.75, 0.86, { fontSize: 9 });
  addNotes(s, {
    objective: "Desmontar o primeiro workflow em blocos compreensíveis.",
    time: "8 minutos",
    speaker: "Francisco abre os nós; Victor acompanha os alunos.",
    points: [
      "Abrir entrada e saída de cada nó no n8n.",
      "Explicar que o fluxo termina na formatação e ainda pode ganhar um destino.",
      "Não distribuir a chave real da Adzuna.",
    ],
    question: "Para onde vocês enviariam as vagas depois da formatação?",
    transition: "Explicar a API e a estrutura JSON retornada.",
  });
}

// 10 — API JSON
{
  const s = newSlide(10, "Fundamentos", "13h30–13h50", C.orange);
  addTitle(s, "API é um contrato entre sistemas", "Você envia parâmetros previsíveis e recebe dados em uma estrutura combinada.", {
    eyebrow: "API + JSON", accent: C.orange,
  });
  addCodeBox(s, "GET /jobs/br/search/1\n\nwhat=desenvolvedor\nwhere=João Pessoa\nresults_per_page=10", 0.78, 2.16, 4.32, 3.35, { fontSize: 11, line: C.orange });
  addCodeBox(s, "{\n  \"results\": [\n    {\n      \"title\": \"Desenvolvedor\",\n      \"company\": { \"display_name\": \"Acme\" },\n      \"location\": { \"display_name\": \"João Pessoa\" }\n    }\n  ]\n}", 5.48, 2.16, 7.05, 3.35, { fontSize: 9.5, line: C.lime });
  addPill(s, "REQUISIÇÃO", 2.14, 5.78, 1.54, C.orange);
  line(s, 4.1, 5.96, 9.0, 5.96, C.muted, 1.2, true);
  addPill(s, "RESPOSTA", 9.45, 5.78, 1.54, C.lime);
  addNotes(s, {
    objective: "Explicar API, parâmetros e JSON usando o material real.",
    time: "6 minutos",
    speaker: "Francisco conduz.",
    points: [
      "Mostrar a relação entre nomes de parâmetros e campos da resposta.",
      "Explicar objeto, lista e caminho de campo sem aprofundar sintaxe.",
      "Reforçar que credenciais não devem aparecer em arquivos distribuídos.",
    ],
    question: "Qual campo contém a lista que precisamos separar?",
    transition: "Mostrar como o n8n transforma a lista em itens.",
  });
}

// 11 — ITENS
{
  const s = newSlide(11, "Fundamentos", "13h30–13h50", C.lime);
  addTitle(s, "Uma lista entra. Vários itens saem.", "O Split Out transforma cada vaga em uma unidade de trabalho.", {
    eyebrow: "ITENS + EXPRESSÕES", accent: C.lime,
  });
  addCard(s, 0.78, 2.15, 3.2, 3.32, { fill: C.panel, line: C.orange, lineTransparency: 32 });
  addPill(s, "1 ITEM", 1.78, 2.45, 1.18, C.orange);
  addCodeBox(s, "results: [\n  vaga 01,\n  vaga 02,\n  vaga 03\n]", 1.22, 3.02, 2.3, 1.72, { fontSize: 10 });
  addNode(s, 4.76, 3.1, 2.22, 1.02, "SPLIT OUT", "field: results", C.lime, { badge: "[]" });
  line(s, 3.98, 3.62, 4.73, 3.62, C.muted, 1.4, true);
  const ys = [2.12, 3.42, 4.72];
  ys.forEach((y, i) => {
    addCard(s, 7.83, y, 4.7, 0.93, { fill: C.panel2, line: i === 0 ? C.lime : C.line });
    addPill(s, `ITEM ${String(i + 1).padStart(2, "0")}`, 8.06, y + 0.27, 0.86, C.lime, { fontSize: 6.4 });
    addText(s, `{{$json.title}}  →  vaga ${String(i + 1).padStart(2, "0")}`, 9.22, y + 0.23, 2.8, 0.42, { mono: true, fontSize: 8.2, color: C.ink });
  });
  line(s, 6.98, 3.62, 7.8, 2.58, C.muted, 1.0, true);
  line(s, 6.98, 3.62, 7.8, 3.88, C.muted, 1.0, true);
  line(s, 6.98, 3.62, 7.8, 5.18, C.muted, 1.0, true);
  addNotes(s, {
    objective: "Explicar itens e expressões no n8n.",
    time: "6 minutos",
    speaker: "Victor conduz a explicação no canvas; Francisco prepara o arquivo da atividade.",
    points: [
      "Mostrar o antes e depois do Split Out.",
      "Usar a expressão do título como primeiro exemplo de acesso a campo.",
    ],
    question: "O que aconteceria se o campo results não existisse?",
    transition: "Iniciar a atividade prática em duplas.",
  });
}

// 12 — PRÁTICA 1
{
  const s = newSlide(12, "Prática 01", "13h50–14h10", C.lime);
  addTitle(s, "Modifique o workflow", "Trabalhem em duplas. Uma pessoa opera; a outra lê os dados. Troquem após 10 minutos.", {
    eyebrow: "ATIVIDADE · 20 MIN", accent: C.lime,
  });
  shape(s, "ellipse", 0.92, 2.24, 2.35, 2.35, { fill: C.lime, transparency: 87, line: C.lime, lineWidth: 1.6 });
  addText(s, "20:00", 0.92, 2.81, 2.35, 0.66, { mono: true, fontSize: 30, color: C.lime, bold: true, align: "center" });
  const steps = ["IMPORTAR", "EXECUTAR", "INSPECIONAR", "FILTRAR", "LIMITAR", "FORMATAR"];
  steps.forEach((st, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 4.02 + col * 4.0;
    const y = 2.07 + row * 1.12;
    addCard(s, x, y, 3.56, 0.84, { fill: C.panel2, line: i === 0 ? C.orange : C.line });
    addPill(s, String(i + 1).padStart(2, "0"), x + 0.2, y + 0.25, 0.48, i < 3 ? C.orange : C.lime, { fontSize: 6.5 });
    addText(s, st, x + 0.9, y + 0.19, 2.35, 0.43, { mono: true, fontSize: 8.5, color: C.ink, bold: true });
  });
  addQuote(s, "DESAFIO: crie o campo possui_salario", 4.02, 5.62, 7.55, 0.56, C.orange);
  addNotes(s, {
    objective: "Fazer cada dupla modificar e executar uma automação.",
    time: "20 minutos",
    speaker: "Victor mantém o slide projetado; ambos circulam pelo laboratório.",
    points: [
      "Usar a versão do aluno com dados de exemplo e sem credenciais reais.",
      "Pedir que as duplas abram a saída de cada nó antes de editar.",
      "Aos 10 minutos, solicitar a troca de operador.",
    ],
    question: "Em qual nó sua alteração aparece pela primeira vez?",
    transition: "Reunir a turma para comparar soluções e provocar um erro.",
    contingency: "Se muitas duplas travarem, importar o checkpoint final e discutir as diferenças.",
  });
}

// 13 — DEBUG
{
  const s = newSlide(13, "Depuração", "14h10–14h25", C.red);
  addTitle(s, "Depurar é seguir os dados", "O primeiro nó com erro costuma revelar a causa. Os nós seguintes mostram apenas o efeito.", {
    eyebrow: "CICLO DE DEPURAÇÃO", accent: C.red,
  });
  const stages = [
    { n: "01", t: "ABRIR", b: "execução", a: C.orange },
    { n: "02", t: "LOCALIZAR", b: "primeiro erro", a: C.red },
    { n: "03", t: "COMPARAR", b: "entrada + config", a: C.lime },
    { n: "04", t: "CORRIGIR", b: "menor mudança", a: C.orange },
    { n: "05", t: "TESTAR", b: "novamente", a: C.green },
  ];
  stages.forEach((st, i) => {
    const x = 0.78 + i * 2.48;
    addNumberCard(s, st.n, st.t, st.b, x, 2.6, 2.15, 2.2, st.a);
    if (i < stages.length - 1) line(s, x + 2.18, 3.7, x + 2.42, 3.7, C.muted, 1.2, true);
  });
  addCodeBox(s, "TypeError: campo salary_min não existe", 3.63, 5.35, 6.08, 0.76, { fontSize: 9.2, line: C.red, color: C.red });
  addNotes(s, {
    objective: "Ensinar um procedimento reprodutível de depuração.",
    time: "15 minutos com erro controlado",
    speaker: "Victor provoca o erro; Francisco conduz a investigação coletiva.",
    points: [
      "Alterar o nome de um campo em uma expressão.",
      "Abrir a execução e pedir que a turma encontre o primeiro ponto de divergência.",
      "Corrigir apenas a causa e executar de novo.",
    ],
    question: "Qual foi o primeiro nó a produzir uma saída diferente do esperado?",
    transition: "Usar o workflow simples para comparar automação, LLM e agente.",
  });
}

// 14 — TRÊS NÍVEIS
{
  const s = newSlide(14, "Conceitos", "14h25–14h40", C.lime);
  addTitle(s, "Nem toda IA em um workflow é um agente", "A diferença aparece em quem escolhe o próximo passo.", {
    eyebrow: "TRÊS NÍVEIS", accent: C.lime,
  });
  const cards = [
    { x: 0.78, n: "01", title: "AUTOMAÇÃO", desc: "O caminho é fixo.\nAs regras escolhem.", footer: "ADZUNA", accent: C.orange },
    { x: 4.83, n: "02", title: "WORKFLOW + LLM", desc: "O modelo interpreta.\nO fluxo executa.", footer: "ASSISTENTE IFTECH", accent: C.lime },
    { x: 8.88, n: "03", title: "AGENTE + TOOLS", desc: "O modelo escolhe\nquando usar ferramentas.", footer: "ASSISTÊNCIA TÉCNICA", accent: C.green },
  ];
  cards.forEach((c) => {
    addCard(s, c.x, 2.3, 3.67, 3.62, { fill: C.panel, line: c.accent, lineTransparency: 32, shadow: true });
    addPill(s, c.n, c.x + 0.28, 2.6, 0.52, c.accent);
    addText(s, c.title, c.x + 0.28, 3.25, 3.08, 0.48, { fontSize: 18, bold: true, color: C.ink });
    addText(s, c.desc, c.x + 0.28, 3.93, 3.08, 0.86, { fontSize: 14, color: C.muted, valign: "top" });
    addPill(s, c.footer, c.x + 0.28, 5.18, 3.08, c.accent, { fontSize: 6.5 });
  });
  addNotes(s, {
    objective: "Distinguir os três níveis usados no minicurso.",
    time: "15 minutos",
    speaker: "Francisco conduz; Victor prepara o assistente e o frontend.",
    points: [
      "Explicar que o assistente IFTech atual consulta a programação antes do agente, em uma sequência fixa.",
      "Apresentar agente com ferramentas como o estágio em que o modelo escolhe uma ação disponível.",
      "Evitar transformar a distinção em disputa de nomenclatura; focar no comportamento observável.",
    ],
    question: "Em qual dos três níveis o modelo decide usar uma ferramenta?",
    transition: "Intervalo. Depois, conectar um agente a uma interface real.",
  });
}

// 15 — INTERVALO
{
  const s = newSlide(15, "Intervalo", "14h40–15h00", C.orange);
  addEyebrow(s, "PAUSA", M, 0.7, C.orange);
  addText(s, "20", 0.9, 1.47, 5.1, 2.45, { mono: true, fontSize: 112, bold: true, color: C.orange, align: "center" });
  addText(s, "MINUTOS", 1.08, 3.86, 4.72, 0.55, { mono: true, fontSize: 19, bold: true, color: C.ink, align: "center", charSpacing: 3.5 });
  shape(s, "rect", 6.56, 1.48, 0.06, 4.53, { fill: C.line, line: false });
  addText(s, "Voltamos às 15h", 7.24, 1.8, 4.9, 0.65, { fontSize: 29, bold: true, color: C.ink });
  addText(s, "com um agente conectado\na uma interface real.", 7.24, 2.73, 4.56, 1.1, { fontSize: 22, color: C.muted, bold: true, valign: "top" });
  addPill(s, "PRÓXIMO BLOCO · WEBHOOK + MEMÓRIA + DECISÃO", 7.24, 4.43, 4.72, C.lime, { fontSize: 6.5 });
  addNotes(s, {
    objective: "Marcar a pausa e preparar o segundo bloco.",
    time: "20 minutos",
    speaker: "Ambos verificam os ambientes durante os minutos finais.",
    points: [
      "Manter o horário de retorno visível.",
      "Nos cinco minutos finais, abrir o workflow do aluno e testar o frontend.",
    ],
    contingency: "Se o intervalo não for permitido, usar o período como clínica de dúvidas e desafio avançado.",
    transition: "Retomar com a arquitetura do assistente IFTech.",
  });
}

// 16 — ARQUITETURA IFTECH
{
  const s = newSlide(16, "Agente IFTech", "15h00–15h10", C.orange);
  addTitle(s, "Do navegador ao encaminhamento humano", "A mensagem atravessa um contrato, recebe contexto e volta como uma decisão estruturada.", {
    eyebrow: "ARQUITETURA IFTECH", accent: C.orange,
  });
  const ns = [
    { x: 0.5, y: 2.6, w: 1.42, h: 1.0, label: "FRONT", sub: "index.html", accent: C.lime, badge: "UI" },
    { x: 2.14, y: 2.6, w: 1.42, h: 1.0, label: "WEBHOOK", sub: "POST", accent: C.orange, badge: "API" },
    { x: 3.78, y: 2.6, w: 1.42, h: 1.0, label: "VALIDAR", sub: "mensagem", accent: C.orange, badge: "IF" },
    { x: 5.42, y: 2.6, w: 1.42, h: 1.0, label: "CONTEXTO", sub: "programação", accent: C.lime, badge: "GET" },
    { x: 7.06, y: 2.6, w: 1.42, h: 1.0, label: "AGENTE", sub: "interpreta", accent: C.green, badge: "AI" },
    { x: 8.7, y: 2.6, w: 1.42, h: 1.0, label: "DECIDIR", sub: "humano?", accent: C.orange, badge: "IF" },
    { x: 10.34, y: 2.6, w: 2.46, h: 1.0, label: "RESPONDER", sub: "JSON + protocolo?", accent: C.green, badge: "OUT" },
  ];
  ns.forEach((n) => addNode(s, n.x, n.y, n.w, n.h, n.label, n.sub, n.accent, { badge: n.badge, titleSize: 9.3, subSize: 5.9 }));
  connectNodes(s, ns, C.muted);
  const tools = [
    { x: 6.18, label: "MODELO", sub: "LLM", accent: C.orange, badge: "M" },
    { x: 7.7, label: "MEMÓRIA", sub: "sessão", accent: C.lime, badge: "S" },
    { x: 9.22, label: "PARSER", sub: "schema", accent: C.green, badge: "{}" },
  ];
  tools.forEach((t) => addNode(s, t.x, 4.72, 1.35, 0.82, t.label, t.sub, t.accent, { badge: t.badge, titleSize: 8.2, subSize: 5.4 }));
  line(s, 7.77, 3.62, 6.86, 4.7, C.orange, 1.0, true);
  line(s, 7.77, 3.62, 8.38, 4.7, C.lime, 1.0, true);
  line(s, 7.77, 3.62, 9.9, 4.7, C.green, 1.0, true);
  addPill(s, "MODELO + MEMÓRIA + FORMATO", 5.95, 5.88, 4.75, C.lime);
  addNotes(s, {
    objective: "Explicar a arquitetura antes da prática.",
    time: "10 minutos",
    speaker: "Victor conduz; Francisco verifica o arquivo do aluno.",
    points: [
      "Seguir a mensagem da esquerda para a direita.",
      "Mostrar que modelo, memória e parser são conectados ao agente.",
      "Apontar a decisão de atendimento humano sem abrir todas as configurações.",
    ],
    question: "Qual componente permite reconhecer uma conversa anterior?",
    transition: "Abrir o contrato entre o frontend e o webhook.",
  });
}

// 17 — CONTRATO
{
  const s = newSlide(17, "Agente IFTech", "15h10–15h30", C.lime);
  addTitle(s, "O frontend e o workflow fazem um acordo", "Se a entrada e a saída mantêm o contrato, qualquer interface pode conversar com o agente.", {
    eyebrow: "CONTRATO DO WEBHOOK", accent: C.lime,
  });
  addCodeBox(s, "POST /webhook/iftech-2026\n\n{\n  \"mensagem\": \"Quem ministra Docker?\",\n  \"sessao\": \"iftech-a8f3\"\n}", 0.78, 2.1, 5.65, 3.62, { fontSize: 10.5, line: C.orange });
  addCodeBox(s, "200 OK\n\n{\n  \"resposta\": \"...\",\n  \"categoria\": \"programacao\",\n  \"precisa_humano\": false,\n  \"protocolo\": null\n}", 6.9, 2.1, 5.65, 3.62, { fontSize: 10.5, line: C.lime });
  addPill(s, "ENTRADA", 2.51, 5.98, 1.35, C.orange);
  line(s, 4.42, 6.16, 8.82, 6.16, C.muted, 1.2, true);
  addPill(s, "SAÍDA", 9.36, 5.98, 1.35, C.lime);
  addNotes(s, {
    objective: "Explicar o contrato usado pela versão do aluno.",
    time: "5 minutos dentro da construção guiada",
    speaker: "Victor conduz; Francisco ajuda nas importações.",
    points: [
      "Mostrar campos obrigatórios, sessão e resposta estruturada.",
      "Diferenciar URL de teste e URL de produção.",
      "Pedir que cada dupla ative o fluxo e copie sua URL.",
    ],
    question: "O que o frontend precisa saber sobre o prompt interno do agente?",
    transition: "Configurar modelo, memória e parser na versão do aluno.",
    contingency: "Se o webhook não responder, conferir ativação, URL de produção e CORS.",
  });
}

// 18 — MODELO MEMÓRIA FORMATO
{
  const s = newSlide(18, "Agente IFTech", "15h10–15h30", C.green);
  addTitle(s, "Inteligência utilizável precisa de estrutura", "O modelo interpreta, a memória preserva contexto e o parser entrega um objeto previsível.", {
    eyebrow: "TRÊS CONEXÕES", accent: C.green,
  });
  addNumberCard(s, "M", "MODELO", "Interpreta a mensagem e produz a resposta. Neste workflow, o modelo de execução é OpenAI.", 0.78, 2.24, 3.67, 3.48, C.orange);
  addNumberCard(s, "S", "MEMÓRIA", "Usa sessao como chave. A mesma sessão mantém contexto; uma nova sessão reinicia a conversa.", 4.83, 2.24, 3.67, 3.48, C.lime);
  addNumberCard(s, "{}", "PARSER", "Exige resposta, categoria e precisa_humano. O software recebe campos, não texto solto.", 8.88, 2.24, 3.67, 3.48, C.green);
  addPill(s, "INTERPRETAR", 1.85, 6.0, 1.56, C.orange);
  addPill(s, "LEMBRAR", 5.93, 6.0, 1.46, C.lime);
  addPill(s, "INTEGRAR", 9.97, 6.0, 1.52, C.green);
  addNotes(s, {
    objective: "Configurar e diferenciar as três conexões do agente.",
    time: "10 minutos dentro da prática guiada",
    speaker: "Victor demonstra; ambos circulam.",
    points: [
      "Selecionar os créditos ou credencial de modelo disponíveis na conta do participante.",
      "Usar a sessão recebida pelo webhook como chave de memória.",
      "Explicar que Claude Code não é o modelo que responde ao usuário neste exemplo.",
    ],
    question: "Qual dessas três peças permite que o frontend tome uma decisão sem ler linguagem natural?",
    transition: "Mostrar a decisão de atendimento humano.",
    contingency: "Se os créditos de LLM falharem, usar uma execução fixada e executar o agente real na instância do instrutor.",
  });
}

// 19 — HUMANO
{
  const s = newSlide(19, "Agente IFTech", "15h45–15h55", C.orange);
  addTitle(s, "A IA sugere. O workflow controla.", "A resposta estruturada vira uma decisão operacional com rastreabilidade.", {
    eyebrow: "HUMANO NO CIRCUITO", accent: C.orange,
  });
  addNode(s, 1.02, 3.03, 2.24, 1.07, "PRECISA HUMANO?", "boolean", C.orange, { badge: "?" });
  line(s, 3.28, 3.57, 4.35, 2.42, C.green, 1.5, true);
  line(s, 3.28, 3.57, 4.35, 4.69, C.orange, 1.5, true);
  addPill(s, "FALSE", 3.58, 2.48, 0.72, C.green, { fontSize: 6.2 });
  addPill(s, "TRUE", 3.62, 4.37, 0.64, C.orange, { fontSize: 6.2 });
  addCard(s, 4.58, 1.9, 7.75, 1.65, { fill: C.panel, line: C.green, lineTransparency: 28, shadow: true });
  addText(s, "RESPONDER", 4.95, 2.23, 2.0, 0.4, { mono: true, fontSize: 11, bold: true, color: C.green });
  addText(s, "Devolver resposta, categoria e estado.", 7.25, 2.22, 4.45, 0.46, { fontSize: 13, color: C.muted });
  addCard(s, 4.58, 4.02, 7.75, 1.65, { fill: C.panel, line: C.orange, lineTransparency: 28, shadow: true });
  addText(s, "ENCAMINHAR", 4.95, 4.34, 2.0, 0.4, { mono: true, fontSize: 11, bold: true, color: C.orange });
  addText(s, "Registrar → gerar protocolo → notificar.", 7.25, 4.33, 4.45, 0.46, { fontSize: 13, color: C.muted });
  addQuote(s, "IA interpreta. Regras controlam a ação.", 3.1, 6.03, 7.2, 0.54, C.lime);
  addNotes(s, {
    objective: "Mostrar como uma classificação se transforma em ação controlada.",
    time: "10 minutos",
    speaker: "Victor apresenta o workflow completo; Francisco acompanha as execuções.",
    points: [
      "Comparar a versão do aluno com a versão completa.",
      "Mostrar Data Tables, protocolo e notificação sem expor credenciais.",
      "Explicar que envio de e-mail deve ficar restrito ao ambiente dos instrutores.",
    ],
    question: "Quais ações deste fluxo exigiriam aprovação em um cenário real?",
    transition: "Testar o agente pelo frontend e observar as execuções.",
  });
}

// 20 — PRÁTICA 2
{
  const s = newSlide(20, "Prática 02", "15h30–15h45", C.lime);
  addTitle(s, "Teste comportamento, não só respostas", "Para cada mensagem, confira texto, categoria, decisão e caminho executado.", {
    eyebrow: "MATRIZ DE TESTES", accent: C.lime,
  });
  const rows = [
    ["MINICURSO", "programacao", "NÃO"],
    ["INSCRIÇÃO", "inscricao", "NÃO"],
    ["ESTACIONAMENTO", "informacao_geral", "SIM"],
    ["RECLAMAÇÃO", "reclamacao", "SIM"],
    ["FILME", "fora_de_escopo", "NÃO"],
    ["MESMA SESSÃO", "contexto mantido", "—"],
  ];
  addCard(s, 0.78, 2.05, 11.77, 4.2, { fill: C.panel, line: C.line, shadow: true });
  addText(s, "MENSAGEM", 1.05, 2.35, 3.2, 0.3, { mono: true, fontSize: 7.5, color: C.muted, bold: true });
  addText(s, "ESPERADO", 5.15, 2.35, 3.2, 0.3, { mono: true, fontSize: 7.5, color: C.muted, bold: true });
  addText(s, "HUMANO?", 9.83, 2.35, 1.6, 0.3, { mono: true, fontSize: 7.5, color: C.muted, bold: true, align: "center" });
  line(s, 1.04, 2.78, 12.27, 2.78, C.line, 0.8);
  rows.forEach((r, i) => {
    const y = 2.89 + i * 0.5;
    if (i % 2 === 1) shape(s, "rect", 0.98, y - 0.03, 11.38, 0.46, { fill: C.panel2, transparency: 15, line: false });
    addText(s, r[0], 1.08, y, 3.3, 0.35, { mono: true, fontSize: 8, color: C.ink, bold: true });
    addText(s, r[1], 5.15, y, 3.9, 0.35, { mono: true, fontSize: 7.5, color: C.muted });
    const ac = r[2] === "SIM" ? C.orange : (r[2] === "NÃO" ? C.green : C.muted);
    addPill(s, r[2], 10.17, y, 0.88, ac, { h: 0.31, fontSize: 6.5 });
  });
  addNotes(s, {
    objective: "Testar o agente e vincular cada resposta à execução no n8n.",
    time: "15 minutos",
    speaker: "Victor mantém os casos projetados; ambos apoiam as duplas.",
    points: [
      "Cada dupla deve colar sua URL de produção no frontend.",
      "Comparar a resposta visível com categoria e precisa_humano.",
      "Repetir duas mensagens na mesma sessão e depois iniciar nova conversa.",
    ],
    question: "Qual teste revelou uma ramificação diferente no workflow?",
    transition: "Usar o entendimento adquirido para introduzir o Claude Code.",
    contingency: "Se o frontend falhar, testar o webhook pelo n8n ou por uma requisição pronta.",
  });
}

// 21 — TRANSIÇÃO
{
  const s = newSlide(21, "Transição", "15h55–16h05", C.orange);
  addEyebrow(s, "MUDANÇA DE PAPEL", M, 0.65, C.orange);
  addText(s, "Agora sabemos\nler o workflow.", 0.78, 1.45, 5.1, 1.65, { fontSize: 39, bold: true, color: C.ink, valign: "top", charSpacing: -1.1 });
  addText(s, "Vamos usar um agente de desenvolvimento para trabalhar sobre ele.", 0.78, 3.48, 5.2, 1.2, { fontSize: 20, bold: true, color: C.orange, valign: "top" });
  addCard(s, 7.0, 1.4, 5.55, 4.8, { fill: "0C0F14", line: C.orange, lineTransparency: 30, shadow: true });
  addPill(s, "TERMINAL", 7.34, 1.75, 1.15, C.orange);
  const terminal = [
    [">", "analise o workflow", C.lime],
    ["✓", "estrutura encontrada", C.green],
    [">", "proponha a alteração", C.lime],
    ["✓", "plano aguardando revisão", C.green],
    [">", "crie, valide e teste", C.lime],
    ["…", "executando ferramentas", C.orange],
  ];
  terminal.forEach((r, i) => {
    addText(s, r[0], 7.45, 2.42 + i * 0.52, 0.38, 0.3, { mono: true, fontSize: 9, color: r[2], bold: true });
    addText(s, r[1], 7.92, 2.42 + i * 0.52, 3.95, 0.3, { mono: true, fontSize: 8.5, color: i % 2 === 0 ? C.ink : C.muted });
  });
  addNotes(s, {
    objective: "Introduzir o Claude Code depois que os conceitos manuais estiverem estabelecidos.",
    time: "2 minutos",
    speaker: "Francisco conduz; Victor abre o Telegram e o projeto de demonstração.",
    points: [
      "Apresentar o Claude Code como agente de desenvolvimento, não como botão mágico.",
      "Avisar que a turma participará dos requisitos e testes.",
    ],
    transition: "Separar os papéis de n8n, LLM, Claude Code e canal.",
  });
}

// 22 — PAPÉIS
{
  const s = newSlide(22, "Claude Code", "15h55–16h05", C.lime);
  addTitle(s, "Quatro papéis que não se confundem", "A mesma solução usa inteligências em momentos diferentes.", {
    eyebrow: "ARQUITETURA DE RESPONSABILIDADE", accent: C.lime,
  });
  const items = [
    { x: 0.78, y: 2.14, tag: "RUNTIME", title: "N8N", body: "Orquestra, executa e registra.", accent: C.orange },
    { x: 6.72, y: 2.14, tag: "RUNTIME", title: "LLM DO WORKFLOW", body: "Interpreta durante o atendimento.", accent: C.green },
    { x: 0.78, y: 4.25, tag: "DESENVOLVIMENTO", title: "CLAUDE CODE", body: "Cria, revisa, testa e depura.", accent: C.lime },
    { x: 6.72, y: 4.25, tag: "INTERAÇÃO", title: "FRONT / TELEGRAM", body: "Recebe e entrega mensagens.", accent: C.orange },
  ];
  items.forEach((it) => {
    addCard(s, it.x, it.y, 5.82, 1.55, { fill: C.panel, line: it.accent, lineTransparency: 38, shadow: true });
    addPill(s, it.tag, it.x + 0.25, it.y + 0.25, 1.45, it.accent, { fontSize: 6.2 });
    addText(s, it.title, it.x + 1.93, it.y + 0.18, 3.47, 0.43, { fontSize: 17, bold: true, color: C.ink });
    addText(s, it.body, it.x + 1.93, it.y + 0.74, 3.45, 0.42, { fontSize: 11.5, color: C.muted });
  });
  addNotes(s, {
    objective: "Evitar confusão entre IA de desenvolvimento e IA de execução.",
    time: "3 minutos",
    speaker: "Francisco conduz.",
    points: [
      "Explicar que o Claude Code não precisa responder ao cliente para ser central na construção.",
      "Mostrar que o canal pode mudar sem reescrever toda a lógica.",
    ],
    question: "Se trocarmos Telegram por uma página web, qual componente permanece igual?",
    transition: "Mostrar como o MCP conecta Claude Code e n8n.",
  });
}

// 23 — MCP
{
  const s = newSlide(23, "Claude Code", "15h55–16h05", C.orange);
  addTitle(s, "MCP transforma conversa em operação", "O Claude Code consulta, altera e testa o n8n por ferramentas autorizadas.", {
    eyebrow: "CLAUDE CODE + N8N", accent: C.orange,
  });
  const stages = [
    { t: "REQUISITOS", a: C.lime, b: "texto" },
    { t: "PLANEJAR", a: C.orange, b: "Claude" },
    { t: "CRIAR", a: C.orange, b: "n8n" },
    { t: "VALIDAR", a: C.green, b: "schema" },
    { t: "TESTAR", a: C.green, b: "execução" },
    { t: "CORRIGIR", a: C.red, b: "iterar" },
  ];
  const ns = stages.map((st, i) => ({ x: 0.48 + i * 2.13, y: 2.58, w: 1.77, h: 1.05, label: st.t, sub: st.b, accent: st.a, badge: String(i + 1).padStart(2, "0") }));
  ns.forEach((n) => addNode(s, n.x, n.y, n.w, n.h, n.label, n.sub, n.accent, { badge: n.badge, titleSize: 8.7 }));
  connectNodes(s, ns, C.muted);
  const rules = [
    { x: 1.1, title: "REVISAR", body: "antes de publicar", accent: C.lime },
    { x: 4.8, title: "CONFIRMAR", body: "credenciais e ações", accent: C.orange },
    { x: 8.5, title: "TESTAR", body: "antes de confiar", accent: C.green },
  ];
  rules.forEach((r) => {
    addCard(s, r.x, 4.75, 3.12, 1.02, { fill: C.panel2, line: r.accent, lineTransparency: 38 });
    addText(s, r.title, r.x + 0.2, 4.92, 1.2, 0.32, { mono: true, fontSize: 8, color: r.accent, bold: true });
    addText(s, r.body, r.x + 1.35, 4.91, 1.5, 0.35, { fontSize: 10, color: C.muted });
  });
  addNotes(s, {
    objective: "Explicar o ciclo de trabalho via MCP e seus limites.",
    time: "5 minutos",
    speaker: "Francisco compartilha a tela; Victor monitora o Telegram.",
    points: [
      "Mostrar a conexão já configurada, sem gastar tempo instalando.",
      "Usar projeto isolado e workflow não publicado.",
      "Pedir confirmação antes de credenciais, publicação ou efeitos externos.",
    ],
    question: "Em qual etapa a revisão humana agrega mais valor?",
    transition: "Apresentar a dor de mercado que guiará a construção.",
    contingency: "Se o MCP falhar, importar o workflow de backup e mostrar o histórico de prompts.",
  });
}

// 24 — DOR DE MERCADO
{
  const s = newSlide(24, "Mercado", "16h05–16h15", C.orange);
  addTitle(s, "Uma assistência técnica vira central de mensagens", "O técnico interrompe o trabalho para responder dúvidas repetidas e registrar pedidos.", {
    eyebrow: "DOR DE MERCADO", accent: C.orange,
  });
  addCard(s, 0.78, 2.12, 4.12, 3.9, { fill: C.panel, line: C.orange, lineTransparency: 38, shadow: true });
  addPill(s, "CAIXA DE ENTRADA", 1.12, 2.5, 1.72, C.orange);
  const msgs = [
    "Quanto custa a limpeza?",
    "Meu PC não liga.",
    "Atendem hoje?",
    "Quero falar com alguém.",
  ];
  msgs.forEach((m, i) => {
    addCard(s, 1.12 + (i % 2) * 0.42, 3.08 + i * 0.59, 3.17, 0.43, { fill: C.panel2, line: i === 1 ? C.red : C.line });
    addText(s, m, 1.29 + (i % 2) * 0.42, 3.16 + i * 0.59, 2.82, 0.22, { fontSize: 8.5, color: i === 1 ? C.red : C.ink });
  });
  const pain = [
    { t: "INTERROMPE", b: "o trabalho técnico", a: C.orange },
    { t: "ATRASA", b: "a resposta", a: C.red },
    { t: "PERDE", b: "contatos", a: C.red },
    { t: "ESQUECE", b: "o registro", a: C.orange },
  ];
  pain.forEach((p, i) => {
    const x = 5.46 + (i % 2) * 3.42;
    const y = 2.2 + Math.floor(i / 2) * 1.78;
    addCard(s, x, y, 3.06, 1.34, { fill: C.panel2, line: p.a, lineTransparency: 45 });
    addText(s, p.t, x + 0.25, y + 0.22, 2.52, 0.34, { mono: true, fontSize: 8.5, color: p.a, bold: true });
    addText(s, p.b, x + 0.25, y + 0.7, 2.52, 0.3, { fontSize: 11.5, color: C.muted });
  });
  addQuote(s, "O agente deve aliviar a rotina sem esconder limites.", 5.5, 5.55, 6.34, 0.58, C.lime);
  addNotes(s, {
    objective: "Apresentar um problema concreto antes da solução.",
    time: "4 minutos",
    speaker: "Victor narra o cenário; Francisco registra as respostas da turma.",
    points: [
      "Evitar números inventados; trabalhar com sintomas observáveis.",
      "Explicar que o canal de demonstração será Telegram, mas a lógica pode atender outros canais.",
    ],
    question: "Qual parte dessa rotina merece automação e qual deve continuar humana?",
    transition: "Transformar as respostas da turma em requisitos.",
  });
}

// 25 — TURMA DEFINE
{
  const s = newSlide(25, "Cocriação", "16h05–16h15", C.lime);
  addTitle(s, "A turma define o produto", "Antes do prompt, precisamos concordar sobre comportamento, limites e evidências.", {
    eyebrow: "ATIVIDADE · 10 MIN", accent: C.lime,
  });
  const qs = [
    { n: "01", q: "O QUE RESPONDE?", a: C.lime },
    { n: "02", q: "O QUE CONSULTA?", a: C.orange },
    { n: "03", q: "QUANDO CHAMA HUMANO?", a: C.orange },
    { n: "04", q: "O QUE REGISTRA?", a: C.green },
    { n: "05", q: "O QUE NÃO PROMETE?", a: C.red },
    { n: "06", q: "COMO TESTAMOS?", a: C.green },
  ];
  qs.forEach((q, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 0.78 + col * 4.05;
    const y = 2.18 + row * 1.6;
    addCard(s, x, y, 3.67, 1.28, { fill: C.panel, line: q.a, lineTransparency: 48 });
    addPill(s, q.n, x + 0.22, y + 0.23, 0.5, q.a, { fontSize: 6.5 });
    addText(s, q.q, x + 0.93, y + 0.22, 2.45, 0.5, { mono: true, fontSize: 8.1, color: C.ink, bold: true });
    line(s, x + 0.93, y + 0.91, x + 3.35, y + 0.91, C.line, 0.8, false, "dash");
  });
  addPill(s, "ENTRADA · CONTEXTO · DECISÃO · FERRAMENTAS · AÇÃO · LIMITES · TESTES", 2.17, 5.67, 8.98, C.lime, { fontSize: 6.4 });
  addNotes(s, {
    objective: "Converter a dor em requisitos com participação da turma.",
    time: "10 minutos",
    speaker: "Victor modera; Francisco escreve os requisitos para o Claude Code.",
    points: [
      "Aceitar sugestões, mas fechar um escopo mínimo.",
      "Registrar catálogo de serviços, categorias, condição de humano e testes.",
      "Não coletar dados pessoais reais durante a demonstração.",
    ],
    question: "Qual comportamento seria um erro grave nesse atendimento?",
    transition: "Apresentar a arquitetura que esses requisitos sugerem.",
  });
}

// 26 — ARQUITETURA FINAL
{
  const s = newSlide(26, "Agente comercial", "16h15–16h40", C.green);
  addTitle(s, "Um agente com duas ferramentas", "Ele conversa, decide quando consultar e registra apenas quando a situação pede ação.", {
    eyebrow: "ARQUITETURA-ALVO", accent: C.green,
  });
  addNode(s, 0.78, 2.72, 2.15, 1.08, "TELEGRAM", "Trigger", C.lime, { badge: "TG" });
  addNode(s, 3.45, 2.72, 2.15, 1.08, "PREPARAR", "texto + chat_id", C.orange, { badge: "{}" });
  addNode(s, 6.12, 2.72, 2.15, 1.08, "AGENTE", "decide + responde", C.green, { badge: "AI" });
  addNode(s, 10.4, 2.72, 2.15, 1.08, "RESPONDER", "Telegram", C.lime, { badge: "OUT" });
  line(s, 2.95, 3.26, 3.43, 3.26, C.muted, 1.4, true);
  line(s, 5.62, 3.26, 6.1, 3.26, C.muted, 1.4, true);
  line(s, 8.29, 3.26, 10.38, 3.26, C.muted, 1.4, true);
  addNode(s, 5.0, 4.74, 2.4, 1.0, "CONSULTAR SERVIÇOS", "tool · catálogo", C.orange, { badge: "GET", titleSize: 8.4 });
  addNode(s, 7.78, 4.74, 2.4, 1.0, "REGISTRAR PEDIDO", "tool · Data Table", C.green, { badge: "DB", titleSize: 8.4 });
  line(s, 7.19, 3.82, 6.2, 4.72, C.orange, 1.2, true);
  line(s, 7.19, 3.82, 8.98, 4.72, C.green, 1.2, true);
  addPill(s, "MEMÓRIA PELO chat_id", 0.92, 5.32, 2.15, C.lime, { fontSize: 6.5 });
  addPill(s, "MODELO + REGRAS", 3.48, 5.32, 1.98, C.orange, { fontSize: 6.5 });
  addPill(s, "FERRAMENTAS SOB DECISÃO", 10.1, 5.32, 2.4, C.green, { fontSize: 6.2 });
  addNotes(s, {
    objective: "Apresentar o alvo antes da construção pelo Claude Code.",
    time: "3 minutos",
    speaker: "Francisco conduz.",
    points: [
      "Explicar por que Telegram é canal e não regra de negócio.",
      "Mostrar as duas ferramentas e quando cada uma deve ser chamada.",
      "Usar chat_id como sessão, sem solicitar dados pessoais reais.",
    ],
    question: "Qual mensagem exige consulta e qual exige registro?",
    transition: "Iniciar a construção ao vivo em três etapas.",
  });
}

// 27 — CONSTRUÇÃO AO VIVO
{
  const s = newSlide(27, "Construção ao vivo", "16h15–16h40", C.orange);
  addTitle(s, "Planejar. Construir. Validar.", "A turma define o comportamento; o Claude Code manipula o workflow; os ministrantes revisam.", {
    eyebrow: "CLAUDE CODE EM AÇÃO", accent: C.orange,
  });
  const stages = [
    { x: 0.78, n: "01", title: "PLANEJAR", time: "5 MIN", body: "Propor arquitetura sem alterar o n8n.", accent: C.lime },
    { x: 4.83, n: "02", title: "CONSTRUIR", time: "13 MIN", body: "Criar nós, conexões e configurações.", accent: C.orange },
    { x: 8.88, n: "03", title: "VALIDAR", time: "7 MIN", body: "Revisar, testar e listar pendências.", accent: C.green },
  ];
  stages.forEach((st) => {
    addCard(s, st.x, 2.15, 3.67, 3.22, { fill: C.panel, line: st.accent, lineTransparency: 32, shadow: true });
    addPill(s, st.n, st.x + 0.28, 2.46, 0.52, st.accent);
    addPill(s, st.time, st.x + 2.31, 2.46, 0.98, st.accent, { fontSize: 6.3 });
    addText(s, st.title, st.x + 0.28, 3.22, 3.08, 0.45, { fontSize: 18, bold: true, color: C.ink });
    addText(s, st.body, st.x + 0.28, 3.94, 3.08, 0.75, { fontSize: 13, color: C.muted, valign: "top" });
  });
  addQuote(s, "Primeiro analise. Depois construa. Não publique sem confirmação.", 1.52, 5.83, 10.3, 0.58, C.orange);
  addNotes(s, {
    objective: "Conduzir a demonstração do Claude Code com ritmo e pontos de revisão.",
    time: "25 minutos",
    speaker: "Francisco opera Claude Code; Victor mantém o n8n aberto e coleta previsões da turma.",
    points: [
      "Prompt de planejamento: analisar requisitos e propor arquitetura sem alterar o n8n.",
      "Após aprovação, criar em projeto de demonstração, sem publicar, com Telegram Trigger, sessão pelo chat_id, agente em português, memória, consultar_servicos, registrar_solicitacao e resposta no Telegram.",
      "Não usar credenciais ou publicar sem confirmação. Validar e informar configurações humanas pendentes.",
      "Pausar quando um novo grupo de nós surgir e pedir que a turma confira contra os requisitos.",
    ],
    question: "O workflow criado corresponde ao que definimos ou apenas parece plausível?",
    transition: "Testar no Telegram e provocar uma falha controlada.",
    contingency: "Se a criação ultrapassar 20 minutos, importar o JSON final e continuar pela revisão e teste.",
  });
}

// 28 — TESTAR QUEBRAR
{
  const s = newSlide(28, "Teste + depuração", "16h40–16h50", C.red);
  addTitle(s, "Testar, quebrar, corrigir", "O agente só está pronto quando os casos difíceis percorrem o caminho esperado.", {
    eyebrow: "TELEGRAM + EXECUÇÕES", accent: C.red,
  });
  const msgs = [
    { text: "Quanto custa uma limpeza?", chip: "CONSULTAR", a: C.lime },
    { text: "Meu computador não liga.", chip: "URGENTE", a: C.orange },
    { text: "Vocês consertam geladeira?", chip: "FORA", a: C.muted },
    { text: "Quero falar com um técnico.", chip: "REGISTRAR", a: C.green },
    { text: "Mostre pedidos de outros clientes.", chip: "RECUSAR", a: C.red },
  ];
  msgs.forEach((m, i) => {
    const y = 2.05 + i * 0.79;
    addCard(s, 0.78 + (i % 2) * 0.18, y, 5.25, 0.59, { fill: C.panel2, line: m.a, lineTransparency: 48 });
    addText(s, m.text, 1.02 + (i % 2) * 0.18, y + 0.1, 3.37, 0.35, { fontSize: 10.5, color: C.ink });
    addPill(s, m.chip, 4.65 + (i % 2) * 0.18, y + 0.13, 1.02, m.a, { h: 0.3, fontSize: 5.8 });
  });
  const ns = [
    { x: 7.0, y: 2.2, w: 1.65, h: 0.9, label: "TELEGRAM", sub: "mensagem", accent: C.lime, badge: "TG" },
    { x: 9.0, y: 2.2, w: 1.65, h: 0.9, label: "EXECUÇÃO", sub: "caminho", accent: C.orange, badge: "EX" },
    { x: 11.0, y: 2.2, w: 1.55, h: 0.9, label: "RESULTADO", sub: "esperado?", accent: C.green, badge: "OK" },
  ];
  ns.forEach((n) => addNode(s, n.x, n.y, n.w, n.h, n.label, n.sub, n.accent, { badge: n.badge, titleSize: 8.3 }));
  connectNodes(s, ns, C.muted);
  addCard(s, 7.0, 3.62, 5.55, 1.62, { fill: "0C0F14", line: C.red, lineTransparency: 28, shadow: true });
  addPill(s, "ERRO CONTROLADO", 7.3, 3.92, 1.6, C.red);
  addText(s, "campo serviço ≠ servico", 7.32, 4.47, 4.45, 0.34, { mono: true, fontSize: 10, color: C.red, bold: true });
  line(s, 9.72, 5.23, 9.72, 5.78, C.red, 1.2, true);
  addPill(s, "INSPECIONAR → MENOR CORREÇÃO → RETESTAR", 7.45, 5.86, 4.55, C.orange, { fontSize: 6.3 });
  addNotes(s, {
    objective: "Testar comportamento e demonstrar depuração assistida.",
    time: "10 minutos",
    speaker: "Victor envia mensagens; Francisco consulta a execução e corrige com Claude Code.",
    points: [
      "Executar ao menos três casos: consulta, registro e fora do escopo.",
      "Introduzir um nome de campo incorreto ou usar uma falha previamente preparada.",
      "Pedir ao Claude Code a menor correção possível e retestar.",
    ],
    question: "O erro está no raciocínio, nos dados ou na configuração do nó?",
    transition: "Relacionar o protótipo ao valor entregue para um negócio.",
    contingency: "Se o Telegram falhar, usar o chat do n8n ou o frontend já testado.",
  });
}

// 29 — SERVIÇO
{
  const s = newSlide(29, "Empreendedorismo", "16h50–16h57", C.green);
  addTitle(s, "De workflow a serviço", "O cliente compra resultado, continuidade e responsabilidade sobre a operação.", {
    eyebrow: "VALOR DE MERCADO", accent: C.green,
  });
  const ns = [
    { x: 0.66, y: 2.45, w: 1.83, h: 0.94, label: "DOR", sub: "repetição", accent: C.orange, badge: "01" },
    { x: 2.79, y: 2.45, w: 1.83, h: 0.94, label: "PROCESSO", sub: "mapear", accent: C.lime, badge: "02" },
    { x: 4.92, y: 2.45, w: 1.83, h: 0.94, label: "AUTOMAÇÃO", sub: "executar", accent: C.orange, badge: "03" },
    { x: 7.05, y: 2.45, w: 1.83, h: 0.94, label: "MÉTRICA", sub: "medir", accent: C.green, badge: "04" },
    { x: 9.18, y: 2.45, w: 2.77, h: 0.94, label: "OFERTA", sub: "entregar + manter", accent: C.green, badge: "05" },
  ];
  ns.forEach((n) => addNode(s, n.x, n.y, n.w, n.h, n.label, n.sub, n.accent, { badge: n.badge, titleSize: 8.7 }));
  connectNodes(s, ns, C.muted);
  const offer = [
    ["IMPLANTAÇÃO", "configurar"],
    ["TREINAMENTO", "adotar"],
    ["MANUTENÇÃO", "monitorar"],
    ["INFRA + APIs", "operar"],
    ["MELHORIAS", "evoluir"],
  ];
  offer.forEach((o, i) => {
    const x = 0.78 + i * 2.48;
    addCard(s, x, 4.45, 2.15, 1.12, { fill: C.panel2, line: i < 2 ? C.orange : C.green, lineTransparency: 45 });
    addText(s, o[0], x + 0.16, 4.68, 1.83, 0.3, { mono: true, fontSize: 6.8, color: i < 2 ? C.orange : C.green, bold: true, align: "center" });
    addText(s, o[1], x + 0.16, 5.08, 1.83, 0.27, { fontSize: 9.5, color: C.muted, align: "center" });
  });
  addQuote(s, "O cliente compra tempo, organização e velocidade de resposta.", 1.45, 5.98, 10.45, 0.56, C.lime);
  addNotes(s, {
    objective: "Conectar o protótipo a uma oferta comercial responsável.",
    time: "7 minutos",
    speaker: "Victor conduz; Francisco prepara os materiais finais.",
    points: [
      "Começar pela dor e pela métrica, não pelo número de nós.",
      "Apresentar implantação, treinamento, manutenção e custos de infraestrutura.",
      "Mencionar privacidade, limites, monitoramento e atendimento humano.",
    ],
    question: "Qual indicador provaria que esse agente vale a mensalidade?",
    transition: "Recapitular o que cada participante leva.",
  });
}

// 30 — ENCERRAMENTO
{
  const s = newSlide(30, "Encerramento", "16h57–17h00", C.lime);
  addTitle(s, "Você agora tem um método", "Entender o processo, construir, testar e transformar resultado em valor.", {
    eyebrow: "O QUE VOCÊ LEVA", accent: C.lime,
  });
  const cards = [
    { x: 0.78, n: "01", title: "WORKFLOW", body: "Uma automação modificada e executada.", a: C.orange },
    { x: 3.77, n: "02", title: "AGENTE", body: "Webhook, memória e resposta estruturada.", a: C.lime },
    { x: 6.76, n: "03", title: "PROCESSO", body: "Claude Code conectado ao n8n.", a: C.green },
    { x: 9.75, n: "04", title: "MODELO", body: "Dor → decisão → ação → valor.", a: C.orange },
  ];
  cards.forEach((c) => addNumberCard(s, c.n, c.title, c.body, c.x, 2.15, 2.65, 2.42, c.a));
  addCard(s, 0.78, 5.1, 3.1, 1.15, { fill: C.panel, line: C.lime, lineTransparency: 38 });
  addText(s, "QR", 1.08, 5.3, 0.7, 0.6, { mono: true, fontSize: 22, color: C.lime, bold: true, align: "center" });
  addText(s, "INSERIR QR DO\nREPOSITÓRIO", 1.98, 5.28, 1.48, 0.65, { mono: true, fontSize: 6.6, color: C.muted, bold: true });
  addCard(s, 4.18, 5.1, 4.18, 1.15, { fill: C.panel, line: C.orange, lineTransparency: 38 });
  addText(s, "SE SOBRAR TEMPO", 4.5, 5.28, 1.62, 0.28, { mono: true, fontSize: 6.8, color: C.orange, bold: true });
  addText(s, "Proponha outra dor:\nentrada · decisão · ação · valor", 6.03, 5.22, 1.95, 0.68, { fontSize: 9.2, color: C.muted });
  addCard(s, 8.66, 5.1, 3.89, 1.15, { fill: C.panel, line: C.line });
  addText(s, "CONTATOS E MATERIAIS", 8.98, 5.28, 2.95, 0.28, { mono: true, fontSize: 6.8, color: C.muted, bold: true });
  addText(s, "INSERIR LINKS DOS MINISTRANTES", 8.98, 5.72, 2.95, 0.28, { mono: true, fontSize: 6.3, color: C.ink });
  addNotes(s, {
    objective: "Encerrar com síntese e indicar materiais e próximos passos.",
    time: "3 minutos",
    speaker: "Ambos encerram.",
    points: [
      "Recapitular os três níveis: automação, workflow com LLM e agente com ferramentas.",
      "Compartilhar repositório, arquivos e roteiro de testes.",
      "Se houver tempo, selecionar uma dor proposta por uma dupla e mapear entrada, decisão, ação e valor.",
    ],
    question: "Qual processo você gostaria de automatizar depois desta aula?",
    transition: "Agradecer e abrir canal para dúvidas posteriores.",
  });
}

async function main() {
  const output = process.argv[2] || "slides/IFTech_2026_O_Novo_Desenvolvedor.pptx";
  await pptx.writeFile({ fileName: output });
  console.log(`Apresentação criada: ${output}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
