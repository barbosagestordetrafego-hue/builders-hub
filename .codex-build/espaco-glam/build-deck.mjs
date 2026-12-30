import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { Presentation, PresentationFile } from '@oai/artifact-tool';

const root = '/Users/vitorbarbosa/Documents/builders-hub-main';
const buildDir = path.join(root, '.codex-build/espaco-glam');
const finalPath = path.join(root, 'squads/ROI Wolves/clientes/espaco-glam/campanhas/entrega/plano-de-midia-espaco-glam-final-v4.pptx');
const SKILL_DIR = '/Users/vitorbarbosa/.codex/plugins/cache/openai-primary-runtime/presentations/26.905.11957/skills/presentations';
const { resolvePresentationFont, finalizePresentation } = await import(
  pathToFileURL(path.join(SKILL_DIR, 'container_tools/artifact_tool_utils.mjs')).href
);

const FONT = resolvePresentationFont({ fontFamily: 'Arial' });
const W = 1280;
const H = 720;
const C = {
  bg: '#0B0B0C',
  surface: '#151517',
  surface2: '#1E1E21',
  white: '#F7F7F5',
  muted: '#B4B4B7',
  dim: '#77777D',
  red: '#E02020',
  rose: '#D9A4A8',
  line: '#303035',
  green: '#7CCB8A',
  yellow: '#F3C969',
};

const p = Presentation.create({ slideSize: { width: W, height: H } });

function box(slide, x, y, w, h, fill = 'none', lineFill = 'none', lineWidth = 0) {
  return slide.shapes.add({
    geometry: 'rect',
    position: { left: x, top: y, width: w, height: h },
    fill,
    line: { fill: lineFill, width: lineWidth },
  });
}

function text(slide, value, x, y, w, h, size = 18, color = C.white, bold = false, align = 'left') {
  const shape = slide.shapes.add({
    geometry: 'textbox',
    position: { left: x, top: y, width: w, height: h },
    fill: 'none',
    line: { fill: 'none', width: 0 },
  });
  shape.text = value;
  shape.text.style = {
    typeface: FONT,
    fontSize: size,
    bold,
    color,
    autoFit: 'none',
    align,
  };
  return shape;
}

function line(slide, x, y, w, h = 1, color = C.line) {
  box(slide, x, y, w, h, color);
}

function footer(slide, n, label = 'PLANO DE MÍDIA') {
  line(slide, 72, 664, 1136, 1, C.line);
  text(slide, 'V4 COMPANY  /  ROI WOLVES', 72, 678, 360, 20, 11, C.dim, true);
  text(slide, label, 470, 678, 340, 20, 11, C.dim, false, 'center');
  text(slide, String(n).padStart(2, '0') + '  /  09', 1080, 678, 128, 20, 11, C.dim, true, 'right');
}

function header(slide, n, kicker, title, subtitle = '') {
  box(slide, 0, 76, 4, 570, C.red);
  text(slide, kicker.toUpperCase(), 72, 58, 520, 24, 12, C.red, true);
  text(slide, title, 72, 104, 1040, 68, 40, C.white, true);
  if (subtitle) text(slide, subtitle, 72, 178, 900, 42, 17, C.muted, false);
  footer(slide, n);
}

function note(slide, sourceText) {
  slide.speakerNotes.textFrame.setText(sourceText);
}

function metric(slide, x, y, value, label, width = 220, valueColor = C.white) {
  text(slide, value, x, y, width, 42, 30, valueColor, true);
  text(slide, label.toUpperCase(), x, y + 46, width, 28, 11, C.dim, true);
}

function step(slide, x, y, num, title, body, width = 240) {
  text(slide, num, x, y, 48, 30, 14, C.red, true);
  text(slide, title, x, y + 34, width, 32, 19, C.white, true);
  text(slide, body, x, y + 72, width, 90, 15, C.muted, false);
}

