import fs from "node:fs/promises";
import path from "node:path";
import { Presentation, PresentationFile } from "@oai/artifact-tool";

const { RUNTIME_NODE_MODULES, SKILL_DIR, TMP_DIR, WORKSPACE_DIR, FINAL_PPTX } = process.env;
if (!RUNTIME_NODE_MODULES || !SKILL_DIR || !TMP_DIR || !WORKSPACE_DIR || !FINAL_PPTX) {
  throw new Error("Missing runtime paths");
}

const { pathToFileURL } = await import("node:url");
const { finalizePresentation } = await import(pathToFileURL(
  path.join(SKILL_DIR, "container_tools/artifact_tool_utils.mjs"),
).href);

const W = 1280;
const H = 720;
const C = {
  white: "#F7F7F5",
  muted: "#B7B7B7",
  red: "#E51B23",
  red2: "#A70F14",
  gold: "#FFB51B",
  green: "#24D66B",
  black: "#060606",
};
const F = { title: "Impact", body: "Arial", narrow: "Arial Narrow" };

const assetsDir = path.join(WORKSPACE_DIR, ".codex-build/kidland-benchmark/assets");
const bg = new Uint8Array(await fs.readFile(path.join(assetsDir, "background.png")));
const kidlandConcept = new Uint8Array(await fs.readFile(path.join(assetsDir, "kidland-concept.jpg")));
const starKids = new Uint8Array(await fs.readFile(path.join(assetsDir, "star-kids.jpg")));
const pikTotal = new Uint8Array(await fs.readFile(path.join(assetsDir, "pik-total.jpg")));
const planetaKids = new Uint8Array(await fs.readFile(path.join(assetsDir, "planeta-kids.jpg")));

const p = Presentation.create({ slideSize: { width: W, height: H } });

function text(slide, value, left, top, width, height, opts = {}) {
  const s = slide.shapes.add({
    geometry: "textbox",
    position: { left, top, width, height },
    fill: opts.fill ?? "none",
    line: opts.line ?? { fill: "none", width: 0 },
    borderRadius: opts.borderRadius,
  });
  s.text = value;
  s.text.style = {
    typeface: opts.font ?? F.body,
    fontSize: opts.size ?? 20,
    bold: opts.bold ?? false,
    color: opts.color ?? C.white,
    align: opts.align ?? "left",
    autoFit: opts.autoFit ?? "shrink",
  };
  return s;
}

function rect(slide, left, top, width, height, fill, line = { fill: "none", width: 0 }, radius = 0) {
  return slide.shapes.add({ geometry: radius ? "roundRect" : "rect", position: { left, top, width, height }, fill, line, borderRadius: radius || undefined });
}

function img(slide, bytes, left, top, width, height, alt, fit = "cover", crop) {
  return slide.images.add({ blob: bytes, contentType: "image/jpeg", alt, fit, crop, position: { left, top, width, height }, geometry: "roundRect", borderRadius: 8 });
}

function bgSlide(slide, page, section = "BENCHMARKING") {
  slide.background.fill = C.black;
  slide.images.add({ blob: bg, contentType: "image/png", alt: "Textura escura em preto e vermelho", fit: "cover", position: { left: 0, top: 0, width: W, height: H } });
  text(slide, section, 48, 28, 340, 32, { font: F.body, size: 19, bold: true, color: C.white });
  text(slide, `${String(page).padStart(2, "0")}  /  06`, 1080, 31, 140, 24, { font: F.body, size: 15, color: C.muted, align: "right" });
  rect(slide, 48, 676, 1184, 1, C.red2);
  text(slide, "V4 COMPANY  /  BENCHMARKING", 48, 687, 420, 18, { font: F.body, size: 12, bold: true, color: C.muted });
  text(slide, "KIDLAND GUARULHOS", 1030, 687, 202, 18, { font: F.body, size: 12, bold: true, color: C.white, align: "right" });
}

