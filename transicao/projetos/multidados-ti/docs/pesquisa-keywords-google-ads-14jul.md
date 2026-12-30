
> ← [[multidados-ti|Multidados TI]] · [[HOME]] · [[ROI-Wolves/INDEX|ROI Wolves]]

# Análise Keywords Google Ads — Semana 07-13/07/2026 + Brief para Pesquisa no Gemini

**Responsável:** Vitor Barbosa (GT)
**Fonte:** `Palavra-chave de pesquisa (2).csv` — relatório nativo Google Ads, 07/07 a 13/07/2026
**Cruzado com:** `mission-control/combinados.md`, `mission-control/historico-checkins.md`, `docs/pesquisa-keywords-answerthepublic-jun26.md`, `CLAUDE.md` (audit 16/06, análise 19/06, bench Gustavo Santana)

---

## 1. Resumo executivo da semana

| Métrica | Valor |
|---|---|
| Investimento total | R$ 654,64 |
| Cliques totais | 94 |
| Impressões totais | 1.197 |
| Conversões | 5 |
| Custo/conversão médio | R$ 130,93 |
| Keywords com tráfego real | **11 de 98** (11%) |

O padrão de "poucas keywords concentram todo o tráfego" continua idêntico ao audit de 16/06 (na época: 17 de 100+). Isso não é um problema novo — é estrutural da conta e devia parar de ser reavaliado toda semana. Vale decidir de vez: podar as ~87 keywords zeradas ou aceitar que ficam ali como cobertura de cauda longa sem cobrar performance delas.

### As 11 keywords com tráfego

| Keyword | Match | Grupo | Cliques | Impr | CTR | CPC | Custo | Conv. | Custo/conv |
|---|---|---|---|---|---|---|---|---|---|
| **crm com integração whatsapp** | Frase | 06 - CRM Incorp. c/ WhatsApp | 11 | 168 | 6,55% | R$15,14 | R$166,53 | **2** | R$83,27 |
| central atendimento whatsapp | Frase | 05 - CRM WhatsApp (Pós-Venda) | 15 | 77 | 19,48% | R$11,05 | R$165,72 | 0 | — |
| **multidados** (marca) | Exata | Institucional | 19 | 78 | 24,36% | R$3,96 | R$75,26 | **2** | R$37,63 |
| funil de vendas | Ampla | Processo Comercial (Pré-Venda) | 10 | 241 | 4,15% | R$7,16 | R$71,64 | 0 | — |
| **crm para b2b** | Ampla | Processo Comercial (Pré-Venda) | 11 | 260 | 4,23% | R$5,97 | R$65,62 | **1** | R$65,62 |
| indique empresas e ganhe dinheiro | Frase | Indicações | 12 | 96 | 12,50% | R$3,92 | R$47,07 | 0 | — |
| multidadosti (typo) | Exata | Institucional | 9 | 45 | 20,00% | R$2,44 | R$21,96 | 0 | — |
| pre vendas | Ampla — **Pausado** | Solução CRM Pré-Venda | 3 | 72 | 4,17% | R$6,04 | R$18,11 | 0 | — |
| crm com atendimento whatsapp | Frase | 06 - CRM Incorp. c/ WhatsApp | 2 | 48 | 4,17% | R$6,40 | R$12,81 | 0 | — |
| software atendimento cliente | Frase | Sistema Atendimento (Pós-Venda) | 1 | 7 | 14,29% | R$7,22 | R$7,22 | 0 | — |
| empresa multidados ti | Exata | Institucional | 1 | 5 | 20,00% | R$2,70 | R$2,70 | 0 | — |

---

## 2. Achados cruzando com o que foi alinhado

### 2.1 Achado positivo — valida ângulo novo ainda não pesquisado
`crm com integração whatsapp` é a **melhor keyword da semana** (18,18% taxa de conversão, CPL R$83). Isso confirma na prática o que a `docs/concorrentes/cv-crm.md` já apontava: CV CRM não tem WhatsApp nativo bem resolvido, e é um ângulo de diferenciação real. **Esse tema nunca foi pesquisado no AnswerThePublic de 23/06** — os 5 seeds daquela rodada foram CRM Incorporadora, Pós-venda Incorporadora, Software para Incorporadoras, CRM Construtora, Cobrança Imobiliária. WhatsApp/atendimento é um buraco na pesquisa de campo semântico.

