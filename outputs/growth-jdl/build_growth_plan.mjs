import fs from "node:fs/promises";
import { SpreadsheetFile, Workbook } from "@oai/artifact-tool";

const outputDir = "/Users/vitorbarbosa/Documents/builders-hub-main/outputs/growth-jdl";
const workbook = Workbook.create();

const colors = {
  header: "#C17A9D",
  body: "#EAD2DF",
  bodyAlt: "#F4E4EC",
  border: "#8E5874",
  dark: "#000000",
  yellow: "#FFF2CC",
  blue: "#D9EAF7",
  priority: "#FCE4D6",
};

const headers = [[
  "Projeto",
  "Prioridade",
  "Fase",
  "Pilar",
  "Growth",
  "Problema",
  "Metrica atual",
  "Meta",
  "Data inicial",
  "Resultado esperado",
  "Data final",
  "Resultado obtido",
  "Metricas analisadas",
  "Satisfatorio",
  "O que replicavel?",
  "Aprendizado / proximo passo",
]];

function styleGrowthSheet(sheet) {
  sheet.showGridLines = false;
  sheet.freezePanes.freezeRows(1);
  sheet.getRange("A1:P1").format.fill.color = colors.header;
  sheet.getRange("A1:P1").format.font.bold = true;
  sheet.getRange("A1:P1").format.font.name = "Arial";
  sheet.getRange("A1:P1").format.font.size = 12;
  sheet.getRange("A1:P1").format.horizontalAlignment = "center";
  sheet.getRange("A1:P1").format.verticalAlignment = "center";
  sheet.getRange("A2:P50").format.fill.color = colors.body;
  sheet.getRange("A2:P50").format.font.name = "Arial";
  sheet.getRange("A2:P50").format.font.size = 10;
  sheet.getRange("A2:P50").format.wrapText = true;
  sheet.getRange("A2:P50").format.verticalAlignment = "top";
  sheet.getRange("I2:I50").setNumberFormat("yyyy-mm-dd");
  sheet.getRange("K2:K50").setNumberFormat("yyyy-mm-dd");
  sheet.getRange("N2:N50").dataValidation = { rule: { type: "list", values: ["A preencher", "Sim", "Nao", "Parcial"] } };
  sheet.getRange("O2:O50").dataValidation = { rule: { type: "list", values: ["A preencher apos replicar", "Sim", "Nao", "Ajustar antes"] } };
  [20, 14, 16, 16, 44, 34, 22, 22, 15, 48, 15, 28, 38, 16, 28, 38].forEach((width, idx) => {
    sheet.getRangeByIndexes(0, idx, 50, 1).format.columnWidth = width;
  });
  sheet.getRange("A1:P1").format.rowHeight = 28;
  sheet.getRange("A2:P20").format.rowHeight = 112;
  sheet.getRange("E2:F50").format.font.italic = true;
  sheet.getRange("J2:J50").format.font.italic = true;
  sheet.getRange("M2:M50").format.font.italic = true;
  sheet.getRange("N2:O50").format.fill.color = colors.bodyAlt;
  sheet.getRange("B2:B50").format.fill.color = colors.priority;
  sheet.getRange("A3:P3").format.fill.color = colors.yellow;
  sheet.getRange("B3").format.fill.color = colors.priority;
  sheet.getRange("A4:P4").format.fill.color = colors.blue;
  sheet.getRange("B4").format.fill.color = colors.priority;
  sheet.getRange("A1:P50").format.borders = {
    insideHorizontal: { style: "thin", color: "#CDB0BF" },
    insideVertical: { style: "thin", color: "#B78CA4" },
    top: { style: "medium", color: colors.dark },
    bottom: { style: "medium", color: colors.dark },
    left: { style: "medium", color: colors.dark },
    right: { style: "medium", color: colors.dark },
  };
}

function addGrowthSheet(name, rows) {
  const sheet = workbook.worksheets.add(name);
  sheet.getRange("A1:P1").values = headers;
  sheet.getRange(`A2:P${rows.length + 1}`).values = rows;
  styleGrowthSheet(sheet);
  return sheet;
}