function title(slide, main, sub = "") {
  text(slide, main, 48, 70, 950, 72, { font: F.title, size: 51, color: C.white });
  if (sub) text(slide, sub, 48, 137, 980, 34, { font: F.body, size: 22, bold: true, color: C.red });
}

function redLabel(slide, label, left, top, width) {
  rect(slide, left, top, width, 28, C.red);
  text(slide, label, left + 8, top + 3, width - 16, 22, { font: F.body, size: 16, bold: true, color: C.white });
}

function bullet(slide, label, body, left, top, width) {
  redLabel(slide, label, left, top, 128);
  text(slide, body, left + 142, top + 1, width - 142, 32, { font: F.body, size: 17, color: C.white });
}

function notes(slide, content) {
  slide.speakerNotes.textFrame.setText(content);
}

// 1. Cover
{
  const slide = p.slides.add();
  slide.background.fill = C.black;
  slide.images.add({ blob: bg, contentType: "image/png", alt: "Textura escura em preto e vermelho", fit: "cover", position: { left: 0, top: 0, width: W, height: H } });
  img(slide, kidlandConcept, 790, 92, 398, 500, "Representação visual do projeto KidLand", "cover", { left: 0.06, top: 0, right: 0.02, bottom: 0 });
  rect(slide, 786, 90, 406, 504, "none", { fill: C.red, width: 2 }, 14);
  text(slide, "BENCHMARKING", 48, 84, 690, 80, { font: F.title, size: 64, color: C.white });
  text(slide, "KidLand Guarulhos", 48, 170, 650, 54, { font: F.body, size: 34, bold: true, color: C.red });
  text(slide, "Principais concorrentes, sinais de mercado e espaço de entrada para a inauguração.", 48, 246, 610, 72, { font: F.body, size: 25, color: C.white });
  rect(slide, 48, 380, 610, 1, C.red2);
  text(slide, "PRAÇA", 48, 408, 90, 20, { font: F.body, size: 14, bold: true, color: C.red });
  text(slide, "Guarulhos, SP", 48, 435, 240, 34, { font: F.body, size: 24, bold: true, color: C.white });
  text(slide, "MOMENTO", 330, 408, 100, 20, { font: F.body, size: 14, bold: true, color: C.red });
  text(slide, "Pré-inauguração", 330, 435, 250, 34, { font: F.body, size: 24, bold: true, color: C.white });
  text(slide, "Imagem à direita: representação do projeto publicada no site da KidLand; o próprio site informa que as imagens iniciais são conceituais.", 790, 604, 398, 44, { font: F.body, size: 12, color: C.muted });
  text(slide, "10.09.2026", 48, 653, 180, 20, { font: F.body, size: 14, bold: true, color: C.muted });
  text(slide, "V4 COMPANY", 1042, 653, 190, 20, { font: F.body, size: 14, bold: true, color: C.white, align: "right" });
  notes(slide, "Fontes: https://buffetkidland.com.br/ e https://buffetkidland.com.br/sobre/\nImagem: https://buffetkidland.com.br/wp-content/uploads/2026/07/Kindland-1.jpg\nA marca aparece publicamente como KidLand. O site informa inauguração prevista para agosto de 2026 e que parte das imagens é representação do projeto.");
}

