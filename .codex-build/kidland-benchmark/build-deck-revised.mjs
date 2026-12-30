import fs from "node:fs/promises";
import path from "node:path";
import { Presentation, PresentationFile } from "@oai/artifact-tool";

const { RUNTIME_NODE_MODULES, SKILL_DIR, TMP_DIR, WORKSPACE_DIR, FINAL_PPTX } = process.env;
if (!RUNTIME_NODE_MODULES || !SKILL_DIR || !TMP_DIR || !WORKSPACE_DIR || !FINAL_PPTX) throw new Error("Missing runtime paths");

const { pathToFileURL } = await import("node:url");
const { finalizePresentation } = await import(pathToFileURL(path.join(SKILL_DIR, "container_tools/artifact_tool_utils.mjs")).href);

const W = 1280;
const H = 720;
const C = { white: "#F7F7F5", muted: "#B7B7B7", red: "#E51B23", red2: "#A70F14", gold: "#FFB51B", green: "#24D66B", black: "#060606" };
const F = { title: "Impact", body: "Arial", narrow: "Arial Narrow" };
const assetsDir = path.join(WORKSPACE_DIR, ".codex-build/kidland-benchmark/assets");
const bg = new Uint8Array(await fs.readFile(path.join(assetsDir, "background.png")));
const kidlandConcept = new Uint8Array(await fs.readFile(path.join(assetsDir, "kidland-concept.jpg")));
const starKids = new Uint8Array(await fs.readFile(path.join(assetsDir, "star-kids.jpg")));
const pikTotal = new Uint8Array(await fs.readFile(path.join(assetsDir, "pik-total.jpg")));
const planetaKids = new Uint8Array(await fs.readFile(path.join(assetsDir, "planeta-kids.jpg")));
const casaJabuti = new Uint8Array(await fs.readFile(path.join(assetsDir, "casa-jabuti.jpg")));
const p = Presentation.create({ slideSize: { width: W, height: H } });

function text(slide, value, left, top, width, height, opts = {}) {
  const s = slide.shapes.add({ geometry: "textbox", position: { left, top, width, height }, fill: opts.fill ?? "none", line: opts.line ?? { fill: "none", width: 0 }, borderRadius: opts.borderRadius });
  s.text = value;
  s.text.style = { typeface: opts.font ?? F.body, fontSize: opts.size ?? 20, bold: opts.bold ?? false, color: opts.color ?? C.white, align: opts.align ?? "left", autoFit: opts.autoFit ?? "shrink" };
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
  text(slide, section, 48, 28, 340, 32, { size: 19, bold: true });
  text(slide, `${String(page).padStart(2, "0")}  /  06`, 1080, 31, 140, 24, { size: 15, color: C.muted, align: "right" });
  rect(slide, 48, 676, 1184, 1, C.red2);
  text(slide, "V4 COMPANY  /  BENCHMARKING", 48, 687, 420, 18, { size: 12, bold: true, color: C.muted });
  text(slide, "KIDLAND GUARULHOS", 1030, 687, 202, 18, { size: 12, bold: true, align: "right" });
}
function title(slide, main, sub = "") {
  text(slide, main, 48, 70, 1000, 72, { font: F.title, size: 51 });
  if (sub) text(slide, sub, 48, 137, 1120, 34, { size: 22, bold: true, color: C.red });
}
function redLabel(slide, label, left, top, width, opts = {}) {
  rect(slide, left, top, width, opts.height ?? 28, C.red);
  text(slide, label, left + 8, top + 3, width - 16, (opts.height ?? 28) - 6, { size: opts.size ?? 16, bold: true, color: C.white, align: opts.align ?? "left" });
}
function notes(slide, content) { slide.speakerNotes.textFrame.setText(content); }

