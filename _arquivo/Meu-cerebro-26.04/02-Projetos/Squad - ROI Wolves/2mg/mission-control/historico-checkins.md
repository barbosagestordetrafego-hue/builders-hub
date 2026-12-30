
> ← [[2mg|2MG]] · [[HOME]] · [[ROI-Wolves/INDEX|ROI Wolves]]

# Historico de Check-ins — 2MG Motors

---

## 2026-02-02 — Kickoff
**Modo:** ND
**Resumo:** Apresentacao do time V4, coleta de informacoes do negocio, SWOT, perfil de publico e estrategia atual.
**Transcript:** [KickOff.md](../calls/KickOff.md)
**Pontos criticos:**
- Negocio e 90% credito, nao venda de carro
- 600-800 leads/mes com R$5K de investimento
- 8 vendedores → reduzido para 4 (3 vendedores + 1 pre-venda)
- Gerente demitido por nao aplicar processos
- Meta: R$ 200K/mes de lucro
- CRM Boom → indicacao de migrar para Kommo
- Interesse em estrategia de consignacao

---

## 2026-02-18 — Apresentacao Planejamento Estrategico
**Modo:** ND
**Resumo:** Apresentacao do Step V1, matriz CVBA, matriz de ofertas, personas, PUV, benchmarking e plano de midia.
**Transcript:** [Apresentação Planejamento Estratégico.md](../calls/Apresentação%20Planejamento%20Estratégico.md)
**Pontos criticos:**
- Step V1 definido: estruturar arquitetura de dados antes de escalar
- PUV aprovada: especialistas em viabilizar financiamento para score baixo com criterio bancario
- Personas validadas: Carlos (motorista de app, persona principal) e Rafael (CLT)
- Budget mensal definido: R$ 3.000 (60% Meta, 40% Google)
- Alan aprovou planejamento com entusiasmo
- Consignacao: estrategia de LP dedicada discutida

---

## 2026-03-31 — Alinhamento Forma de Pagamento Meta Ads
**Modo:** ND
**Resumo:** Resolucao de problema tecnico na configuracao de forma de pagamento no Meta Ads. Alinhamento sobre ajuste de comunicacao para "score baixo + entrada de 5-8K".
**Transcript:** [Alinhamento Forma de Pagamento.md](../calls/Alinhamento%20Forma%20de%20Pagamento.md)
**Pontos criticos:**
- Meta Ads configurada com forma de pagamento resolvida
- Alan pediu mudanca de comunicacao: focar em cliente com entrada de 5-8K, nao so score baixo generico
- Criativos antigos atraindo leads com restricao pesada (negativados) — problema de qualidade

---

## 2026-04-16 — Check-in Geral
**Modo:** ND
**Resumo:** Revisao de metricas (14/03-16/04), problema de integracao de leads, estrategia de veiculos abaixo da FIP, ajustes na LP de consignacao.
**Transcript:** [Checkim 16 Abril.md](../checkins/Checkim%2016%20Abril.md)
**Pontos criticos:**
- R$ 928 investidos, 335 leads, CPM R$ 19,7, CTR 2,2% — custo de mensagem subiu de R$0,80 para R$17 (foco em qualidade)
- Quebra no Tonel de backup: leads nao caindo no CRM, exportacao manual provisoria
- Alan quer LP de veiculos com carros abaixo da FIP (portal logista Localiza/LM/COV)
- LP de consignacao ajustada para ir direto para numero do Alan
- Google Ads: R$110 investidos, 0 leads — segurar budget ate otimizar
- Alan vai gravar 3-4 criativos novos "score baixo + entrada 5-8K"
- Alan vai mandar 8-10 carros para montar LP de veiculos
- Alan indicou Washington (amigo logista) como indicacao para V4

---

## 2026-05-14 — Configuracao Automacao MQL
**Modo:** ND
**Resumo:** Configuracao completa da automacao Kommo CRM → n8n → Meta CAPI. Quando lead entra em "Em diagnóstico" (etapa MQL), evento LeadQualificado e disparado automaticamente ao Meta Ads para otimizacao de lookalikes.
**Pontos criticos:**
- Pipeline ID: 13305239; Status ID (MQL): 102604107 (etapa "Em diagnóstico")
- Webhook configurado no Kommo apontando para n8n em producao (/webhook/)
- Workflow n8n com 6 nodes: webhook → filter → HTTP (lead) → HTTP (contato) → hash SHA-256 → Meta CAPI
- Token de autenticacao Kommo: 75d0f8a9-2e3d-45f8-a656-3d4aa28bf397
- Pixel Meta CAPI: 1258952279159413
- Workflow ativado em producao desde 14/05/2026 — proxima meta: 50 eventos LeadQualificado em 30 dias