const multidadosRows = [
  ["Multidados", "Critica", "2.0 - Aquisicao", "Aquisicao", "Testar LinkedIn ABM com lista de contas-alvo de incorporadoras/construtoras e decisores comerciais/relacionamento/financeiro para gerar reunioes qualificadas, nao leads baratos.", "Lead -> MQL real esta em 0% no checkpoint de agosto. Search de ICP tem pouco volume e parte do gasto foi para intencao errada; LinkedIn entra como canal de precisao para criar demanda em contas certas.", "Lead -> MQL: 0% (20 leads, 0 agendamentos). Reunioes via LinkedIn: SEM DADO.", "Sair de 0 para pelo menos 3 reunioes qualificadas originadas/assistidas por LinkedIn em 14 dias, medindo custo por reuniao e fit da conta.", new Date("2026-08-24"), "Subir teste pequeno com Company/Contact Targeting ou outreach assistido, usando lista de contas-alvo e mensagem por dor: pos-venda, cobranca/SPC/Serasa e Reclame Aqui auto-ticket. O sucesso e reuniao com ICP, nao formulario preenchido.", new Date("2026-09-07"), "A preencher", "Contas-alvo carregadas, taxa de match, impressoes por cargo, conexoes/aberturas, respostas, reunioes agendadas, % ICP, custo por reuniao, oportunidades criadas.", "A preencher", "A preencher apos replicar", "Se LinkedIn gerar engajamento sem reuniao, trocar oferta/conteudo. Se gerar reuniao ICP, transformar em playbook ABM junto das 3 Search fundo por ICP."],
  ["Multidados", "Critica", "2.0 - Retencao", "Retencao", "Reativar os leads e contas com fit real ja existentes na base/planilha, com cadencia de follow-up para agendamento.", "Ha leads com fit real ja dentro da base que nao viraram reuniao, enquanto a conta continua buscando volume novo de lead pouco qualificado.", "Leads reativados: SEM DADO. Reunioes reativadas: SEM DADO. Lead -> MQL atual: 0%.", "Gerar pelo menos 2 reunioes qualificadas da base reativada em 7 dias e registrar motivo de nao agendamento nos demais.", new Date("2026-08-24"), "Priorizar reativacao nominal antes de ampliar midia. Cada contato precisa ter status: respondeu, sem fit, sem timing, reuniao marcada ou oportunidade aberta.", new Date("2026-08-31"), "A preencher", "Leads acionados, respostas, reunioes, SQL, motivo de perda, segmento, cargo, empresa, origem, tempo ate resposta, proxima tarefa comercial.", "A preencher", "A preencher apos replicar", "Se a base antiga agenda melhor que midia nova, subordinar budget e rotina para ABM/reativacao. Se nao agenda, aprender qual objecao bloqueia."],
  ["Multidados", "Critica", "2.0 - Monetizacao", "Monetizacao", "Testar a mensagem de cobranca + SPC/Serasa + Reclame Aqui auto-ticket como oferta de reuniao para aumentar taxa de agendamento em contas de incorporacao/construcao.", "O argumento generico de CRM/integracao com ERP perdeu forca porque ERPs grandes tem CRMs concorrentes. A KB aponta cobranca/Reclame Aqui auto-ticket como diferencial menos comunicado.", "Taxa de reuniao por argumento atual: SEM DADO. Receita potencial por oportunidade: ticket R$9-10k/mes.", "Aumentar a taxa de resposta/agendamento dos contatos ICP usando uma dor de receita/cobranca, nao so CRM modular.", new Date("2026-08-26"), "Comparar mensagem A (CRM completo) vs mensagem B (recuperar receita/cobranca e reduzir Reclame Aqui manual). Vencedor e o que gera mais reuniao ICP e avanco para SQL.", new Date("2026-09-09"), "A preencher", "Taxa de resposta por mensagem, reunioes, SQL, oportunidade aberta, ticket estimado, dor citada, segmento, etapa do funil e proxima acao comercial.", "A preencher", "A preencher apos replicar", "Se a mensagem de cobranca performar, ela vira angulo principal de LinkedIn, Search e reativacao. Se nao, voltar para pos-venda/incorporacao."],
];

