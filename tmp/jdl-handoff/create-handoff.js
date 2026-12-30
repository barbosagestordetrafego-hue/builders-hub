const fs = require('fs');
const {
  AlignmentType, BorderStyle, Document, Footer, Header, HeadingLevel, Packer,
  PageBreak, PageNumber, Paragraph, ShadingType, Table, TableCell, TableRow,
  TextRun, VerticalAlign, WidthType
} = require('docx');

const OUT = '/Users/vitorbarbosa/Documents/builders-hub-main/tmp/jdl-handoff/JDL-Assessoria-Handoff-Account.docx';
const NAVY = '12262B';
const TEAL = '0B6670';
const LIME = 'C8F169';
const MINT = 'EAF4F0';
const GRAY = '637477';
const LINE = 'D8E2DF';
const WHITE = 'FFFFFF';
const CONTENT = 10106;

const run = (text, opts = {}) => new TextRun({ text, font: 'Aptos', size: opts.size || 20, color: opts.color || NAVY, bold: !!opts.bold, italics: !!opts.italics });
const para = (children, opts = {}) => new Paragraph({ children: Array.isArray(children) ? children : [run(children, opts)], spacing: { after: opts.after ?? 120, before: opts.before ?? 0, line: 276 }, alignment: opts.alignment, style: opts.style, keepNext: opts.keepNext });
const heading = (text, level = HeadingLevel.HEADING_1) => new Paragraph({ text, heading: level, keepNext: true, spacing: { before: level === HeadingLevel.HEADING_1 ? 360 : 220, after: 120 } });
const label = (text) => para(run(text.toUpperCase(), { size: 16, bold: true, color: TEAL }), { after: 70 });
const bullet = (text) => new Paragraph({ numbering: { reference: 'bullet-list', level: 0 }, children: [run(text)], spacing: { after: 70, line: 276 } });
const numbered = (text) => new Paragraph({ numbering: { reference: 'number-list', level: 0 }, children: [run(text)], spacing: { after: 70, line: 276 } });
const cell = (text, opts = {}) => new TableCell({ width: { size: opts.width || 1800, type: WidthType.DXA }, shading: { type: ShadingType.CLEAR, fill: opts.header ? TEAL : (opts.fill || WHITE) }, verticalAlign: VerticalAlign.CENTER, margins: { top: 100, bottom: 100, left: 110, right: 110 }, children: [para(run(text, { size: opts.header ? 16 : 17, bold: !!opts.header, color: opts.header ? WHITE : NAVY }), { after: 0 })] });
const table = (headers, rows, widths) => new Table({ width: { size: CONTENT, type: WidthType.DXA }, columnWidths: widths, rows: [new TableRow({ children: headers.map((h, i) => cell(h, { header: true, width: widths[i] })) }), ...rows.map((row, ri) => new TableRow({ children: row.map((v, i) => cell(String(v), { width: widths[i], fill: ri % 2 ? 'F5F8F7' : WHITE })) }))] });
const callout = (title, text, color = 'F2F8E6') => new Table({ width: { size: CONTENT, type: WidthType.DXA }, columnWidths: [CONTENT], rows: [new TableRow({ children: [new TableCell({ width: { size: CONTENT, type: WidthType.DXA }, shading: { type: ShadingType.CLEAR, fill: color }, margins: { top: 160, bottom: 160, left: 180, right: 180 }, children: [para([run(title, { bold: true, color: TEAL }), run('  ' + text, { color: NAVY })], { after: 0 })] })] })] });
const spacer = () => para('', { after: 80 });

