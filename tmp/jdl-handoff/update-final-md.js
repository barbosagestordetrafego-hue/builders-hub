const fs = require('fs');

const input = '/Users/vitorbarbosa/Downloads/JDL-Assessoria-Handoff-Account-Final.md';
const output = '/Users/vitorbarbosa/Documents/builders-hub-main/tmp/jdl-handoff/JDL-Assessoria-Handoff-Account-Final.md';
let md = fs.readFileSync(input, 'utf8');

md = md.replace(/O Growth Pack oficial da JDL foi indicado como fonte de consulta para a consolidação dos dados: \[Growth Pack 3\.0 — JDL Assessoria \(2026\)\]\([^\n]+\)\./, 'O Growth Pack oficial da JDL foi conferido para a consolidação dos dados de performance.');

const section = `## 4. Performance e Growth Pack

- Os valores de faturamento, investimento, leads, vendas e conversão presentes em versões anteriores não foram validados pelo responsável da conta e foram retirados desta consolidação final.
- Foi realizada uma conciliação entre os intervalos do Growth Pack e os novos leads exibidos no Kommo da conta JDL Assessoria (ID 35694107).

| Período | Growth Pack (leads) | Kommo (novos) | GP (vendas) | GP (receita) |
|---|---:|---:|---:|---:|
| Mai/26 | 95 | 21 | — | — |
| Jun/26 | 123 | 75 | 1 | R$ 640 |
| Jul/26 | 87 | 68 | 5 | R$ 1.630 |
| 17–23 Ago/26 | 23 | 1 | 2 | R$ 470 |
| **Total comparável** | **328** | **165** | **8** | **R$ 2.740** |

**Resultado da conciliação:** o Growth Pack registra 163 leads a mais que os novos leads do Kommo no recorte mensal comparável (328 contra 165). A diferença não permite concluir perda ou duplicidade sem validar a definição de “lead”, a origem de cada registro e as regras de integração.

O investimento registrado no Growth Pack foi de R$ 3.335,24 no período: R$ 1.256,96 em maio; R$ 1.304,36 em junho; R$ 773,92 em julho; e R$ 0 no intervalo de 17–23 de agosto. O Kommo não registra investimento de mídia.

O Kommo exibe “Vendas totais: 0 / R$ 0” neste relatório, mas informa que o acompanhamento completo do valor da transação está disponível apenas em planos pagos. Portanto, esse zero não deve ser interpretado como ausência de vendas. As 8 vendas e R$ 2.740 de receita do Growth Pack continuam sem reconciliação individual no CRM.

Não apresentar ROAS/CAC, receita atribuída ou conversão final como resultado validado. Mensagens, conversas, leads, vendas e receita permanecem métricas com definições diferentes.
`;

md = md.replace(/## 4\. Performance e Growth Pack[\s\S]*?## 5\. Funil, público e proposta de valor/, section + '\n## 5. Funil, público e proposta de valor');
md = md.replace('Consultar o Growth Pack oficial e validar receita final, distinguindo receita total de receita atribuída à mídia.', 'Validar com o responsável a diferença de 163 leads entre Growth Pack e Kommo e distinguir receita total de receita atribuída à mídia.');
fs.writeFileSync(output, md);
console.log(output);