// 2. Competitive landscape
{
  const slide = p.slides.add();
  bgSlide(slide, 2);
  title(slide, "Cenário competitivo", "A disputa já é forte em três ativos");
  text(slide, "Os concorrentes mais relevantes já chegam com prova social, atrações e um processo comercial visível. A KidLand entra com um conceito mais autoral, mas ainda precisa converter expectativa em confiança.", 48, 202, 494, 118, { font: F.body, size: 24, color: C.white });
  redLabel(slide, "KIDLAND", 48, 352, 130);
  text(slide, "Floresta encantada + conforto dos adultos + gastronomia premium", 48, 389, 470, 64, { font: F.body, size: 22, bold: true, color: C.white });
  text(slide, "Diferencial de conceito. Prova social ainda em construção.", 48, 472, 460, 44, { font: F.body, size: 17, color: C.muted });

  const cards = [
    { name: "STAR KIDS MAIA", bytes: starKids, x: 590, tag: "PROVA SOCIAL", body: "4,9★ e 2 mil+ avaliações; mais de 30 atrações divulgadas." },
    { name: "PIK TOTAL", bytes: pikTotal, x: 804, tag: "OFERTA", body: "Desde 2011; 3 pacotes, WhatsApp e promessa de cardápio com 30+ salgados." },
    { name: "PLANETA KIDS", bytes: planetaKids, x: 1018, tag: "ESCALA", body: "Unidade de 900 m², até 150 convidados e presença de rede." },
  ];
  for (const c of cards) {
    img(slide, c.bytes, c.x, 210, 190, 156, c.name, "cover");
    redLabel(slide, c.tag, c.x, 382, 190);
    text(slide, c.name, c.x, 422, 190, 26, { font: F.body, size: 16, bold: true, color: C.white });
    text(slide, c.body, c.x, 456, 190, 112, { font: F.body, size: 15, color: C.white });
  }
  rect(slide, 48, 582, 1132, 1, C.red2);
  text(slide, "Leitura: KidLand não precisa vencer pelo número bruto de brinquedos. Precisa ser reconhecida por uma experiência que os concorrentes não comunicam com a mesma clareza.", 48, 603, 1080, 34, { font: F.body, size: 18, bold: true, color: C.gold });
  notes(slide, "Fontes: https://buffetkidland.com.br/; https://starkidsbuffetoficial.com.br/unidade-maia/; https://buffetpiktotal.com.br/; https://www.planetakids.com.br/buffet-infantil-guarulhos.html\nImagens: páginas oficiais dos concorrentes, baixadas em 10/09/2026.\nStar Kids: o site oficial divulga mais de 30 atrações na unidade Maia. Pik Total: o site informa operação desde 2011, três pacotes e mais de 30 tipos de salgados. Planeta Kids: página da unidade informa 900 m² e capacidade de até 150 convidados.");
}

// 3. Ratings
{
  const slide = p.slides.add();
  bgSlide(slide, 3);
  title(slide, "Benchmarking", "Comparativo de ratings");
  text(slide, "A reputação local já é um ativo competitivo. A KidLand começa sem histórico de avaliações, então o lançamento precisa criar prova social desde os primeiros eventos.", 48, 190, 468, 84, { font: F.body, size: 21, color: C.white });
  const table = slide.tables.add({
    rows: 5,
    columns: 4,
    left: 48,
    top: 306,
    width: 520,
    height: 280,
    columnWidths: [230, 80, 100, 110],
    values: [
      ["Estabelecimento", "Rating", "Reviews", "Status"],
      ["KidLand Guarulhos", "—", "0", "PRÉ"],
      ["Star Kids Maia", "4,9 ★", "2,0k+", "ATIVO"],
      ["Pik Total", "4,8 ★", "2,5k+", "ATIVO"],
      ["Planeta Kids Guarulhos", "4,5 ★", "1,0k+", "ATIVO"],
    ],
  });
  table.borders.assign({ style: "solid", fill: C.red2, width: 1 });
  table.styleOptions = { headerRow: true, bandedRows: false };
  for (let c = 0; c < 4; c++) {
    table.getCell(0, c).fill = C.red;
    table.getCell(0, c).text.style = { typeface: F.body, fontSize: 16, bold: true, color: C.white };
  }
  for (let r = 1; r < 5; r++) {
    for (let c = 0; c < 4; c++) {
      const cell = table.getCell(r, c);
      cell.fill = r === 1 ? "#150A0A" : "#080808";
      cell.text.style = { typeface: F.body, fontSize: 16, color: c === 1 ? C.gold : c === 3 ? C.green : C.white, bold: c === 0 || c === 3 };
    }
  }
  img(slide, starKids, 636, 216, 255, 168, "Star Kids Maia", "cover");
  img(slide, pikTotal, 904, 216, 300, 168, "Pik Total", "cover");
  img(slide, planetaKids, 636, 408, 568, 164, "Planeta Kids Guarulhos", "cover");
  redLabel(slide, "INSIGHT", 636, 593, 106);
  text(slide, "Os três concorrentes somam mais de 5 mil avaliações visíveis. A primeira meta da KidLand deve ser construir volume e qualidade de reviews com um roteiro pós-evento.", 756, 591, 448, 48, { font: F.body, size: 15, color: C.white });
  notes(slide, "Fontes de ratings: consulta pública do Google para ‘buffet infantil Guarulhos’ em 10/09/2026, que exibiu Planeta Kids 4,5 e 1 mil avaliações, Star Kids Vila Galvão 4,9 e 2,7 mil avaliações e Pik Total 4,8 e 2,5 mil avaliações; https://tudoaquiguarulhos.com.br/picanco/star-kids-buffet-unidade-maia; https://tudoaquiguarulhos.com.br/bonsucesso/buffet-planeta-kids-guarulhos; https://tudoaquiguarulhos.com.br/picanco/buffet-pik-total-suplicy\nObservação: ratings e volumes variam conforme a unidade e a atualização do Google. A KidLand ainda está em pré-inauguração, portanto não possui histórico público de avaliações.");
}

