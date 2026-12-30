# OKR do Quarter — Prime Assessoria

**Status:** Em execução; OKR formal do cliente ainda [A CONFIRMAR].
**Fonte:** calls, check-ins, dados Meta e auditoria n8n de 11/09/2026.
**Período de acompanhamento:** Q3 2026 (01 jul - 30 set). Data de atualização: 12/09/2026.

---

## Objetivo
Construir uma máquina previsível de aquisição e vendas para a Prime, conectando Meta Ads, atendimento, Superlógica e atribuição até visita/venda, tendo como norte R$200 mil de comissão líquida por mês (~R$4 milhões em vendas).

## Key Results (status atual)

| KR | Meta | Status | Realizado |
|----|------|--------|-----------|
| Fluxo Meta → n8n → Superlógica → GChat | Execução automática | **ATIVO** | Workflow a cada 10 min; mídia “Facebook Lead Ads”; ID preservado |
| Leads qualificados e avanço comercial | Meta definida | **NÃO MEDIDO** | Q2 teve 592 leads e 431 conversas; MQL/SQL ainda [A CONFIRMAR] |
| Atribuição até visita/venda | 100% dos avanços identificáveis | **PENDENTE** | Três vendas recentes não foram atribuídas em 06/07 |
| Google Ads com tracking | Ativo | **A CONFIRMAR** | Histórico registra bloqueio por falta de tracking no site |
| Meta Ads com CPL controlado | ≤ R$5 | **ATINGIDO NO HISTÓRICO** | Q2: CPL médio R$1,98; julho 01–22: R$1,54 |

---

## Performance Acumulada (01 abr - 25 jun)

| Métrica | Volume |
|---------|--------|
| **Investimento Total** | R$ 4.237,49 |
| **Leads via Formulário** | 592 |
| **Conversas iniciadas** | 431 |
| **Total de Impressões** | 253.865 |
| **CPL Médio (Leads)** | R$ 1,98 |
| **Custo por Conversa** | R$ 4,64 |
| **CPM Médio** | R$ 16,71 |

---

## Linha de base histórica
- Q2 documentado: R$4.237,49 investidos, 592 leads, 431 conversas, CPL médio de R$1,98.
- Em 23/06, topo/alcance e meio/videoview foram lançados; fundo e tracking Google ficaram pendentes no registro.
- Em 23/07, julho acumulava 133 leads entre 01–22/07 e apenas três visitas atribuídas a anúncios no CRM.
- Em 10/09, Meta Ads mostrou 3 resultados e o n8n processou 6 submissões; não são números comparáveis sem padronizar a métrica.

## Próximas medições

- Execuções automáticas sem erro e com itens processados.
- Criação no CRM com `midia = Facebook Lead Ads` somente quando houver evidência do formulário Meta.
- Mensagem GChat aceita e alerta local habilitado.
- Reconciliação diária Meta x CRM por ID, evento, período e fuso.
- MQL, SQL, visita e venda registrados no CRM para medir receita, não só CPL.