// 1. Cover
{
  const slide = p.slides.add();
  slide.background.fill = C.black;
  slide.images.add({ blob: bg, contentType: "image/png", alt: "Textura escura em preto e vermelho", fit: "cover", position: { left: 0, top: 0, width: W, height: H } });
  img(slide, kidlandConcept, 790, 92, 398, 500, "Representação visual do projeto KidLand", "cover", { left: 0.06, top: 0, right: 0.02, bottom: 0 });
  rect(slide, 786, 90, 406, 504, "none", { fill: C.red, width: 2 }, 14);
  text(slide, "BENCHMARKING", 48, 84, 690, 80, { font: F.title, size: 64 });
  text(slide, "KidLand Guarulhos", 48, 170, 650, 54, { size: 34, bold: true, color: C.red });
  text(slide, "Onde os concorrentes ganham, onde a KidLand pode ganhar.", 48, 246, 610, 72, { size: 25 });
  rect(slide, 48, 380, 610, 1, C.red2);
  text(slide, "PRAÇA", 48, 408, 90, 20, { size: 14, bold: true, color: C.red });
  text(slide, "Guarulhos, SP", 48, 435, 240, 34, { size: 24, bold: true });
  text(slide, "MOMENTO", 330, 408, 100, 20, { size: 14, bold: true, color: C.red });
  text(slide, "Operação atual", 330, 435, 250, 34, { size: 24, bold: true });
  text(slide, "Imagem conceitual publicada no site da KidLand.", 790, 604, 398, 24, { size: 12, color: C.muted });
  text(slide, "10.09.2026", 48, 653, 180, 20, { size: 14, bold: true, color: C.muted });
  text(slide, "V4 COMPANY", 1042, 653, 190, 20, { size: 14, bold: true, align: "right" });
  notes(slide, "Fontes: https://buffetkidland.com.br/ e https://buffetkidland.com.br/sobre/\nImagem: página oficial da KidLand.\nNota de contexto: o site público ainda contém trechos antigos sobre pré-inauguração. Para este material, foi considerado o status informado pelo cliente: a KidLand já inaugurou e está em operação.");
}

// 2. What competitors attack
{
  const slide = p.slides.add();
  bgSlide(slide, 2);
  title(slide, "O ataque de cada concorrente", "Eles vendem mais do que espaço: vendem uma razão para escolher");
  redLabel(slide, "KIDLAND", 48, 206, 130);
  text(slide, "Experiência autoral: floresta encantada, conforto dos adultos e gastronomia.", 48, 246, 470, 58, { size: 23, bold: true });
  text(slide, "A vantagem está no conceito. A desvantagem está na prova pública da entrega.", 48, 330, 450, 48, { size: 17, color: C.muted });
  rect(slide, 48, 420, 470, 1, C.red2);
  text(slide, "LEITURA EXECUTIVA", 48, 442, 220, 22, { size: 14, bold: true, color: C.gold });
  text(slide, "KidLand ganha quando a família compara experiência. Perde quando compara apenas reviews, tempo de mercado e quantidade de atrações.", 48, 470, 450, 76, { size: 18, bold: true });
  const cards = [
    { name: "STAR KIDS MAIA", bytes: starKids, x: 590, tag: "PROVA SOCIAL", body: "4,9★, milhares de avaliações, +30 atrações e WhatsApp direto." },
    { name: "PIK TOTAL", bytes: pikTotal, x: 750, tag: "ESCADA DE OFERTA", body: "3 pacotes, cardápio por perfil e operação desde 2011." },
    { name: "PLANETA KIDS", bytes: planetaKids, x: 910, tag: "ESCALA", body: "Rede, segurança, equipe, degustação e estrutura de 900 m²." },
    { name: "CASA JABUTI", bytes: casaJabuti, x: 1070, tag: "PROVA + AMBIENTE", body: "4,9★ e 341 avaliações; ambiente acolhedor e brinquedos para várias idades." },
  ];
  for (const c of cards) {
    img(slide, c.bytes, c.x, 210, 145, 128, c.name, "cover");
    redLabel(slide, c.tag, c.x, 350, 145, { size: 10 });
    text(slide, c.name, c.x, 386, 145, 24, { size: 12, bold: true });
    text(slide, c.body, c.x, 420, 145, 112, { size: 13 });
  }
  notes(slide, "Fontes: https://buffetkidland.com.br/; https://starkidsbuffetoficial.com.br/unidade-maia/; https://buffetpiktotal.com.br/; https://buffetpiktotal.com.br/atracoes/; https://planetakids.com.br/buffet-infantil-guarulhos/; https://casajabuti.com.br/; https://tudoaquiguarulhos.com.br/centro/casa-jabuti-buffet-guarulhos\nStar Kids comunica prova social, mais de 30 atrações, salão amplo, mezanino, ar-condicionado, DJ e WhatsApp. Pik Total comunica operação desde 2011, três pacotes, cardápio por perfil e atrações exclusivas. Planeta Kids comunica rede, segurança, equipe, degustação, 900 m² e atrações modernas. Casa Jabuti comunica experiência acolhedora, equipe especializada, menus infantil/escolar/personalizado, tour 360 e, no diretório local consultado, 4,9★ em 341 avaliações.");
}