// 4. Price
{
  const slide = p.slides.add();
  bgSlide(slide, 4);
  title(slide, "Benchmarking", "Faixa de preço por convidado");
  text(slide, "Os principais concorrentes não deixam o preço exposto como tabela fixa. A venda acontece por orçamento, pacote e degustação, o que aumenta a importância da percepção de valor.", 48, 190, 472, 84, { font: F.body, size: 21, color: C.white });
  const table = slide.tables.add({
    rows: 5,
    columns: 3,
    left: 48,
    top: 306,
    width: 520,
    height: 245,
    columnWidths: [220, 135, 165],
    values: [
      ["Estabelecimento", "Sinal público", "Leitura"],
      ["KidLand", "Sob consulta", "Menus Play e Prime"],
      ["Star Kids Maia", "Sob consulta", "+30 atrações"],
      ["Pik Total", "Sob consulta", "3 pacotes"],
      ["Planeta Kids", "Sob consulta", "Degustação + orçamento"],
    ],
  });
  table.borders.assign({ style: "solid", fill: C.red2, width: 1 });
  for (let c = 0; c < 3; c++) {
    table.getCell(0, c).fill = C.red;
    table.getCell(0, c).text.style = { typeface: F.body, fontSize: 15, bold: true, color: C.white };
  }
  for (let r = 1; r < 5; r++) {
    for (let c = 0; c < 3; c++) {
      const cell = table.getCell(r, c);
      cell.fill = r === 1 ? "#150A0A" : "#080808";
      cell.text.style = { typeface: F.body, fontSize: 15, color: c === 1 ? C.gold : C.white, bold: c === 0 };
    }
  }
  rect(slide, 48, 579, 520, 72, "#120808", { fill: C.red, width: 2 }, 12);
  redLabel(slide, "MERCADO", 66, 593, 122);
  text(slide, "R$ 60–150 / pessoa\nEventos temáticos completos podem chegar a R$ 180", 180, 590, 360, 46, { font: F.body, size: 17, bold: true, color: C.white });

  img(slide, kidlandConcept, 636, 210, 568, 276, "Representação conceitual da KidLand", "cover", { left: 0, top: 0.08, right: 0, bottom: 0.08 });
  redLabel(slide, "INSIGHT", 636, 511, 106);
  text(slide, "A KidLand pode ancorar o premium sem competir por desconto: Menu Play para entrada e Menu Prime para elevar ticket e percepção.", 756, 509, 448, 64, { font: F.body, size: 18, color: C.white });
  text(slide, "Faixa de mercado divulgada por fonte local. Não substitui cotação individual e deve ser atualizada com cliente oculto antes da decisão de preço.", 636, 604, 568, 28, { font: F.body, size: 12, color: C.muted });
  notes(slide, "Fontes: https://buffetkidland.com.br/ (Menus Play e Prime, condições de inauguração sob consulta); https://starkidsbuffetoficial.com.br/unidade-maia/ (solicitação de orçamento); https://buffetpiktotal.com.br/ (pacotes e solicitação de orçamento); https://www.planetakids.com.br/buffet-infantil/ (degustação e orçamento); https://buffetguarulhos.com/servico/buffet-para-festa-infantil/ (faixa pública de mercado de R$60 a R$150 por pessoa e menção a eventos temáticos até R$180).\nOs concorrentes analisados não exibem uma tabela de preços por pessoa nas páginas consultadas. A faixa serve como referência de mercado, não como preço confirmado de cada concorrente.");
}