// 1 — Capa
{
  const s = p.slides.add();
  s.background.fill = C.bg;
  text(s, 'V4 COMPANY', 72, 56, 300, 22, 12, C.red, true);
  text(s, '09.09.2026', 1080, 56, 128, 22, 12, C.dim, true, 'right');
  line(s, 72, 144, 1136, 2, C.red);
  text(s, 'PLANO DE MÍDIA', 72, 190, 620, 30, 16, C.red, true);
  text(s, 'Espaço\nGlam', 72, 238, 720, 170, 72, C.white, true);
  text(s, 'Atrair clientes qualificadas\nsem perder o valor do atendimento', 72, 446, 650, 72, 25, C.rose, false);
  text(s, 'Fran Camargo  |  Plano final de aquisição, conversão e recorrência', 72, 612, 700, 26, 14, C.muted, false);
  box(s, 1000, 226, 208, 208, C.surface, C.red, 2);
  text(s, 'GL', 1000, 266, 208, 92, 66, C.rose, true, 'center');
  text(s, 'curadoria\nconsultiva', 1000, 366, 208, 48, 15, C.muted, false, 'center');
  note(s, 'Fontes internas: CLAUDE.md atualizado em 09/09/2026; calls de 15/07, 17/07, 23/07, 13/08 e 31/08/2026.\nNota: metas e verbas apresentadas no deck são declaradas ou planejadas, não resultados garantidos.');
}

// 2 — Restrições e objetivo
{
  const s = p.slides.add();
  s.background.fill = C.bg;
  header(s, 2, '02 — A restrição que define o plano', 'A capacidade da Fran é o limite atual', 'A mídia precisa aumentar o valor por oportunidade antes de aumentar o volume.');
  box(s, 72, 258, 500, 300, C.surface);
  text(s, '“Eu não quero leads,\neu quero qualidade.”', 108, 292, 420, 110, 32, C.rose, true);
  text(s, 'A operação entrega uma experiência longa e consultiva. Cada conversa consome tempo de venda, conteúdo e gestão da loja.', 108, 440, 402, 90, 17, C.muted, false);
  line(s, 612, 258, 1, 300, C.line);
  metric(s, 664, 270, 'R$700–800', 'ticket médio informado', 230, C.white);
  metric(s, 950, 270, 'R$100k', 'faturamento atual informado', 230, C.red);
  line(s, 664, 388, 516, 1, C.line);
  metric(s, 664, 420, 'R$1.000–2.200', 'venda típica por atendimento', 270, C.white);
  metric(s, 1000, 420, '2,0–3,2x', 'markup informado', 180, C.green);
  text(s, 'R$150k é a meta declarada de crescimento. Calls anteriores registram faixas diferentes de faturamento.', 664, 532, 500, 38, 12, C.yellow, false);
  note(s, 'Fontes: Reunião de vendas (15/07/2026), Kick Off 17.07, Kickoff 23.07.\nFatos: faturamento atual de R$100k/mês, ticket médio e markup foram informados por Fran.\nCuidado: R$150k é meta declarada de crescimento, não histórico. Calls anteriores registram faixas diferentes de faturamento.');
}

// 3 — Público e praças
{
  const s = p.slides.add();
  s.background.fill = C.bg;
  header(s, 3, '03 — Público prioritário', 'A cliente compra clareza para escolher', 'O produto entra como consequência de uma curadoria que reduz o risco de errar.');
  box(s, 72, 258, 430, 310, C.surface, C.red, 2);
  text(s, 'MARIANA', 108, 288, 330, 26, 13, C.red, true);
  text(s, '38–55 anos', 108, 330, 330, 36, 28, C.white, true);
  text(s, 'Empresária, executiva ou profissional liberal. Tem dinheiro para comprar, mas pouco tempo e pouca tolerância para escolher errado.', 108, 386, 338, 90, 17, C.muted, false);
  text(s, 'Valoriza exclusividade, praticidade, opinião especializada e atendimento que entende sua rotina.', 108, 502, 338, 54, 15, C.rose, false);
  text(s, 'Contextos de compra', 566, 258, 300, 24, 13, C.red, true);
  step(s, 566, 300, '01', 'Ocasião', 'Evento, viagem ou compromisso em que a imagem importa.', 270);
  step(s, 866, 300, '02', 'Renovação', 'Mudança de fase, corpo, carreira ou guarda-roupa.', 270);
  step(s, 566, 468, '03', 'Curadoria', 'Desejo de comprar um conjunto que já funcione.', 270);
  step(s, 866, 468, '04', 'Praças', 'POA primeiro. SP, SC e PR depois. Curitiba, Goiânia e MT são hipóteses.', 270);
  note(s, 'Fontes: Planejamento Espaço Glam 13.08, Kickoff 23.07 e briefing de pesquisa profunda.\nA persona “Mariana” foi apresentada por Bianca na call de planejamento.\nPraças fora de Porto Alegre foram relatadas como oportunidade percebida, ainda sem validação quantitativa.');
}