const foxRows = [
  ["Fox Mir", "Critica", "2.0 - Aquisicao", "Aquisicao", "A preencher com contexto do projeto.", "Ainda nao encontrei KB local da Fox Mir. Preciso das ideias/diagnostico para transformar em growth.", "SEM DADO", "Definir baseline e meta.", null, "A preencher", null, "A preencher", "A preencher", "A preencher", "A preencher apos replicar", "A preencher"],
  ["Fox Mir", "Critica", "2.0 - Retencao", "Retencao", "A preencher com contexto do projeto.", "Ainda nao encontrei KB local da Fox Mir.", "SEM DADO", "Definir baseline e meta.", null, "A preencher", null, "A preencher", "A preencher", "A preencher", "A preencher apos replicar", "A preencher"],
  ["Fox Mir", "Critica", "2.0 - Monetizacao", "Monetizacao", "A preencher com contexto do projeto.", "Ainda nao encontrei KB local da Fox Mir.", "SEM DADO", "Definir baseline e meta.", null, "A preencher", null, "A preencher", "A preencher", "A preencher", "A preencher apos replicar", "A preencher"],
];

const megaRows = [
  ["Mega Pastel", "Alta", "2.0 - Aquisicao", "Aquisicao", "Entrar em contato com o suporte da plataforma para validar e corrigir o tracking de campanhas, compras e delivery antes de otimizar midia.", "A ferramenta mostra 0 compras vindas de campanhas/delivery, mas ha suspeita de tracking incompleto. Sem atribuicao confiavel, qualquer decisao de aquisicao fica cega.", "Compras atribuidas a campanhas/delivery: 0 na plataforma. Confiabilidade do tracking: SEM DADO.", "Chegar a 100% dos eventos principais validados: clique, pedido iniciado, compra, canal do pedido e origem da campanha.", new Date("2026-08-24"), "Confirmar se o problema e performance real ou medicao. Se o suporte corrigir o tracking, as proximas campanhas devem ser avaliadas por compra, receita, canal e margem, nao so por clique/conversa.", new Date("2026-08-31"), "A preencher", "Eventos disparados, compras atribuidas, pedidos por canal, receita por origem, ROAS, custo por compra, divergencia plataforma vs delivery.", "A preencher", "A preencher apos replicar", "Se a ferramenta continuar mostrando 0 compra apos validacao, pausar otimizacao por compra e criar controle paralelo ate o suporte resolver."],
  ["Mega Pastel", "Alta", "2.0 - Retencao", "Retencao", "Testar disparos segmentados de mensagens com cupons para pessoas especificas, somente depois de precificar os produtos e saber quais cupons preservam margem.", "A base/canais proprios podem gerar recompra, mas cupom sem margem calculada pode aumentar pedido e destruir lucro.", "Taxa de recompra por disparo: SEM DADO. Margem por produto/cupom: SEM DADO.", "Criar baseline de resposta e recompra por segmento, preservando margem minima definida na precificacao.", new Date("2026-09-01"), "Enviar cupons apenas para segmentos com produto e margem permitidos. Medir pedidos gerados, receita, margem estimada e recompra, nao apenas cliques/respostas.", new Date("2026-09-08"), "A preencher", "Segmento, disparos enviados, entregues, respostas, pedidos, receita, margem estimada, ticket medio, recompra, uso do cupom.", "A preencher", "A preencher apos replicar", "Se cupom gera venda sem margem, trocar incentivo por combo/brinde/canal proprio. Se gera margem, vira playbook de recorrencia."],
  ["Mega Pastel", "Alta", "2.0 - Monetizacao", "Monetizacao", "Colocar na plataforma os custos de absolutamente tudo para calcular automaticamente margem, preco minimo, combo viavel e desconto maximo por produto.", "Precificacao ainda depende de conta manual e nao existe margem confiavel por sabor/combo/canal. Isso bloqueia cupons, combos e escala de campanha com lucro.", "% produtos com custo completo: SEM DADO. Margem por canal/produto: SEM DADO.", "Ter 100% dos produtos prioritarios com ficha de custo, margem estimada e regra de desconto/cupom antes dos disparos.", new Date("2026-08-24"), "A plataforma deve mostrar custo total, margem e preco seguro por produto/combo. A partir disso, decidir quais ofertas podem ser usadas em campanha, WhatsApp e delivery proprio.", new Date("2026-08-31"), "A preencher", "Custo de insumo, embalagem, taxa de canal, motoboy, preco, margem bruta, ticket medio, desconto maximo, lucro por combo e canal.", "A preencher", "A preencher apos replicar", "A proxima growth de cupom so entra depois que margem minima estiver clara. Sem isso, a campanha pode crescer receita e reduzir lucro."],
];