const doc = new Document({
  creator: 'Builders Hub · ROI Wolves',
  title: 'JDL Assessoria — Handoff para Account',
  description: 'Handoff executivo-operacional da JDL Assessoria ANTT',
  styles: {
    default: { document: { run: { font: 'Aptos', size: 20, color: NAVY }, paragraph: { spacing: { line: 276 } } } },
    paragraphStyles: [
      { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', run: { font: 'Aptos Display', size: 34, bold: true, color: TEAL }, paragraph: { spacing: { before: 360, after: 140 }, outlineLevel: 0 } },
      { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', run: { font: 'Aptos Display', size: 25, bold: true, color: NAVY }, paragraph: { spacing: { before: 240, after: 100 }, outlineLevel: 1 } },
      { id: 'Heading3', name: 'Heading 3', basedOn: 'Normal', next: 'Normal', run: { font: 'Aptos', size: 21, bold: true, color: TEAL }, paragraph: { spacing: { before: 160, after: 80 }, outlineLevel: 2 } }
    ]
  },
  numbering: {
    config: [
      { reference: 'bullet-list', levels: [{ level: 0, format: 'bullet', text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 360, hanging: 180 } } } }] },
      { reference: 'number-list', levels: [{ level: 0, format: 'decimal', text: '%1.', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 360, hanging: 180 } } } }] }
    ]
  },
  sections: [{
    properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 850, right: 900, bottom: 850, left: 900 } } },
    headers: { default: new Header({ children: [new Paragraph({ children: [run('ROI WOLVES  /  ACCOUNT HANDOFF', { size: 14, bold: true, color: TEAL })], alignment: AlignmentType.RIGHT, spacing: { after: 0 } })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ children: [run('JDL Assessoria · documento interno para Account  |  ', { size: 14, color: GRAY }), new TextRun({ children: [PageNumber.CURRENT], font: 'Aptos', size: 14, color: GRAY })], alignment: AlignmentType.RIGHT, spacing: { before: 0 } })] }) },
    children: [
      new Paragraph({ children: [run('HANDOFF DE CONTA', { size: 18, bold: true, color: LIME })], shading: { type: ShadingType.CLEAR, fill: NAVY }, spacing: { before: 0, after: 0 }, indent: { left: 180, right: 180 } }),
      para(run('JDL Assessoria ANTT', { size: 42, bold: true, color: TEAL }), { before: 600, after: 80 }),
      para(run('Resumo executivo-operacional para Account', { size: 25, color: GRAY }), { after: 420 }),
      table(['Status', 'Encerramento', 'Squad', 'Consolidação'], [['Projeto encerrado', '01/09/2026', 'ROI Wolves', '08/09/2026']], [2500, 2100, 2200, 3306]),
      spacer(),
      callout('Leitura rápida', 'A JDL encerrou o projeto em 01/09/2026. Este documento consolida o que foi operado, as validações recebidas, os aprendizados e os itens que a Account deve fechar para concluir a transição documental.', 'EAF4F0'),
      spacer(),
      heading('Como usar este documento', HeadingLevel.HEADING_2),
      para('Este é o material de passagem para a Account assumir a comunicação de encerramento, preservar o histórico e controlar as pendências. A landing page não faz parte do pacote final solicitado.'),
      new Paragraph({ children: [run('Arquivos relacionados: ', { bold: true }), run('hand-off-completo-2026-09-08.md · offboarding.md · links.md')], spacing: { after: 120, line: 276 } }),
      new Paragraph({ children: [new PageBreak()] }),

      heading('1. Status e encerramento'),
      para([run('Status: ', { bold: true }), run('PROJETO ENCERRADO — confirmação do responsável pela conta: finalização em 01/09/2026.')]),
      table(['Campo', 'Registro', 'Fonte / observação'], [
        ['Data efetiva', '01/09/2026', 'Confirmada pelo responsável da conta'],
        ['Último dia conhecido', '01/09/2026', 'Confirmado pelo responsável da conta'],
        ['Data da solicitação', 'A CONFIRMAR', 'Não localizada na KB'],
        ['Motivo formal', 'A CONFIRMAR', 'Não localizado na KB'],
        ['Aceite do handoff', 'A CONFIRMAR', 'Não localizado na KB'],
        ['Operação atual', 'Encerrada', 'Não reativar sem validação explícita']
      ], [2600, 2300, 5206]),
      spacer(),
      callout('Ponto de atenção', 'A data de encerramento está confirmada. Ainda faltam a data da solicitação, motivo formal, aceite, receita final/atribuição e inventário de acessos.', 'FFF6E5'),

      heading('2. Resumo do negócio'),
      para('A JDL Assessoria atua com cadastro e regularização junto à ANTT para transportadores, proprietários de transportadoras, cooperativas e escritórios/despachantes parceiros. A operação conhecida concentrou-se em Meta Ads, com atendimento direcionado ao WhatsApp e acompanhamento no Kommo.'),
      heading('2.1 Proposta de valor registrada', HeadingLevel.HEADING_2),
      bullet('Cadastro, inclusão, exclusão, recadastro e regularização ANTT.'),
      bullet('Suporte próximo para transformar uma situação documental confusa em um próximo passo claro.'),
      bullet('Agilidade relatada: muitos processos podem ser concluídos em aproximadamente 30 minutos, conforme o caso.'),
      bullet('Cursos de capacitação profissional como oportunidade complementar, ainda não validada como resultado de mídia.'),
      bullet('Referências de preço: R$ 260 para parceiros; R$ 450 para cliente final; descontos pontuais até R$ 350. Confirmar antes de reutilizar.'),

      heading('3. Escopo operado'),
      bullet('Gestão e otimização de Meta Ads.'),
      bullet('Captação de contatos para WhatsApp.'),
      bullet('Acompanhamento de leads e vendas no Kommo.'),
      bullet('Separação entre demanda comercial e procura por emprego.'),
      bullet('Consolidação de investimento, leads, conversas, vendas e receita.'),
      bullet('Registro de campanhas, criativos, alterações e aprendizados.'),
      bullet('Check-ins e atualizações escritas para John e Lise C.'),

      heading('4. Performance e Growth Pack'),
      para('Os números de faturamento, investimento, leads, vendas e conversão que constavam em versões anteriores não foram validados pelo responsável da conta e foram retirados desta consolidação final.'),
      para('Foi realizada uma conciliação entre os intervalos do Growth Pack e os novos leads exibidos no Kommo da conta JDL Assessoria (ID 35694107).'),
      table(['Período', 'Growth Pack\n(leads)', 'Kommo\n(novos)', 'GP\n(vendas)', 'GP\n(receita)'], [
        ['Mai/26', '95', '21', '—', '—'],
        ['Jun/26', '123', '75', '1', 'R$ 640'],
        ['Jul/26', '87', '68', '5', 'R$ 1.630'],
        ['17–23 Ago/26', '23', '1', '2', 'R$ 470'],
        ['Total comparável', '328', '165', '8', 'R$ 2.740']
      ], [1900, 1800, 1800, 1800, 2806]),
      para([run('Resultado da conciliação: ', { bold: true }), run('o Growth Pack registra 163 leads a mais que os novos leads do Kommo no recorte mensal comparável (328 contra 165). A diferença não permite concluir perda ou duplicidade sem validar a definição de “lead”, a origem de cada registro e as regras de integração.')], { before: 120 }),
      para([run('Investimento registrado no Growth Pack: ', { bold: true }), run('R$ 3.335,24 no período (R$ 1.256,96 em maio; R$ 1.304,36 em junho; R$ 773,92 em julho; R$ 0 no intervalo de 17–23 de agosto). O Kommo não registra investimento de mídia.')], { before: 80 }),
      callout('Limite de validação', 'O Kommo exibe “Vendas totais: 0 / R$ 0” neste relatório, mas informa que o acompanhamento completo do valor da transação está disponível apenas em planos pagos. Portanto, esse zero não deve ser interpretado como ausência de vendas. As 8 vendas e R$ 2.740 de receita do Growth Pack continuam sem reconciliação individual no CRM.', 'FFF6E5'),
      para([run('Regra de leitura: ', { bold: true }), run('não apresentar ROAS/CAC, receita atribuída ou conversão final como resultado validado. Mensagens, conversas, leads, vendas e receita permanecem métricas com definições diferentes.')], { before: 120 }),
      new Paragraph({ children: [new PageBreak()] }),

      heading('5. Público, funil e aprendizados'),
      heading('5.1 Públicos identificados', HeadingLevel.HEADING_2),
      bullet('Motorista transportador autônomo, proprietário de um ou mais caminhões.'),
      bullet('Transportadoras, indústrias, cooperativas e empresas com frotas.'),
      bullet('Escritórios e despachantes parceiros, apontados como fonte de demanda recorrente.'),
      bullet('Motoristas/entregadores que precisam entender ou regularizar sua operação.'),
      bullet('Pessoas procurando emprego: classificar como não comercial.'),
      heading('5.2 Funil conhecido', HeadingLevel.HEADING_2),
      para('Lead → Qualificado → Atendimento → Proposta → Venda.'),
      para('Estrutura recomendada na transição: Lead → Qualificado → Atendimento iniciado → Documentação/diagnóstico → Proposta → Venda → Receita confirmada.'),
      para('Campos a preservar: origem, campanha, serviço, status, responsável, data do contato, motivo de perda, valor vendido e receita confirmada.'),
      heading('5.3 Aprendizados', HeadingLevel.HEADING_2),
      bullet('A comunicação foi mais clara quando mostrou a carteirinha/identidade ANTT, em vez de mostrar apenas a marca JDL.'),
      bullet('A urgência aparece quando o transportador precisa carregar, emitir documentação ou regularizar um veículo.'),
      bullet('O negócio cresceu por indicação/boca a boca e mantém relação com escritórios e despachantes.'),
      bullet('A consulta do status é uma porta de entrada para quem não sabe se a renovação automática ocorreu.'),
      bullet('A baixa atualização do CRM foi o principal gargalo para enxergar qualificação, proposta, venda e receita.'),
      heading('5.4 Planos registrados, sem comprovação de implementação', HeadingLevel.HEADING_2),
      bullet('Testar comunicação para empresas e transportadoras.'),
      bullet('Desenhar personas de caminhoneiro experiente, motorista novo e ajudante/chapa.'),
      bullet('Desenvolver criativos baseados nessas personas.'),
      bullet('Trabalhar awareness, branding e remarketing para públicos que já interagiram.'),

      heading('6. Acessos, campanhas, ativos e segurança'),
      table(['Plataforma / ativo', 'Status', 'Ação da Account'], [
        ['Meta Business Manager / campanhas', 'Campanhas ainda ativas; ID da conta JDL pendente', 'Confirmar ID, permissões e decidir com John sobre eventual pausa'],
        ['Kommo CRM', 'Na conta da operação; cliente provavelmente possui acesso', 'Confirmar usuários e permissões; não presumir transferência'],
        ['WhatsApp', 'Pendente / não localizado', 'Confirmar número, administrador e histórico permitido'],
        ['Google Ads histórico', 'Pendente / não localizado', 'Registrar histórico; não reativar Display sem aprovação'],
        ['Google Drive / relatórios', 'Pendente / não localizado', 'Consolidar e compartilhar pasta'],
        ['CMS / site', 'Pendente / não localizado', 'Validar acesso, pixels e eventos'],
        ['Logo, criativos e provas', 'Não há ativos disponíveis', 'Registrar ausência; não bloquear o encerramento']
      ], [2800, 2600, 4706]),
      para([run('Acessos: ', { bold: true }), run('não houve transferência formal. O cliente provavelmente possui acesso ao Kommo. John é o responsável de destino provável. Não foram registradas credenciais; não remover acessos ou alterar campanhas automaticamente.')], { before: 120 }),

      heading('7. Checklist para a Account'),
      numbered('Registrar a data em que o cliente solicitou o cancelamento, além do motivo formal, responsável pelo aceite e aceite do pacote.'),
      numbered('Confirmar o canal oficial de entrega e o que será considerado entrega final.'),
      numbered('Validar com o responsável a diferença de 163 leads entre Growth Pack e Kommo e separar receita total, receita atribuída à mídia, conversas, leads qualificados e vendas.'),
      numbered('Preservar CRM, campanhas, criativos, copies, relatórios e aprendizados permitidos.'),
      numbered('Inventariar Meta, Kommo, WhatsApp, Google Ads, Drive e CMS.'),
      numbered('Registrar que as campanhas continuam ativas e definir com John o responsável e o momento de eventual pausa.'),
      numbered('Concluir qualquer transferência/rotação de acessos somente após aceite e responsável de destino confirmados.'),
      numbered('Arquivar a conta como encerrada após registrar as confirmações formais.'),
      new Paragraph({ children: [new PageBreak()] }),

      heading('8. Pendências finais'),
      bullet('As pastas de chamadas e campanhas não possuem outros relatórios ou ativos disponíveis para inclusão neste pacote.'),
      bullet('Os números históricos de versões anteriores não foram validados pelo responsável e não integram o resultado final.'),
      bullet('Não há receita final reconciliada, exportação do CRM ou inventário confirmado de acessos.'),
      bullet('A confirmação recebida indica campanhas ainda ativas; o ID exato da conta JDL ainda precisa ser confirmado.'),
      bullet('A landing page foi excluída do escopo deste pacote final.'),
      heading('9. Recomendação de encerramento',
      HeadingLevel.HEADING_1),
      para('A Account deve tratar o projeto como encerrado, preservar o material disponível e conduzir apenas as confirmações documentais restantes. Se houver retomada futura, a prioridade é organizar o funil no Kommo e validar mensuração ponta a ponta antes de qualquer escala. Como as campanhas continuam ativas, definir com John a decisão operacional sobre a pausa.'),
      spacer(),
      callout('Resumo final', 'A conta está encerrada desde 01/09/2026. A LP não faz parte deste pacote; o handoff está pronto para Account, com pendências de formalização, Growth Pack, acessos e decisão sobre campanhas ativas.', 'F2F8E6')
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => { fs.mkdirSync(require('path').dirname(OUT), { recursive: true }); fs.writeFileSync(OUT, buffer); console.log(OUT); });