### 2.2 Achado de alerta — mesma família de keyword, resultado oposto
`central atendimento whatsapp` (mesmo grupo temático, ad group vizinho "05 - CRM WhatsApp") teve CTR altíssimo (19,48% — maior da semana) mas **zero conversão em 15 cliques, R$165,72 queimados**. Isso é quase metade do padrão do alerta de 19/06 (`"automação atendimento whatsapp"` R$94,54/dia). Hipótese: quem busca "central de atendimento" está procurando uma central/call center genérica, não um CRM para incorporadora — mesmo problema de intenção que já apareceu com "sistema imobiliário" vs "imobiliária" (PAA confundindo público). Precisa validar isso na pesquisa do Gemini (ver seção 3).

### 2.3 Contradição a resolver com Vitor
A campanha `[V4] [Search] Indicações` gerou **R$47,07 em custo, 96 impressões, 12 cliques, 0 conversões** nesta semana via `"indique empresas e ganhe dinheiro"`.

Isso contradiz diretamente o combinado de 19/06/2026 (`historico-checkins.md`): *"pausar campanhas `[V4] [Search] Indicações` e `[Search] Chatbot Incorp` — 0 impressões confirmado em nova estrutura — urgente"*. O próprio `combinados.md` já registra essa lacuna na seção "Status de execução — Plano semana 30/06-04/07": *"nenhum arquivo posterior a 28/06 confirma o que foi de fato executado"*. Este relatório é a confirmação de que a campanha **não foi pausada** (ou foi reativada sem registro). Adicionei isso como pendência abaixo.

### 2.4 Consistente com problemas antigos, sem solução ainda
- `funil de vendas` (ampla) — o próprio Google já marcou como "Limitado, baixa qualidade". R$71,64 sem nenhuma conversão em 241 impressões. Mesmo padrão de termo genérico demais (como "crm ia", "gestão de pipeline de vendas" pausados em 16-19/06).
- `multidadosti` (typo da marca) — segue com 0 conversões nesta semana (histórico: R$139 zerado em 16/06). Continua sendo dinheiro de marca que não converte, só a variante correta ("multidados" exata) está convertendo.
- `pre vendas` (ampla) aparece como **Pausado** no relatório mas registrou 3 cliques e R$18,11 de custo na janela — investigar se é atraso de sincronização do relatório ou se a keyword só foi pausada no meio da semana.

---

## 3. Brief pronto para pesquisa no Gemini

Copie o bloco abaixo e cole no Gemini (Deep Research ou chat normal). Ele combina os **seeds pendentes do AnswerThePublic de 23/06** (nunca pesquisados) com os **seeds novos que este relatório revelou** (tema WhatsApp/atendimento).