const jdlRows = [
  ["JDL", "Media", "2.0 - Aquisicao", "Aquisicao", "Reativar a base de aproximadamente 2k leads que ja existe no Kommo, exportando a planilha e criando uma primeira segmentacao por origem/status antes de qualquer nova otimizacao de midia.", "Kommo do cliente expirou e nao ha controle dos leads novos. Sem export da base, a conta fica cega para otimizar campanha e a reativacao nao sai.", "Base exportada: nao. Taxa de resposta da base: SEM DADO. Leads com status/origem: SEM DADO.", "Exportar 100% da base acessivel e montar lista priorizada para ativacao. Depois do disparo, medir resposta e oportunidade gerada.", new Date("2026-08-24"), "Ter a planilha com nome, telefone, origem, status e ultima interacao. Primeiro disparo deve gerar baseline de resposta da base e oportunidades recuperadas, sem depender de novos leads pagos.", new Date("2026-08-31"), "A preencher", "Base total exportada, % com telefone valido, origem/status preenchidos, taxa de resposta, oportunidades recuperadas, vendas, receita e CAC da reativacao.", "A preencher", "A preencher apos replicar", "Se o Kommo continuar bloqueado, usar export/planilha como controle temporario e registrar o impedimento como gargalo antes de rodar campanha nova."],
  ["JDL", "Media", "2.0 - Retencao", "Retencao", "Criar controle minimo dos leads novos fora do Kommo enquanto o acesso estiver bloqueado: novo, respondido, interessado, proposta, perdido e vendido.", "O miolo WhatsApp -> CRM -> venda nao e registrado. Isso impede saber se o problema e qualidade do lead, atendimento, proposta ou preco.", "% leads novos com status: SEM DADO. Motivo de perda: SEM DADO.", "Chegar a pelo menos 90% dos leads novos da semana com status preenchido e motivo de perda quando nao vender.", new Date("2026-08-24"), "Recuperar visibilidade operacional suficiente para decidir se a proxima alavanca e campanha, atendimento, oferta ou follow-up.", new Date("2026-08-31"), "A preencher", "Leads novos, leads respondidos, tempo ate primeiro contato, propostas, vendas, motivo de perda, conversa -> proposta, proposta -> venda.", "A preencher", "A preencher apos replicar", "Se o controle manual consumir tempo demais, ele vira restricao; usar apenas como ponte ate recuperar acesso/processo no Kommo."],
  ["JDL", "Media", "2.0 - Monetizacao", "Monetizacao", "Testar uma mensagem de reativacao com oferta direta de regularizacao ANTT para leads antigos, priorizando contatos com maior sinal de interesse ou origem comercial.", "Existe base parada, mas nao ha aprendizado sobre quais leads podem gerar receita agora. Criativo/campanha nova sem aproveitar a base pode aumentar custo antes de extrair o que ja existe.", "Vendas da base antiga: SEM DADO. Receita da base: SEM DADO. Taxa de conversao da reativacao: SEM DADO.", "Gerar o primeiro baseline de receita da base e identificar se ha argumento/oferta replicavel para caminhoneiros com demanda ativa.", new Date("2026-08-25"), "Validar se a base antiga ainda tem potencial comercial. Resultado bom nao e so resposta: precisa virar oportunidade, proposta, venda e receita rastreavel.", new Date("2026-09-01"), "A preencher", "Disparos enviados, entregues, respostas, interessados, propostas, vendas, receita, ticket medio, CAC da reativacao e objeções recorrentes.", "A preencher", "A preencher apos replicar", "Se houver resposta sem venda, a proxima growth deve atacar proposta/oferta. Se nao houver resposta, revisar segmentacao e mensagem antes de escalar."],
];