// 3. Win / lose matrix
{
  const slide = p.slides.add();
  bgSlide(slide, 3);
  title(slide, "Onde a KidLand perde e ganha", "Leitura relativa à comunicação pública atual");
  text(slide, "A comparação mostra a arena em que cada marca tenta vencer a decisão da família.", 48, 190, 720, 36, { size: 21 });
  const table = slide.tables.add({
    rows: 6,
    columns: 6,
    left: 48,
    top: 260,
    width: 1148,
    height: 310,
    columnWidths: [155, 199, 199, 199, 199, 197],
    values: [
      ["Arena", "KidLand", "Star Kids", "Pik Total", "Planeta Kids", "Casa Jabuti"],
      ["Prova social", "GAP", "FORTE", "FORTE", "FORTE", "FORTE"],
      ["Oferta", "Play + Prime", "Condições especiais", "3 pacotes", "Degustação + orçamento", "Infantil + escolar + personalizada"],
      ["Experiência dos pais", "Lounge + visibilidade", "Mezanino + ar", "Conforto + equipe", "Segurança + equipe", "Ambiente acolhedor + equipe"],
      ["Atrações", "15+ / autorais", "+30", "Muitas / exclusivas", "Modernas / simuladores", "Brinquedos para várias idades"],
      ["Conversão", "WhatsApp + proposta", "WhatsApp", "WhatsApp + tour", "Degustação + orçamento", "WhatsApp + tour 360"],
    ],
  });
  table.borders.assign({ style: "solid", fill: C.red2, width: 1 });
  for (let c = 0; c < 6; c++) { table.getCell(0, c).fill = C.red; table.getCell(0, c).text.style = { typeface: F.body, fontSize: 14, bold: true, color: C.white }; }
  for (let r = 1; r < 6; r++) for (let c = 0; c < 6; c++) {
    const cell = table.getCell(r, c);
    cell.fill = r % 2 === 1 ? "#120808" : "#080808";
    const isGap = r === 1 && c === 1;
    const isStrong = r === 1 && c > 1;
    cell.text.style = { typeface: F.body, fontSize: 15, color: isGap ? C.red : isStrong ? C.green : c === 0 ? C.gold : C.white, bold: c === 0 || isGap || isStrong };
  }
  redLabel(slide, "GANHA", 48, 602, 92, { size: 14 });
  text(slide, "conceito autoral, conforto dos adultos e espaço para uma experiência premium", 152, 604, 420, 24, { size: 17, bold: true });
  redLabel(slide, "PERDE", 650, 602, 92, { size: 14 });
  text(slide, "histórico de avaliações, clareza de oferta e repertório público de festas realizadas", 754, 604, 442, 36, { size: 17, bold: true, color: C.gold });
  notes(slide, "Fontes: https://buffetkidland.com.br/; https://starkidsbuffetoficial.com.br/unidade-maia/; https://buffetpiktotal.com.br/; https://buffetpiktotal.com.br/atracoes/; https://planetakids.com.br/buffet-infantil-guarulhos/; https://casajabuti.com.br/; https://tudoaquiguarulhos.com.br/centro/casa-jabuti-buffet-guarulhos\nA matriz é uma leitura estratégica da comunicação pública. ‘GAP’ significa desvantagem de prova social visível no recorte pesquisado, não avaliação da qualidade real da operação. Na Casa Jabuti, o diretório consultado registrava 4,9★ e 341 avaliações na data da coleta.");
}