```text
Pesquisa de palavras-chave para Google Ads — Multidados TI (CRM B2B modular para
incorporadoras e construtoras, Brasil).

CONTEXTO:
- ICP: incorporadoras e construtoras médio porte (R$4-40M faturamento). Decisores:
  Diretor Comercial, Diretor Financeiro, Gerente de Relacionamento.
- Confusão recorrente do mercado: "incorporadora" é frequentemente confundido com
  "imobiliária" nas buscas — precisa distinguir claramente.
- Concorrentes diretos: CV CRM (líder, sem WhatsApp nativo robusto, sem cobrança
  nativa, sem SPC/Serasa, sem Reclame Aqui auto-ticket), Hypnobox (parceria Senior
  ERP, foco só incorporadoras/construtoras), ANAPRO (comprada pelo CV CRM em 2025),
  Seos Force.
- Diferenciais únicos da Multidados: jornada completa lead→cobrança numa plataforma,
  integração WhatsApp nativa, Reclame Aqui auto-ticket, integrações Sienge/TOTVS/UAU/
  Mega/Senior/SPC-Serasa, 40 anos de mercado, cases em bolsa (Even, Trisul).

ACHADO DESTA SEMANA (dados reais de conta, 07-13/07/2026):
- "crm com integração whatsapp" (frase): CTR 6,55%, CPC R$15,14, 2 conversões em
  11 cliques (18% taxa de conversão) — melhor keyword da semana.
- "central atendimento whatsapp" (frase): CTR 19,48% (atrai muito clique) mas 0
  conversões em 15 cliques, R$165 gastos — suspeita de intenção genérica (call
  center/atendimento ao cliente qualquer, não CRM de incorporadora).

TAREFA — pesquisar volume de busca mensal (Brasil), CPC estimado e intenção
(People Also Ask + prompts de comparação em IA) para os seguintes seeds:

Grupo A — Tema WhatsApp/Atendimento (nunca pesquisado antes, prioridade alta
por causa do achado acima):
1. crm com whatsapp integrado
2. central de atendimento whatsapp
3. atendimento ao cliente via whatsapp para incorporadora
4. crm pós-venda whatsapp
5. software de atendimento whatsapp empresarial

Grupo B — Seeds pendentes da rodada anterior (definidos em 23/06, nunca
pesquisados por falta de créditos):
6. portal do cliente incorporadora
7. sistema pós-venda imobiliário
8. integração CRM ERP
9. CRM Sienge
10. alternativa CV CRM

Grupo C — Concorrência adicional (Hypnobox mapeado em 23/06, ainda sem
pesquisa de keyword de "alternativa"):
11. alternativa hypnobox
12. hypnobox vs multidados (ou combinação equivalente de comparação)

Para cada seed, retorne:
1) Volume de busca mensal estimado (Brasil) e CPC médio
2) Estágio de funil (topo/meio/fundo) baseado na intenção
3) Variantes de long-tail relevantes encontradas
4) People Also Ask / prompts de IA (GPT/Gemini) associados — sinalizar se a
   intenção é genérica (atendimento/call center qualquer) ou específica de
   CRM para incorporadora/construtora
5) Negativas recomendadas (termos que aparecem mas não são o ICP)

REGRAS: PT-BR; responda em tabela por seed; se não houver dado de volume,
diga explicitamente "sem dado" em vez de estimar.
```

**Onde salvar o output:** `docs/pesquisa-keywords-gemini-jul26.md` (mesma pasta, seguindo o padrão do documento AnswerThePublic).

---

## 4. Pendências geradas por esta análise

- [ ] **Vitor** confirmar no Google Ads se a campanha `[V4] [Search] Indicações` está de fato pausada — o relatório 07-13/07 mostra R$47,07 gastos e 96 impressões via `"indique empresas e ganhe dinheiro"`, contradizendo o combinado de 19/06 de pausar por 0 impressões | **urgente**
- [ ] **Vitor** pausar ou negativar `"funil de vendas"` (ampla) — o próprio Google já sinalizou "baixa qualidade"; R$71,64 sem conversão | **essa semana**
- [ ] **Vitor** revisar landing page / copy do ad group "05 - [Solução] CRM WhatsApp" — `"central atendimento whatsapp"` tem CTR alto mas 0 conversão; suspeita de atrair intenção de central de atendimento genérica em vez de CRM para incorporadora | **essa semana**
- [ ] **Vitor** confirmar se `"pre vendas"` (ampla) foi pausada no meio da semana 07-13/07 ou se há atraso de sincronização no relatório — keyword aparece Pausada mas registrou custo na janela | **[A CONFIRMAR]**
- [ ] **Vitor** rodar o brief da seção 3 no Gemini e colar o output em `docs/pesquisa-keywords-gemini-jul26.md` | **próximo passo**
- [ ] **Vitor** decidir critério de poda para as ~87 keywords sem tráfego (pausar de vez vs manter como cauda longa) — decisão recorrente que não avança desde 16/06 | **[A CONFIRMAR]**

---

**Última atualização:** 14-07-2026.