// 4 — Jornada
{
  const s = p.slides.add();
  s.background.fill = C.bg;
  header(s, 4, '04 — Jornada de conversão', 'Cada canal prepara o próximo', 'O anúncio cria a primeira faísca. A confiança e o atendimento fazem a venda.');
  const xs = [72, 300, 528, 756, 984];
  const titles = ['DESCOBERTA', 'CONFIANÇA', 'INTENÇÃO', 'ATENDIMENTO', 'RECORRÊNCIA'];
  const bodies = [
    'Meta mostra Fran, curadoria e peças para quem ainda não conhece a marca.',
    'Instagram prova a experiência com bastidores, clientes e linguagem visual.',
    'Google e remarketing capturam quem já demonstrou interesse.',
    'Triagem e agendamento protegem o tempo da Fran e levam à loja.',
    'CRM registra preferências, reativa e abre a próxima compra.'
  ];
  for (let i = 0; i < xs.length; i++) {
    box(s, xs[i], 300, 180, 220, i === 0 ? C.surface2 : C.surface, i === 0 ? C.red : C.line, 1);
    text(s, String(i + 1).padStart(2, '0'), xs[i] + 20, 322, 44, 26, 13, C.red, true);
    text(s, titles[i], xs[i] + 16, 364, 148, 46, 15, C.white, true);
    text(s, bodies[i], xs[i] + 20, 428, 138, 76, 14, C.muted, false);
    if (i < xs.length - 1) line(s, xs[i] + 180, 408, 48, 2, C.red);
  }
  text(s, 'Destino a definir: visita à loja, conversa qualificada no WhatsApp, agendamento ou LP.', 72, 590, 1000, 28, 16, C.yellow, false);
  note(s, 'Fontes: plano tático existente, Planejamento 13.08 e Brainstorming interno 27.07.\nA definição do destino principal ainda é uma pendência da conta.\nA jornada é uma síntese estratégica baseada nas calls, não uma descrição de performance já medida.');
}

// 5 — Mix de mídia
{
  const s = p.slides.add();
  s.background.fill = C.bg;
  header(s, 5, '05 — Mix de mídia inicial', 'R$1.500 para aprender com controle', 'A verba abaixo é uma referência de teste. Escala só entra quando a qualidade aparecer.');
  text(s, 'ALOCAÇÃO DE TESTE', 72, 258, 260, 22, 12, C.red, true);
  line(s, 72, 300, 1050, 2, C.line);
  box(s, 72, 300, 700, 74, C.red);
  text(s, 'META ADS', 96, 318, 200, 26, 18, C.white, true);
  text(s, 'R$1.000/mês', 572, 318, 160, 26, 18, C.white, true, 'right');
  text(s, 'Desejo, descoberta, prova social e remarketing no ecossistema Instagram/Facebook.', 72, 394, 700, 28, 15, C.muted, false);
  box(s, 72, 454, 350, 74, C.surface2, C.line, 1);
  text(s, 'GOOGLE ADS', 96, 472, 180, 26, 18, C.white, true);
  text(s, 'R$500/mês', 262, 472, 128, 26, 15, C.rose, true, 'right');
  text(s, 'Busca local e intenção de compra.', 72, 548, 350, 26, 15, C.muted, false);
  box(s, 460, 454, 312, 74, C.surface2, C.line, 1);
  text(s, 'ORGÂNICO + CRM', 484, 472, 190, 26, 18, C.white, true);
  text(s, 'sem verba de mídia', 484, 548, 230, 26, 15, C.muted, false);
  text(s, 'Instagram continua a prova de valor. CRM e Garotas GL ativam a base sem depender de mais investimento em aquisição.', 812, 300, 320, 142, 20, C.rose, true);
  line(s, 812, 484, 320, 1, C.line);
  text(s, 'SEGUNDA CAMADA', 812, 510, 240, 22, 12, C.red, true);
  text(s, 'Remarketing em vídeo/YouTube entra depois que houver audiência e sinal de qualidade suficientes.', 812, 544, 320, 62, 15, C.muted, false);
  note(s, 'Fonte: docs/plano-tatico-design-spec.md e calls de kickoff.\nA especificação anterior divide o teste em Meta R$1.000 e Google R$500, dentro da faixa planejada de R$1.500–2.000/mês.\nNão há histórico de mídia paga para estimar CPL, CAC ou ROAS.');
}