const modeloRows = [
  ["Nome do projeto", "Alta/Media/Baixa", "2.0 - Aquisicao", "Aquisicao", "Fazer X para melhorar Y de A para B.", "Qual problema de negocio isso resolve?", "Y atual: A", "Y alvo: B", null, "Qual resultado esperado e qual criterio de sucesso?", null, "A preencher", "Quais metricas vao provar se funcionou?", "A preencher", "A preencher apos replicar", "O que aprendemos e qual proxima acao?"],
  ["Nome do projeto", "Alta/Media/Baixa", "2.0 - Retencao", "Retencao", "Fazer X para melhorar Y de A para B.", "Qual etapa esta perdendo oportunidade?", "Y atual: A", "Y alvo: B", null, "Qual comportamento esperamos mudar?", null, "A preencher", "Quais metricas de avanco/follow-up/status?", "A preencher", "A preencher apos replicar", "O que manter, parar ou ajustar?"],
  ["Nome do projeto", "Alta/Media/Baixa", "2.0 - Monetizacao", "Monetizacao", "Fazer X para melhorar Y de A para B.", "Onde a receita esta travada?", "Y atual: A", "Y alvo: B", null, "Qual ganho de receita esperado?", null, "A preencher", "Vendas, receita, ticket, CAC, ROAS, LTV ou margem.", "A preencher", "A preencher apos replicar", "O que vira novo playbook?"],
];

addGrowthSheet("Multidados", multidadosRows);
addGrowthSheet("Fox Mir", foxRows);
addGrowthSheet("Mega Pastel", megaRows);
addGrowthSheet("JDL", jdlRows);
addGrowthSheet("Modelo", modeloRows);

const resumo = workbook.worksheets.add("Resumo");
resumo.showGridLines = false;
resumo.getRange("A1:I1").merge();
resumo.getRange("A1").values = [["Growth Tracker - Projetos Prioritarios"]];
resumo.getRange("A1:I1").format.fill.color = colors.header;
resumo.getRange("A1:I1").format.font.bold = true;
resumo.getRange("A1:I1").format.font.size = 16;
resumo.getRange("A1:I1").format.font.name = "Arial";
resumo.getRange("A1:I1").format.horizontalAlignment = "center";
resumo.getRange("A3:I3").values = [["Projeto", "Prioridade", "Aquisicao", "Retencao", "Monetizacao", "Satisfatorios", "Pendentes", "Restricao atual", "Proxima decisao"]];
resumo.getRange("A4:I7").values = [
  ["Multidados", "Critica", null, null, null, null, null, "Lead->MQL 0% + Search com pouco volume ICP", "Reativar base e testar LinkedIn ABM para reuniao qualificada"],
  ["Fox Mir", "Critica", null, null, null, null, null, "SEM DADO - KB nao localizada", "Aguardar contexto para preencher growths"],
  ["Mega Pastel", "Alta", null, null, null, null, null, "Tracking/plataforma sem atribuir compras + margem por produto SEM DADO", "Validar tracking e precificar produtos antes de cupons/campanhas"],
  ["JDL", "Media", null, null, null, null, null, "Kommo expirado + miolo do funil invisivel", "Exportar base e medir reativacao antes de campanha nova"],
];
["Multidados", "Fox Mir", "Mega Pastel", "JDL"].forEach((sheetName, i) => {
  const row = 4 + i;
  resumo.getRange(`C${row}`).formulas = [[`=COUNTIF('${sheetName}'!$D$2:$D$50,C$3)`]];
  resumo.getRange(`D${row}:E${row}`).fillRight();
  resumo.getRange(`F${row}`).formulas = [[`=COUNTIF('${sheetName}'!$N$2:$N$50,"Sim")`]];
  resumo.getRange(`G${row}`).formulas = [[`=COUNTIF('${sheetName}'!$N$2:$N$50,"A preencher")`]];
});
resumo.getRange("A3:I3").format.fill.color = colors.header;
resumo.getRange("A3:I3").format.font.bold = true;
resumo.getRange("A3:I12").format.font.name = "Arial";
resumo.getRange("A4:I12").format.fill.color = colors.body;
resumo.getRange("B4:B12").format.fill.color = colors.priority;
resumo.getRange("A3:I12").format.borders = { preset: "all", style: "thin", color: colors.border };
resumo.getRange("A4:I12").format.wrapText = true;
resumo.getRange("A4:I12").format.verticalAlignment = "top";
[18, 14, 14, 14, 16, 14, 14, 42, 46].forEach((width, idx) => {
  resumo.getRangeByIndexes(0, idx, 20, 1).format.columnWidth = width;
});
resumo.getRange("A4:I12").format.rowHeight = 58;