// 4. Offer and price architecture
{
  const slide = p.slides.add();
  bgSlide(slide, 4);
  title(slide, "Como o mercado apresenta preço e valor", "Não encontramos preço público por convidado. Encontramos modelos de oferta");
  text(slide, "Preço não é a tabela. É a forma como cada buffet estrutura valor.", 48, 190, 730, 40, { size: 21 });
  const table = slide.tables.add({
    rows: 6,
    columns: 4,
    left: 48,
    top: 276,
    width: 760,
    height: 286,
    columnWidths: [150, 130, 285, 195],
    values: [
      ["Marca", "Preço público", "Como estrutura a oferta", "O que comunica"],
      ["KidLand", "Sob consulta", "Menu Play + Menu Prime", "Experiência premium"],
      ["Star Kids", "Sob consulta", "Condições especiais + orçamento", "Atrações + segurança"],
      ["Pik Total", "Sob consulta", "Hora da Galera / Pik Pik / Pik Gold", "Entrada ao premium"],
      ["Planeta Kids", "Sob consulta", "Degustação + orçamento", "Rede + estrutura + equipe"],
      ["Casa Jabuti", "Sob consulta", "Festa infantil / escolar / personalizada", "Experiência acolhedora"],
    ],
  });
  table.borders.assign({ style: "solid", fill: C.red2, width: 1 });
  for (let c = 0; c < 4; c++) { table.getCell(0, c).fill = C.red; table.getCell(0, c).text.style = { typeface: F.body, fontSize: 14, bold: true, color: C.white }; }
  for (let r = 1; r < 6; r++) for (let c = 0; c < 4; c++) {
    const cell = table.getCell(r, c); cell.fill = r === 1 ? "#150A0A" : "#080808";
    cell.text.style = { typeface: F.body, fontSize: 14, color: c === 1 ? C.gold : C.white, bold: c === 0 };
  }
  img(slide, kidlandConcept, 858, 206, 338, 164, "Representação conceitual da KidLand", "cover", { left: 0, top: 0.08, right: 0, bottom: 0.08 });
  redLabel(slide, "OPORTUNIDADE", 858, 400, 150, { size: 14 });
  text(slide, "A KidLand pode ganhar clareza com três respostas visíveis:", 858, 442, 338, 32, { size: 18, bold: true });
  text(slide, "1. O que entra no Play\n2. O que muda no Prime\n3. Qual é a faixa de investimento", 858, 484, 338, 90, { size: 17, color: C.white });
  text(slide, "O preço de cada concorrente não foi publicado nas páginas consultadas. A faixa genérica de mercado foi retirada para não sugerir que aqueles valores pertencem a uma marca específica.", 48, 590, 1148, 42, { size: 13, color: C.muted });
  notes(slide, "Fontes: https://buffetkidland.com.br/; https://starkidsbuffetoficial.com.br/unidade-maia/; https://buffetpiktotal.com.br/; https://planetakids.com.br/buffet-infantil-guarulhos/; https://casajabuti.com.br/festas/festa-infantil/; https://casajabuti.com.br/festas/festa-escolar/; https://casajabuti.com.br/festas/festa-personalizada/\nNas páginas consultadas, os cinco negócios direcionam para orçamento, contato, condições ou degustação, sem exibir uma tabela comparável de preço por convidado. Por isso, o slide compara arquitetura da oferta, não preços individuais. A Casa Jabuti apresenta três modalidades de festa e horários personalizados.");
}

// 5. Demand capture
{
  const slide = p.slides.add();
  bgSlide(slide, 5);
  title(slide, "Como os concorrentes capturam demanda", "A disputa acontece antes do WhatsApp");
  const rows = [
    ["BUSCA", "Star Kids e Pik Total apareceram como patrocinados na busca consultada por buffet infantil em Guarulhos.", C.white],
    ["PROVA", "Star Kids, Pik Total, Planeta e Casa Jabuti combinam avaliações, fotos do espaço e volume de festas para reduzir o risco percebido.", C.white],
    ["OFERTA", "Pik Total usa três pacotes. Planeta usa degustação. Star usa condições especiais. Casa Jabuti separa infantil, escolar e personalizada.", C.white],
    ["CONVERSÃO", "WhatsApp, tour 360, visita e pedido de orçamento aparecem como próximos passos claros.", C.white],
  ];
  let y = 220;
  for (const [label, body, color] of rows) {
    const labelWidth = label === "CONVERSÃO" ? 138 : 122;
    redLabel(slide, label, 48, y, labelWidth, { size: 15 });
    text(slide, body, label === "CONVERSÃO" ? 210 : 194, y + 1, label === "CONVERSÃO" ? 514 : 530, 40, { size: 18, color });
    rect(slide, 48, y + 57, 676, 1, C.red2);
    y += 82;
  }
  img(slide, starKids, 790, 218, 190, 128, "Star Kids", "cover");
  img(slide, pikTotal, 1000, 218, 190, 128, "Pik Total", "cover");
  img(slide, planetaKids, 790, 370, 190, 128, "Planeta Kids", "cover");
  img(slide, casaJabuti, 1000, 370, 190, 128, "Casa Jabuti", "cover");
  redLabel(slide, "KIDLAND", 790, 552, 122, { size: 15 });
  text(slide, "A oportunidade é transformar a operação atual em conteúdo recorrente: tour real, festas realizadas, depoimentos e cardápios.", 930, 551, 260, 64, { size: 16, bold: true, color: C.gold });
  notes(slide, "Fonte de mídia: consulta manual do Google em 10/09/2026 para ‘buffet infantil Guarulhos’. A busca exibiu anúncios patrocinados de Star Kids e Pik Total; Planeta Kids apareceu no pacote local e em resultados orgânicos.\nFontes oficiais: https://starkidsbuffetoficial.com.br/; https://buffetpiktotal.com.br/; https://planetakids.com.br/buffet-infantil-guarulhos/; https://casajabuti.com.br/\nLimitação: a busca pública não comprova sozinha atividade em Meta Ads. A validação final deve ocorrer na Biblioteca de Anúncios da Meta. A Casa Jabuti entrou no benchmark por presença local, estrutura pública, tour 360, menus e prova social consultada.");
}