// 6 — Criativos
{
  const s = p.slides.add();
  s.background.fill = C.bg;
  header(s, 6, '06 — Criativos e mensagens', 'O anúncio vende o olhar da Fran', 'Três testes para descobrir qual promessa abre a conversa certa.');
  const cols = [
    ['01', 'CURADORIA', '“Eu separo a peça que conversa com o teu corpo, tua rotina e tua ocasião.”', 'CTA: conhecer a curadoria', 'Sinal: conversa qualificada'],
    ['02', 'PROVA SOCIAL', 'Clientes reais, bastidores e a experiência que existe depois que a peça chega.', 'CTA: ver como funciona', 'Sinal: visitas ao perfil'],
    ['03', 'VISITA CONSULTIVA', '“Uma peça pode mudar quando alguém olha o conjunto inteiro com você.”', 'CTA: agendar atendimento', 'Sinal: agendamento e comparecimento']
  ];
  for (let i = 0; i < cols.length; i++) {
    const x = 72 + i * 368;
    box(s, x, 270, 336, 288, i === 2 ? C.surface2 : C.surface, i === 2 ? C.red : C.line, 1);
    text(s, cols[i][0], x + 24, 294, 50, 24, 13, C.red, true);
    text(s, cols[i][1], x + 24, 340, 260, 28, 19, C.white, true);
    text(s, cols[i][2], x + 24, 390, 286, 82, 17, C.muted, false);
    line(s, x + 24, 490, 286, 1, C.line);
    text(s, cols[i][3], x + 24, 510, 286, 22, 13, C.rose, true);
    text(s, cols[i][4], x + 24, 540, 286, 22, 12, C.dim, false);
  }
  text(s, 'Regra criativa: preço pode aparecer quando ajuda a qualificar, mas desconto agressivo não é a promessa da marca.', 72, 604, 1000, 26, 15, C.yellow, false);
  note(s, 'Fontes: Reunião de vendas, Kick Off 17.07, Planejamento 13.08 e plano tático.\nAs mensagens são propostas de teste baseadas nas dores e diferenciais relatados por Fran.\nA PUV final ainda precisa de aprovação da cliente.');
}

// 7 — 90 dias
{
  const s = p.slides.add();
  s.background.fill = C.bg;
  header(s, 7, '07 — Plano de 90 dias', 'Estruturar, aprender, escalar', 'A conta ganha ritmo em três fases, com critérios claros antes de aumentar investimento.');
  line(s, 144, 352, 980, 3, C.red);
  const phases = [
    ['01', 'BASE', 'Semanas 1–4', 'Acessos, tracking, PUV, criativos, LP, Google Meu Negócio e playbook.', C.red],
    ['02', 'APRENDIZADO', 'Dias 31–60', 'Meta + Google em teste. Medir qualidade das conversas, visitas, comparecimento e venda.', C.rose],
    ['03', 'ESCALA', 'Dias 61–90', 'Reforçar praça, criativo e audiência que produziram sinais de qualidade.', C.green]
  ];
  for (let i = 0; i < phases.length; i++) {
    const x = 144 + i * 386;
    box(s, x - 18, 326, 40, 40, phases[i][5]);
    text(s, phases[i][0], x - 18, 337, 40, 18, 12, C.bg, true, 'center');
    text(s, phases[i][1], x - 18, 404, 300, 28, 20, phases[i][5], true);
    text(s, phases[i][2], x - 18, 440, 300, 24, 13, C.dim, true);
    text(s, phases[i][3], x - 18, 482, 300, 70, 16, C.muted, false);
  }
  box(s, 72, 594, 1136, 32, C.surface2);
  text(s, 'Bloqueio atual: acesso à conta principal do Facebook/Meta não concluído na call de 31/08. Resolver antes do go-live.', 92, 601, 1090, 18, 13, C.yellow, true);
  note(s, 'Fontes: plano tático, combinados do Mission Control e call de 31/08/2026.\nA duração das fases é um plano operacional proposto. A data de go-live ainda está pendente.');
}

