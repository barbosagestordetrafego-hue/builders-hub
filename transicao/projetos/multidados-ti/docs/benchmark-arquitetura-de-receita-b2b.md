
> ← [[multidados-ti|Multidados TI]] · [[HOME]] · [[ROI-Wolves/INDEX|ROI Wolves]]

# Benchmark: Arquitetura de Receita B2B aplicada à Multidados TI

**Metodologia-fonte:** [Arquitetura de Receita B2B — 6 Motores de Crescimento](https://winningsales.com.br/blog/arquitetura-de-receita/) (Ivan Castro, Winning Sales, out/2025).
**Data da análise:** 13/07/2026. **Base de dados:** CLAUDE.md, estrategia-comercial-v4.md, okr-quarter.md, apostas-vivas.md (dados até 29/06/2026).

Objetivo: usar o framework de Arquitetura de Receita pra confirmar (ou corrigir) o motor de GTM da Multidados, aplicar as 5 métricas críticas nos dados que já temos, e chegar em decisões concretas pra levar pra renovação de contrato (ago/set/2026).

---

## 1. Onde a Multidados está no Mapa 2×2

**Eixo Y (ACV):** ticket médio R$9-10k/mês → **R$108-120k/ano** = zona 🟡 ACV Médio/alto, na fronteira com 🟢 Alto. Mas o ticket varia muito: R$1,5k/mês (R$18k/ano, ex. MICHAEL ROCH/Patrícia, Starter 2 usuários) até R$60k+/mês (R$720k+/ano, ex. Raiane Bispo, Enterprise 10+ usuários).

**Eixo X (Complexidade):** comitê de decisão real — Dir. Comercial (pré-venda), Gerente de Relacionamento (pós-venda), Dir. Financeiro (cobrança), às vezes TI. Ciclo de venda 45-90 dias. Isso é 🟡 Complexidade Média (3-6 stakeholders, 2-4 meses) — não é venda transacional de 1 clique, mas também não é o comitê de 8-20 pessoas do enterprise puro.

**Motor indicado pelo mapa:** célula ACV Médio × Complexidade Média = **Marketing-Led + Inside Sales** (educação de mercado, demos guiadas, CS proativo). É exatamente o motor que já está rodando: Google Search gera MQL, Rosângela (SDR) qualifica em até 15min, ExactSales conduz o comercial.

**Conclusão #1:** o motor está fisicamente correto. O problema da Multidados não é "motor errado" — é execução dentro do motor certo (volume e MQL rate, não estratégia). Isso é uma boa notícia pra levar pro Neto: não precisa reinventar a abordagem, precisa apertar os parafusos.

---

## 2. Segmentação por Valor (Princípio #1 do framework) — o gap real

O mapa 2×2 pressupõe **um** ACV — mas a Multidados tem três, misturados no mesmo funil. Isso dilui o MQL rate porque a LP e as campanhas tratam um lead de 2 usuários igual a um de 10+.

| Segmento | ACV/ano | Complexidade | Motor ideal | Status atual |
|---|---|---|---|---|
| **Starter** (2-5 usuários) | R$18-36k | Baixa (1-2 pessoas) | Inside Sales Eficiente / automação | Entra no mesmo funil do resto; qualificação por nº de funcionários (≤5 = 🔴 desqualificado) já filtra, mas ainda consome mídia |
| **Mid** (6-10 usuários, a maioria) | R$36-108k | Média (3-6 pessoas) | Marketing-Led + Inside Sales | **Motor atual, correto** — mas sem segmentar mensagem/LP por este tier |
| **Enterprise** (10+ usuários, ex. Raiane Bispo) | R$120k+ | Média/Alta | Sales-Led + ABM (Apollo outbound já mira aqui) | Outbound Apollo certo (Dir. Comercial, 51-200 func.), mas tráfego pago não diferencia esse lead na LP nem no follow-up |

**Ação concreta:** a regra `funcionários ≤5 → 🔴 desqualificado` já existe no n8n — é o começo certo. Falta o passo 2: quando `EhDecisor=sim` **e** funcionários ≥10, esse lead devia ter um SLA de resposta e um script de qualificação diferente do lead Mid (que hoje trata tudo igual). Vale propor pro Neto tratar Raiane Bispo como o protótipo desse fluxo Enterprise.

---

## 3. As 5 Métricas Críticas aplicadas

| Métrica | O que os dados mostram | Diagnóstico |
|---|---|---|
| **1. CAC Payback** | 0 vendas fechadas no Q2 — não dá pra calcular ainda. Custo/SQL R$830 (18/06) é o proxy mais próximo. | **Não mensurável ainda.** Isso é o alerta mais sério do bench: sem venda fechada, a Multidados não sabe se o modelo fecha economicamente. Prioridade #1 é converter os SQLs existentes (Raiane, Energy Group) em venda registrada — não só mais leads. |
| **2. NRR** | Não rastreado (meta é churn 4-5%, não é NRR). | Fora do escopo do GT hoje — é métrica da diretoria da Multidados, não da campanha. Não forçar aqui. |
| **3. LTV:CAC** | LTV estimado: ticket R$9-10k/mês ÷ churn 4-5%/ano → lifetime ~20-25 meses → LTV ~R$180-250k. CAC ainda não fechado (ver métrica 1). | Não calculável até ter CAC real de venda fechada. Reforça a urgência da métrica 1. |
| **4. Pipeline por Fonte** | Indicação: 3→3 (100% MQL). Google Search: CTR 6-8%, MQL→SQL 87%. Prospecção ativa (ExactSales): 374→1 (<1%). Meta: histórico fraco, 0 MQL confirmado no Q2. | **Esta é a métrica que já resolve a decisão de budget.** O framework diz: "dobre em parceiros/comunidade, corte 50% do paid ads ruim." Aplicado aqui: dobrar esforço em indicação (formalizar programa — já é aposta viva sem dono definido) e Google Search; cortar/reestruturar Meta de forma definitiva (não só "pausar temporariamente" como estava em mai — decidir com dado, não com medo). |
| **5. Rule of 40** | Não aplicável — é métrica de empresa (Multidados), não da conta de mídia. | Não usar com Neto neste momento; ele quer projeção de clientes/receita, não margem EBITDA. |

**Conclusão #2:** das 5 métricas do framework, só a #4 (Pipeline por Fonte) já está pronta pra virar decisão imediata. As métricas #1 e #3 (CAC Payback, LTV:CAC) estão bloqueadas pela mesma causa raiz: **zero vendas fechadas no Q2** apesar de MQL→SQL rate excelente (83-87%). O gargalo não é geração nem qualificação — é o fechamento comercial, que está fora do controle direto do GT.

---

## 4. Armadilhas Fatais do Marketing-Led — checadas contra os dados reais

**Armadilha 1 — Desalinhamento MKT×Vendas:** Rosângela contata em até 15min (bate o benchmark do artigo, que pede <24h). ✅ Sem problema aqui.

**Armadilha 2 — Persistir em canal sem sustentação econômica:** Meta consumia ~R$3k/mês (WTP) com conversão zero — CAC efetivamente infinito. O framework diz: canal com CAC >25% do ACV → reestruturar ou substituir. Meta já passou dessa linha há meses. A decisão histórica foi "pausar temporariamente e testar novo público" (mai/2026) — o bench recomenda tratar isso como decisão definitiva até haver um teste com público/criativo genuinamente novo (o funil topo/meio/fundo do Gustavo Santana, 16/06, é essa tentativa; se não performar em jul, cortar de vez, não "testar mais um pouco").

**Armadilha 3 — Conteúdo sem valor percebido:** AnswerThePublic (23/06) mostrou volume de busca **zero** para pós-venda e cobrança — a categoria pós-venda de incorporadora não é uma dor que o mercado já sabe nomear (dark funnel do Terremoto #1). Isso é oportunidade, não problema: como pós-venda é o carro-chefe (aposta viva), thought leadership/educação de mercado (lives com parceiros, cases Even/Trisul) tem retorno assimétrico — ninguém mais está pescando aí.

---

## 5. Motores subexplorados (potencial moat)

- **Comunidade-Led:** indicação com 100% MQL rate e lives mensais já são sinais de CLG funcionando organicamente, sem estrutura. O framework trata isso como fosso competitivo (2-3 anos de vantagem, não replicável por preço). Vale formalizar — hoje é aposta viva sem plano de ativação.
- **Ecossistema-Led:** integrações técnicas com Sienge, TOTVS, UAU, Mega, Senior já existem — mas são tratadas como feature de produto, não como canal de parceria comercial. O framework sugere transformar integrador em co-vendedor (o "ELG" de verdade): esses parceiros têm acesso direto ao mesmo comitê de decisão (Dir. Financeiro, TI) que a Multidados precisa influenciar.
- **RevOps:** sinal de gap real — dados espalhados entre RD Station, ExactSales, planilha backup manual, n8n. A integração RD→Meta (conversão offline de MQL/SQL) está pendente desde 18/06 e é exatamente o tipo de "fechar o loop" que o framework chama de pré-requisito de RevOps antes de escalar mídia.

---

## 6. Recomendações de sequenciamento (o que fazer agora vs depois)

**Agora (até a renovação ago/set):**
1. Fechar pelo menos 1 venda do pipeline atual (Raiane Bispo, Energy Group) — sem isso, CAC Payback e LTV:CAC continuam invisíveis e a projeção pra Neto fica sem lastro real.
2. Decisão definitiva sobre Meta: se o funil topo/meio/fundo (Gustavo Santana) não gerar MQL em jul, cortar — não retestar de novo.
3. Ativar integração RD Station → Meta (pendente desde 18/06) — é o RevOps mínimo pra fechar o loop de otimização.

**Próximo (Q3):**
4. Formalizar programa de indicação (Comunidade-Led) — já validado, só falta estrutura.
5. Segmentar LP/mensagem por tier (Starter/Mid/Enterprise) em vez de tratar todo lead qualificado igual.

**Depois (quando o motor Mid estiver estável):**
6. Testar Ecossistema-Led com parceiros de integração (Sienge/TOTVS) como canal de indicação formal, não só feature técnica.

---

## 7. O que levar pro Neto

A mensagem central pro Neto (que quer dado e ROI, não sugestão genérica): **"o motor está certo, a execução está travada em um ponto específico — fechamento comercial, não geração de lead."** MQL→SQL de 83-87% é elite pelo benchmark do próprio framework (>80% = ✅). O gargalo real é converter os SQLs qualificados em venda registrada, o que trava as duas métricas financeiras (CAC Payback, LTV:CAC) que fundamentam qualquer projeção de renovação.