// 5. Digital acquisition
{
  const slide = p.slides.add();
  bgSlide(slide, 5);
  title(slide, "Benchmarking", "Presença digital e aquisição");
  text(slide, "A intenção local já é disputada no Google. O lançamento da KidLand precisa entrar na busca antes que a marca tenha reviews, fotos reais e histórico de conversão.", 48, 190, 500, 92, { font: F.body, size: 22, color: C.white });
  const panel = rect(slide, 48, 310, 536, 294, "#090909", { fill: C.red, width: 2 }, 14);
  bullet(slide, "GOOGLE ADS", "Star Kids e Pik Total apareceram como patrocinados na busca “buffet infantil Guarulhos”.", 74, 340, 480);
  bullet(slide, "GOOGLE", "Os três aparecem no pacote local com notas entre 4,5 e 4,9 e milhares de avaliações.", 74, 405, 480);
  bullet(slide, "SITE / WHATSAPP", "Todos têm CTA de orçamento; Pik Total e Star Kids tornam o WhatsApp parte explícita da conversão.", 74, 470, 480);
  bullet(slide, "META ADS", "Não confirmado nesta coleta pública. Há presença orgânica e páginas próprias, mas a atividade paga exige validação na Biblioteca de Anúncios.", 74, 535, 480);
  const labels = [
    ["STAR KIDS", "ANÚNCIO VISÍVEL", starKids, 650, 312],
    ["PIK TOTAL", "ANÚNCIO VISÍVEL", pikTotal, 914, 312],
    ["PLANETA KIDS", "PACOTE LOCAL", planetaKids, 650, 486],
  ];
  for (const [name, tag, bytes, x, y] of labels) {
    img(slide, bytes, x, y, 240, 132, String(name), "cover");
    rect(slide, x, y + 104, 240, 28, "#000000/82");
    text(slide, `${name}  |  ${tag}`, x + 10, y + 108, 220, 18, { font: F.body, size: 12, bold: true, color: C.white });
  }
  redLabel(slide, "OPORTUNIDADE", 914, 486, 150);
  text(slide, "Pré-lançamento com Google Business Profile, página de menus e campanha local para “festa infantil Guarulhos” + bairros próximos.", 914, 524, 290, 72, { font: F.body, size: 17, color: C.white });
  notes(slide, "Fonte de pesquisa de mídia: consulta manual do Google em 10/09/2026 para ‘buffet infantil Guarulhos’. A página exibiu anúncios patrocinados de Star Kids e Pik Total; Planeta Kids apareceu no pacote local e nos resultados orgânicos.\nFontes oficiais: https://starkidsbuffetoficial.com.br/; https://buffetpiktotal.com.br/; https://www.planetakids.com.br/buffet-infantil-guarulhos.html\nLimitação: a busca pública não comprova sozinha a atividade em Meta Ads. A validação final deve ocorrer na Biblioteca de Anúncios da Meta com os nomes e páginas corretos.");
}