// 8 — Métricas
{
  const s = p.slides.add();
  s.background.fill = C.bg;
  header(s, 8, '08 — Métricas de decisão', 'Resultado aparece no comportamento da conta', 'Seguidores são contexto. A decisão de mídia vem da qualidade e da receita incremental.');
  const rows = [
    ['Entrada', 'Conversas qualificadas', 'Quem tem perfil e ocasião de compra?'],
    ['Meio', 'Agendamentos e comparecimento', 'A mídia está levando pessoas certas à loja?'],
    ['Venda', 'Ticket e peças por atendimento', 'A consultoria está elevando valor por oportunidade?'],
    ['Base', 'Recompra, reativação e LTV', 'A cliente volta e compra mais vezes?'],
    ['Caixa', 'Receita incremental e margem', 'O investimento cabe no modelo econômico?']
  ];
  text(s, 'CAMADA', 72, 260, 150, 22, 12, C.red, true);
  text(s, 'INDICADOR', 280, 260, 280, 22, 12, C.red, true);
  text(s, 'PERGUNTA DE GESTÃO', 650, 260, 420, 22, 12, C.red, true);
  line(s, 72, 294, 1050, 1, C.line);
  for (let i = 0; i < rows.length; i++) {
    const y = 316 + i * 60;
    text(s, rows[i][0], 72, y, 150, 26, 14, i === 4 ? C.green : C.dim, true);
    text(s, rows[i][1], 280, y, 300, 26, 17, C.white, true);
    text(s, rows[i][2], 650, y, 500, 26, 15, C.muted, false);
    line(s, 72, y + 42, 1050, 1, C.line);
  }
  box(s, 72, 632, 1136, 24, C.surface2);
  text(s, 'Thresholds de corte e escala: [A VALIDAR] após baseline, tracking e primeiros testes.', 92, 635, 1000, 18, 13, C.yellow, true);
  note(s, 'Fontes: Reunião de vendas, plano tático e Mission Control.\nNão há baseline confiável de CPL, CAC, ROAS, comparecimento ou LTV nos documentos disponíveis.\nPor isso o deck apresenta indicadores e perguntas de gestão, não metas inventadas.');
}

// 9 — Decisões
{
  const s = p.slides.add();
  s.background.fill = C.bg;
  header(s, 9, '09 — Próximas decisões', 'O plano começa quando a base estiver pronta', 'Cinco definições destravam a execução com segurança para a Fran.');
  const decisions = [
    ['01', 'ACESSO', 'Meta/Facebook ou ativo alternativo aquecido'],
    ['02', 'DESTINO', 'Loja, WhatsApp com triagem, agendamento ou LP'],
    ['03', 'MENSAGEM', 'PUV final e promessa de cada criativo'],
    ['04', 'CAPACIDADE', 'Quantas conversas e atendimentos cabem por semana'],
    ['05', 'BASE', 'CRM, dados mínimos e rotina de reativação']
  ];
  for (let i = 0; i < decisions.length; i++) {
    const y = 254 + i * 62;
    text(s, decisions[i][0], 88, y, 50, 28, 14, C.red, true);
    text(s, decisions[i][1], 170, y, 170, 28, 17, C.white, true);
    text(s, decisions[i][2], 390, y, 600, 28, 17, C.muted, false);
    line(s, 170, y + 42, 900, 1, C.line);
  }
  box(s, 72, 584, 1136, 54, C.red);
  text(s, 'PRÓXIMO PASSO  |  Validar essas cinco decisões e marcar o go-live', 100, 599, 1080, 24, 18, C.white, true, 'center');
  note(s, 'Fontes: combinados do Mission Control, calls de 13/08 e 31/08 e plano tático.\nPendências estão marcadas como [A CONFIRMAR] na memória da conta.\nO deck não presume que acessos, CRM ou data de go-live já estejam resolvidos.');
}

await fs.mkdir(buildDir, { recursive: true });
await fs.mkdir(path.dirname(finalPath), { recursive: true });
const candidatePath = path.join(buildDir, 'candidate.pptx');
await (await PresentationFile.exportPptx(p)).save(candidatePath);

const requirements = {
  explicitTotalSlideCount: 9,
  requiredNativeTableOwnerSlides: [],
  requiredNativeChartOwnerSlides: [],
  fontPolicy: { basis: 'design', families: [FONT] },
};
const stagingDir = path.join(buildDir, 'finalizer');
await fs.mkdir(stagingDir, { recursive: true });
const result = await finalizePresentation({
  ...requirements,
  workspaceDir: root,
  candidatePath,
  finalPath,
  pythonExecutable: '/Users/vitorbarbosa/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin/python3',
  integrityValidatorPath: path.join(SKILL_DIR, 'container_tools/inspect_presentation_package_integrity.py'),
  layoutValidatorPath: path.join(SKILL_DIR, 'container_tools/inspect_presentation_layout_geometry.py'),
  expectedSlideSizeEmu: '12192000,6858000',
  layoutArgs: [
    '--expected-slide-size-emu', '12192000,6858000',
    '--validate-bullet-geometry',
    '--validate-heading-fit',
  ],
  requiredNativeTableOwnerSlides: [],
  fontPolicy: { basis: 'design', families: [FONT] },
  verifyArtifactToolImport: true,
  receiptPath: path.join(stagingDir, 'validation-v4.json'),
});
console.log(JSON.stringify({ finalPath, candidatePath, result }, null, 2));