const listas = workbook.worksheets.add("Listas");
listas.showGridLines = false;
listas.getRange("A1:D1").values = [["Pilares", "Prioridades", "Satisfatorio", "Replicavel"]];
listas.getRange("A2:D5").values = [
  ["Aquisicao", "Critica", "A preencher", "A preencher apos replicar"],
  ["Retencao", "Alta", "Sim", "Sim"],
  ["Monetizacao", "Media", "Nao", "Nao"],
  [null, "Baixa", "Parcial", "Ajustar antes"],
];
listas.getRange("A1:D1").format.fill.color = colors.header;
listas.getRange("A1:D1").format.font.bold = true;
listas.getRange("A1:D5").format.font.name = "Arial";
listas.getRange("A1:D5").format.borders = { preset: "all", style: "thin", color: colors.border };
listas.getRange("A:D").format.columnWidth = 28;

const fontes = workbook.worksheets.add("Fontes");
fontes.showGridLines = false;
fontes.getRange("A1:D1").values = [["Projeto", "Uso", "Fonte", "URL"]];
fontes.getRange("A2:D5").values = [
  ["Multidados", "LinkedIn ABM / geracao de leads B2B", "LinkedIn Marketing Solutions - Lead Generation", "https://business.linkedin.com/advertise/resources/lead-generation"],
  ["Multidados", "Matched Audiences / listas e retargeting", "LinkedIn Help - Get started with Matched Audiences", "https://www.linkedin.com/help/billing/answer/a420552/"],
  ["Multidados", "Company Targeting / ABM", "LinkedIn Marketing Solutions - Company Targeting", "https://business.linkedin.com/advertise/ads/targeting/company-targeting"],
  ["Multidados", "Contexto interno", "KB local Multidados TI", "/Users/vitorbarbosa/Documents/builders-hub-main/squads/ROI Wolves/clientes/multidados-ti/CLAUDE.md"],
];
fontes.getRange("A1:D1").format.fill.color = colors.header;
fontes.getRange("A1:D1").format.font.bold = true;
fontes.getRange("A1:D5").format.font.name = "Arial";
fontes.getRange("A1:D5").format.wrapText = true;
fontes.getRange("A1:D5").format.borders = { preset: "all", style: "thin", color: colors.border };
[18, 36, 44, 82].forEach((width, idx) => {
  fontes.getRangeByIndexes(0, idx, 10, 1).format.columnWidth = width;
});

const inspect = await workbook.inspect({
  kind: "table",
  sheetId: "Multidados",
  range: "A1:P4",
  include: "values,formulas",
  tableMaxRows: 5,
  tableMaxCols: 16,
});
console.log(inspect.ndjson);

const errors = await workbook.inspect({
  kind: "match",
  searchTerm: "#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A",
  options: { useRegex: true, maxResults: 300 },
  summary: "final formula error scan",
});
console.log(errors.ndjson);

const preview = await workbook.render({ sheetName: "Multidados", range: "A1:P4", scale: 1, format: "png" });
const previewBytes = new Uint8Array(await preview.arrayBuffer());
await fs.writeFile(`${outputDir}/preview-multidados.png`, previewBytes);

await fs.mkdir(outputDir, { recursive: true });
const output = await SpreadsheetFile.exportXlsx(workbook);
await output.save(`${outputDir}/growth-projetos-prioritarios.xlsx`);
console.log(`${outputDir}/growth-projetos-prioritarios.xlsx`);