// 6. Opportunity / TOC
{
  const slide = p.slides.add();
  bgSlide(slide, 6, "INSIGHT");
  title(slide, "Insight", "A restrição dominante é provar o premium antes da inauguração");
  rect(slide, 48, 196, 492, 324, "#0A0A0A", { fill: C.red, width: 2 }, 14);
  text(slide, "“Antes de vender a festa, a KidLand precisa vender confiança.”", 84, 236, 420, 120, { font: F.title, size: 34, color: C.white });
  text(slide, "O mercado já tem casas com milhares de avaliações. A KidLand ainda tem conceito e expectativa, mas não tem histórico de entrega para o público comparar.", 84, 390, 396, 88, { font: F.body, size: 20, color: C.muted });
  redLabel(slide, "META REAL", 84, 486, 128);
  text(slide, "Chegar à inauguração com demanda,\nprova social inicial e uma ancoragem clara de valor.", 226, 487, 278, 48, { font: F.body, size: 15, bold: true, color: C.gold });

  const rows = [
    ["EXPLORAR", "Pré-lançamento como prova: tour do projeto, degustação, bastidores, primeiras famílias e reviews pós-evento."],
    ["SUBORDINAR", "Não entrar numa guerra de contagem de brinquedos. Comunicar floresta encantada, conforto dos pais e gastronomia."],
    ["ELEVAR", "Google Business Profile, landing com Menus Play e Prime, faixa de investimento e resposta rápida no WhatsApp."],
  ];
  let y = 208;
  for (const [lab, body] of rows) {
    redLabel(slide, lab, 620, y, lab === "NOVA RESTRIÇÃO" ? 180 : 150);
    text(slide, body, 790, y + 1, 394, 54, { font: F.body, size: 18, color: C.white });
    y += 108;
  }
  rect(slide, 620, 540, 564, 1, C.red2);
  redLabel(slide, "NOVA RESTRIÇÃO", 620, 561, 162);
  text(slide, "Depois da inauguração, o próximo gargalo tende a ser capacidade de atendimento e velocidade de resposta comercial.", 796, 562, 388, 46, { font: F.body, size: 16, bold: true, color: C.gold });
  notes(slide, "Síntese estratégica baseada nas fontes públicas e na análise de restrição do lançamento.\nFontes de contexto: https://buffetkidland.com.br/; https://starkidsbuffetoficial.com.br/unidade-maia/; https://buffetpiktotal.com.br/; https://www.planetakids.com.br/buffet-infantil-guarulhos.html\nA recomendação de reviews pós-evento é uma hipótese operacional para reduzir a desvantagem de prova social da pré-inauguração.");
}

const stagingDir = path.join(WORKSPACE_DIR, ".codex-finalizer");
await fs.mkdir(stagingDir, { recursive: true });
await fs.mkdir(path.dirname(FINAL_PPTX), { recursive: true });
const candidatePath = path.join(stagingDir, "kidland-benchmark-candidate.pptx");
await (await PresentationFile.exportPptx(p)).save(candidatePath);

const requirements = {
  explicitTotalSlideCount: 6,
  requiredNativeTableOwnerSlides: [3, 4],
  requiredNativeChartOwnerSlides: [],
  fontPolicy: { basis: "design", families: [F.title, F.body, F.narrow] },
};

const result = await finalizePresentation({
  ...requirements,
  workspaceDir: WORKSPACE_DIR,
  candidatePath,
  finalPath: FINAL_PPTX,
  pythonExecutable: process.env.RUNTIME_PYTHON,
  integrityValidatorPath: path.join(SKILL_DIR, "container_tools/inspect_presentation_package_integrity.py"),
  layoutValidatorPath: path.join(SKILL_DIR, "container_tools/inspect_presentation_layout_geometry.py"),
  layoutArgs: ["--expected-slide-size-emu", "12192000,6858000", "--validate-bullet-geometry", "--validate-heading-fit", "--require-native-table-slide", "3", "--require-native-table-slide", "4"],
  requiredNativeTableOwnerSlides: [3, 4],
  fontPolicy: requirements.fontPolicy,
  verifyArtifactToolImport: true,
  receiptPath: path.join(stagingDir, "kidland-benchmark-validation-v2.json"),
});
console.log(JSON.stringify(result, null, 2));