// 6. Strategic conclusion
{
  const slide = p.slides.add();
  bgSlide(slide, 6, "INSIGHT");
  title(slide, "Prioridade competitiva", "A maior desvantagem hoje é a prova, não o produto");
  rect(slide, 48, 200, 520, 328, "#0A0A0A", { fill: C.red, width: 2 }, 14);
  redLabel(slide, "KIDLAND JÁ TEM", 84, 234, 172, { size: 14 });
  text(slide, "Conceito autoral\nExperiência para adultos\nMenus Play e Prime\nAtrações + gastronomia", 84, 282, 410, 136, { size: 21, bold: true });
  rect(slide, 84, 440, 410, 1, C.red2);
  text(slide, "A base do produto permite disputar valor, não apenas desconto.", 84, 458, 410, 48, { size: 17, color: C.muted });
  redLabel(slide, "PRECISA PROVAR", 650, 234, 178, { size: 14 });
  text(slide, "Experiência real em fotos\nReviews e depoimentos\nDiferença entre Play e Prime\nVelocidade de resposta comercial", 650, 282, 500, 136, { size: 21, bold: true });
  rect(slide, 650, 440, 500, 1, C.red2);
  text(slide, "Sem essa prova, a comparação volta para o terreno em que os concorrentes já têm vantagem.", 650, 458, 500, 48, { size: 17, color: C.gold });
  redLabel(slide, "ONDE GANHAR", 48, 594, 142, { size: 14 });
  text(slide, "Experiência premium percebida", 206, 596, 300, 24, { size: 18, bold: true });
  redLabel(slide, "ONDE PERDER", 650, 594, 142, { size: 14 });
  text(slide, "Reviews, escala e clareza de oferta", 808, 596, 360, 24, { size: 18, bold: true, color: C.gold });
  notes(slide, "Síntese estratégica baseada nas fontes públicas e no contexto informado pelo cliente de que a KidLand já inaugurou.\nA recomendação central é transformar a operação em prova pública de valor: conteúdo real, reviews, depoimentos, cardápios claros e velocidade de resposta. A próxima restrição provável, conforme a demanda crescer, será a consistência do atendimento comercial e da experiência entregue.");
}

const stagingDir = path.join(WORKSPACE_DIR, ".codex-finalizer");
await fs.mkdir(stagingDir, { recursive: true });
await fs.mkdir(path.dirname(FINAL_PPTX), { recursive: true });
const candidatePath = path.join(stagingDir, "kidland-benchmark-revised-candidate.pptx");
await (await PresentationFile.exportPptx(p)).save(candidatePath);
const requirements = { explicitTotalSlideCount: 6, requiredNativeTableOwnerSlides: [3, 4], requiredNativeChartOwnerSlides: [], fontPolicy: { basis: "design", families: [F.title, F.body, F.narrow] } };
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
  receiptPath: path.join(stagingDir, "kidland-benchmark-validation-jabuti.json"),
});
console.log(JSON.stringify(result, null, 2));
