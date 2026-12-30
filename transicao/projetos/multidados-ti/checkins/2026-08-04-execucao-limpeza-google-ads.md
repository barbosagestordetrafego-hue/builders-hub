
> ← [[multidados-ti|Multidados TI]] · [[HOME]] · [[ROI-Wolves/INDEX|ROI Wolves]]

# Auditoria completa + Execução de limpeza — Google Ads (04/08/2026)

**Executor:** Vitor Barbosa (via Claude Code + Google Ads API v22)
**Conta:** Multidados TI — 219-265-6068 (`2192656068`)
**Período analisado:** 05/07 a 03/08/2026 (comparativo: 05/06 a 04/07/2026)
**Fontes cruzadas:** Google Ads API · Growth Pack · Planilha de backup de leads

---

## 1. Diagnóstico — os 3 achados estruturais

### 🔴 Achado 1 — Saldo do orçamento da conta perto do fim

A conta **não é pré-paga** — opera com faturamento mensal e budget order aprovado.

```
Limite aprovado (ajustado) ......... R$ 72.040,95
Já servido ......................... R$ 69.129,97
SALDO RESTANTE ..................... R$  2.910,98
```

Pace de 30 dias antes da limpeza: R$ 145,94/dia → esgotamento ~24/08/2026.
Depois da limpeza (gasto esperado R$ 100–120/dia) → esgotamento **~28/08 a 01/09/2026**.

⚠️ **Confirmar no painel** (Faturamento → Orçamentos). Renovação de contrato é ago/set — conta parando nesse intervalo é o pior cenário possível.

### 🔴 Achado 2 — Só 0,3% do orçamento vai para o ICP

As 6 keywords de incorporadora (`crm para incorporadoras`, `software incorporadora`, `sistema para incorporadoras`, `CRM para construtoras`, `sistema para incorporadora`, `erp construção civil`) somaram **R$ 12,42 de R$ 4.378,10** em 30 dias.

Causa estrutural: o volume de busca do ICP no Brasil é minúsculo. Referência AnswerThePublic (`docs/pesquisa-keywords-answerthepublic-jun26.md`): `crm incorporadora` = 70 buscas/mês, `crm para construtora` = 50, `software para incorporadoras` = 50. **Mercado total ≈ 200–300 buscas/mês.** Isso comporta R$ 40–60/dia em Search, não R$ 200.

### 🔴 Achado 3 — 67% do custo rastreável compra intenção incompatível

Classificação dos R$ 2.584,70 mapeados em termos de pesquisa (30 dias):

| Balde de intenção | Custo | % | Conv | Vira cliente? |
|---|---:|---:|---:|:--:|
| Marca de concorrente/ferramenta | R$ 597,14 | 23,1% | 5,0 | Não |
| Suporte do WhatsApp (usuário do app) | R$ 540,90 | 20,9% | 3,0 | Não |
| Marca própria (legítimo) | R$ 542,40 | 21,0% | 4,0 | Sim |
| "Indique e ganhe" / ganhar dinheiro | R$ 269,26 | 10,4% | 3,0 | Não |
| Busca por versão grátis | R$ 194,88 | 7,5% | 0,0 | Não |
| Informacional ("o que é CRM") | R$ 75,65 | 2,9% | 2,0 | Não |
| Planilha de Excel grátis | R$ 46,38 | 1,8% | 1,0 | Não |
| Imobiliária/corretor | R$ 16,68 | 0,6% | 0,0 | Não |
| **Potencialmente relevante** | **R$ 301,42** | **11,7%** | 4,0 | Talvez |

**Desperdício total: R$ 1.740,89/mês.** Só R$ 301,42 (11,7%) foi para busca comercial relevante que não é a própria marca.

Desperdício por campanha: Pós-Venda 96% · ERP/CRM 86% · Indicações 100% · Pré-Venda 56% · Institucional 0%.

---

## 2. Vínculo Growth Pack × Backup de leads × Google Ads

### Funil real 2026 (Growth Pack)

| Mês | Investimento | Leads | CPL | MQLs | Lead→MQL | SQLs | Vendas |
|---|---:|---:|---:|---:|:--:|---:|---:|
| Jan | R$ 5.016,09 | 56 | R$ 89,57 | 25 | 44,6% | 6 | 1 |
| Fev | R$ 6.350,17 | 76 | R$ 83,55 | 54 | 71,1% | 14 | 1 |
| Mar | R$ 2.909,68 | 10 | R$ 290,97 | 27 | ⚠️ inconsistente | 6 | 1 |
| Abr | R$ 2.398,90 | 35 | R$ 68,54 | 8 | 22,9% | 7 | 0 |
| Mai | R$ 4.084,72 | 25 | R$ 163,39 | 8 | 32,0% | — | 0 |
| Jun | R$ 4.372,38 | 40 | R$ 109,31 | 6 | 15,0% | 5 | 2 |
| **Jul** | **R$ 5.027,47** | **46** | **R$ 109,29** | **2** | 🔴 **4,3%** | 2 | 0 |
| Ago (1–4) | R$ 349,64 | 0 | — | — | — | — | 0 |

**MQL = Agendado, SQL = Qualificado** (confirmado 04/08): o relatório de funil da planilha bate linha a linha com o Growth Pack em junho — Marketing Multidados 40 entrada → **6 Agendados** → 5 Qualificados = Growth Pack 40 / 6 MQLs / 5 SQLs. Toda leitura de "Lead→MQL" é, na verdade, **Lead→Agendamento**.

**Julho é o pior mês da história do projeto.** Custo por agendamento: R$ 2.513,74.

⚠️ **O pico de fevereiro (54) veio de EVENTOS, não de mídia** (confirmado por Vitor, 04/08). Não usar como baseline de performance de tráfego pago.

⚠️ **A linha "Indicação" no relatório de funil é iniciativa interna da Multidados** (pessoas de dentro indicando), **não campanha de mídia** — não contabilizar como resultado de anúncio. Não confundir com a campanha `[V4] [Search] Indicações`, pausada em 04/08, que era um anúncio comprando `indique e ganhe`.

⚠️ **Março está quebrado** no Growth Pack (10 leads / 27 MQLs — impossível). Corrigir antes de usar em relatório de renovação.

### Onde as 41 conversões de julho foram parar

| Ação de conversão | Qtd | Chega ao CRM? | O que é de fato |
|---|---:|:--:|---|
| `Lead form - Submit` (form nativo do Google) | **16** | ❌ | 🔴 **Conversão falsa** — ver análise abaixo |
| `Enviar formulário de lead` (LP → n8n → LeadLinks) | 11 | ✅ | Lead real |
| `GA4 whatsapp_conversion` (clique rodapé) | **12** | ❌ | Contato sem registro |
| `Lead Qualificado - Offline` (GCLID) | 1 | ✅ | — |
| `Agendamento - Offline` (GCLID) | 1 | ✅ | — |

> 🚨 **Só 11 das 41 conversões de julho (27%) são lead real que entrou no CRM.**

### 🔴 Correção de hipótese (04/08) — o formulário nativo não são leads perdidos, são conversões falsas

Baixados via API (`lead_form_submission_data`, retenção de 30 dias — 20 dos 27 registros de 2026 ainda disponíveis). CSV em `campanhas/leads-formulario-nativo-google-ads-04ago2026.csv`.

| Indicador de qualidade | Resultado |
|---|---|
| E-mail corporativo (domínio próprio) | **0 de 20 (0%)** — todos gmail/hotmail/icloud |
| Incorporadora ou construtora | **0 de 20** |
| Campo "empresa" inválido | 8 de 20 (o próprio nome, o próprio e-mail, ou "Venda"/"Nene"/"jose") |

Exemplos literais: `Kauany / Markerting LTDA` · `Hernando Cavalcante / htutulio@gmail.com` · `WHITERRR Rb / Nene` · `JC Uniformes` · `Hellen Reis Calçados` · `Armazém Paraíba` · `Beatriz / Vivo`.

**Causa:** o formulário nativo autopreenche com os dados da conta Google — fricção quase zero, então clique de curiosidade vira "conversão".

**Consequência grave:** com as campanhas em **Maximizar Conversões**, essas 27 conversões falsas de 2026 (abr 1 · mai 6 · jun 2 · **jul 16** · ago 2) estão **ensinando o algoritmo a buscar mais gente igual**. Distribuição de julho: Pré-Venda 8 · Pós-Venda 4 · ERP/CRM 2 · Indicações 2.

**Isso reclassifica o CPA da Pré-Venda.** Ela aparecia com o melhor CPA de Search (R$ 106), mas 8 das 9 conversões de julho vinham do formulário nativo. Não era a melhor campanha — era a mais poluída. Reforça a decisão de pausar `funil de vendas` e `crm para b2b`.

**Ação:** remover o asset de lead form (`88338975047` e `363534802958`) das 5 campanhas ativas.

### ✅ O que efetivamente chega ao CRM (confirmado por Vitor, 04/08)

A automação LeadLinks (LP → n8n → contato + empresa + negociação) **funciona** — os leads da planilha de backup entram na LeadLinks normalmente. Os dois canais que **não** chegam são o formulário nativo do Google Ads e o clique no WhatsApp do rodapé.

### Mapa de IDs de campanha (planilha de backup → campanha real)

| ID na planilha | Campanha | Status |
|---|---|:--:|
| `23819388625` | [V4] [PMAX] Geração de Demanda | Pausada |
| `23851223986` | [V4] [SEARCH] [FUNDO] ERP/CRM — Incorporadoras | Ativa |
| `23895566844` | [V4] [SEARCH] [FUNDO] Pós-Venda — Atendimento | Ativa |
| `23655408914` | [V4] [SEARCH] [Institucional] Multidados | Ativa |
| `23713695042` | [V4] [SEARCH] [FUNDO] Pré-Venda — Processo Comercial | Ativa |
| `23835943342` | [Video] [In-stream pulável] | Pausada |
| `pmax_crm` | [V4] [Pmax] [Validado] [CRM] [21.05] (`23465589350`) | Ativa |

### Auditoria da planilha de backup (registro de 28/07)

```
TotalLeads: 20 │ Qualificados: 7 │ Borderline: 2 │ Desqualificados: 11
Motivo: porte_pequeno = 11 (100% dos desqualificados)
PercDecisor: 0%   ← nenhum lead é decisor
CargoVazio: 20/20  SegmentoVazio: 20/20   ← campos nunca chegam no webhook
EmailsDuplicados: 1
```

⚠️ **Coluna Data quebrada** — `#ERROR!` em ~95% das linhas. Só 2 registros com data válida (29/07 e 02/08). Impossível medir SLA de atendimento.

---

## 3. Execução — o que foi alterado na conta (04/08/2026)

Rodado via Google Ads API v22, com `validateOnly=true` antes (passou nas 3) e execução confirmada por query de verificação.

| Operação | Resultado | Economia/mês |
|---|:--:|---:|
| Pausar `funil de vendas` [Ampla, IQ **1**] — Pré-Venda / [Problema] Processo Comercial | ✅ PAUSED | R$ 493 |
| Pausar `crm para b2b` [Ampla] — Pré-Venda / [Problema] Processo Comercial | ✅ PAUSED | R$ 359 |
| Pausar `crm imobiliário gratuito` [Ampla] — ERP/CRM / 01 - [Solução] CRM Incorporadoras | ✅ PAUSED | R$ 65 |
| Pausar campanha `[V4] [Search] Indicações` (`23874808045`) | ✅ PAUSED | R$ 306 |
| Adicionar 9 negativas na lista de nível de conta (`12088740057`) | ✅ 12 → 21 termos | R$ 541 |
| **Total** | | **R$ 1.764** |

### Negativas adicionadas (nível de conta — valem para todas as campanhas, inclusive PMax)

```
suporte whatsapp                    [Ampla]
suporte zap                         [Ampla]
central do whatsapp                 [Frase]
central de atendimento whatsapp     [Frase]
central de ajuda whatsapp           [Frase]
ajuda whatsapp                      [Frase]
sac whatsapp                        [Frase]
fale conosco whatsapp               [Frase]
whatsapp fale conosco               [Frase]
```

**Decisão técnica registrada:** os termos com "central" usam correspondência de **frase**, não ampla. Negativa ampla `central whatsapp` bloquearia também a keyword paga `central atendimento whatsapp` (R$ 603 / 5 conv). Com frase, o lixo é bloqueado e a keyword sobrevive.

### ↩️ Rollback

Trocar `PAUSED` por `ENABLED` nos resource names:

```
customers/2192656068/adGroupCriteria/196143415359~471131242     ← funil de vendas
customers/2192656068/adGroupCriteria/196143415359~716194008656  ← crm para b2b
customers/2192656068/adGroupCriteria/197987512513~775629013655  ← crm imobiliário gratuito
customers/2192656068/campaigns/23874808045                      ← campanha Indicações
```

Negativas: remover em Ferramentas → Configurações da conta → Palavras-chave negativas da conta (shared set `12088740057`).

Script usado: `mutate.py` (scratchpad da sessão, não versionado). Consultas GAQL reproduzíveis com as credenciais do `.env`.

### 🔴 Consequência conhecida — Pré-Venda ficou sem volume

A campanha `Pré-Venda — Processo Comercial` gastou R$ 958 em 30 dias, dos quais R$ 852 (**89%**) vinham das duas keywords amplas pausadas. Sobrou ativo apenas `organizar processo comercial` (R$ 54/mês) e `pre venda` (0 impressões).

**É intencional** — era o tráfego mais desalinhado da conta e a keyword com IQ 1 derrubava o Ad Rank da campanha inteira. Mas a campanha virou casca vazia e precisa de keywords de ICP ou deve ser desativada.

### Itens deixados fora do escopo (deliberadamente)

| Item | Situação | Recomendação |
|---|---|---|
| `crm imobiliário gratuito` [Exata] × 3 grupos | Ativa | Pausar — falha nos dois critérios de ICP ("gratuito" + "imobiliário") |
| `funil de vendas` [Ampla] em `CRM - Vantagens` | Ativa, campanha pausada desde 2023 | Inofensiva |
| Duplicação da mesma keyword em 3 grupos da ERP/CRM | Estrutural | Entra na reestruturação |

---

## 4. Estado da conta depois da execução

| Campanha | Tipo | Orçamento/dia |
|---|:--|---:|
| [V4] [Pmax] [Validado] [CRM] [21.05] | PMax | R$ 30,50 |
| [V4] [SEARCH] [FUNDO] Pós-Venda — Atendimento | Search | R$ 30,41 |
| [V4] [SEARCH] [Institucional] Multidados | Search | R$ 25,67 |
| [V4] [SEARCH] [FUNDO] ERP/CRM — Incorporadoras | Search | R$ 25,40 |
| [V4] [SEARCH] [FUNDO] Pré-Venda — Processo Comercial | Search | R$ 20,51 ⚠️ sem keywords |
| **Total configurado** | | **R$ 132,49/dia** (R$ 3.974,70/mês) |

⚠️ Contra R$ 200/dia aprovados pelo cliente → gap de **R$ 67,51/dia = R$ 2.025/mês não investidos**.

### Performance de referência por campanha (30 dias, pré-limpeza)

| Campanha | Custo | Conv | CPA | IS | Perda Orç. | Perda Rank |
|---|---:|---:|---:|---:|---:|---:|
| ERP/CRM — Incorporadoras | R$ 1.079 | 7,0 | R$ 154 | 10,0% | 10,5% | 🔴 83,4% |
| Pré-Venda — Processo Com. | R$ 958 | 9,0 | R$ 106 | 10,0% | 🔴 46,8% | 51,3% |
| Pós-Venda — Atendimento | R$ 711 | 7,0 | R$ 102 | 11,5% | 19,8% | 68,7% |
| Institucional Multidados | R$ 533 | 4,0 | R$ 133 | ✅ 92,2% | 0,3% | 7,5% |
| YouTube Captação Incorp | R$ 459 | 0,0 | — | — | — | — |
| Search Indicações | R$ 347 | 4,0 | R$ 87 | 25,2% | 🔴 50,8% | 24,0% |
| PMax Validado CRM | R$ 292 | 6,0 | ✅ **R$ 49** | 10,0% | 2,3% | 90,0% |

**Perda predominante é por Ad Rank, não por orçamento.** As campanhas de produto aparecem em ~10% dos leilões elegíveis.

### Achados de auditoria estrutural

- 🔴 A campanha **Pós-Venda — Atendimento não tem nenhuma negativa** configurada — é justamente a de 96% de desperdício. As campanhas antigas de Timesheet/Service Desk (pausadas desde 2023) têm 134 negativas cada.
- 🔴 **41% das conversões vêm do formulário nativo do Google Ads** (`Lead form - Submit`), que não passa pela LP nem pelo n8n.
- ⚠️ Mobile = 86% das conversões (32 de 37). Tablet = R$ 156,63, zero conversão.
- ⚠️ Quinta-feira: R$ 765,08 gastos → 1 conversão. Pior dia da semana.
- ⚠️ RSAs dos grupos 01/02 da ERP/CRM usam "CRM Imobiliário" 2× e 6 títulos em caixa baixa. R$ 243 gastos, 1 conversão.
- ⚠️ RSA do grupo [Solução] CRM Pré-Venda tem força **POOR** com copy institucional em grupo de solução. 99 impressões, 0 conversões.
- ⚠️ Anúncios institucionais dizem **"38 anos"**; o posicionamento comercial usa **40 anos**.
- ✅ Correção de meta de 29/07 **confirmada funcionando**: `whatsapp_conversion` parou de contar como principal a partir de 27/07.
- ✅ Automação offline via GCLID gerando dado real (1 Qualificado + 1 Agendamento em julho).

---

## 5. Monitoramento — próximos 7 dias

| Quando | O que olhar | Normal esperado |
|---|---|---|
| 05/08 | Checkpoint Growth Pack — Lead→MQL pós-correção de 29/07 | Baseline jul = 4,3%. Acima de 15% já é sinal |
| Dias 1–3 | Gasto diário total | Cai para ~R$ 100–120/dia — **esperado** |
| Dias 1–7 | Coluna "Conversões" do Google Ads | **Vai cair.** Reaprendizagem da meta + volume junk removido |
| 11/08 | Termos de pesquisa | Confirmar que a família "suporte/central do whatsapp" sumiu |
| 11/08 | Keyword `central atendimento whatsapp` | Deve continuar viva. Se zerou, a negativa de frase pegou demais |

**Não julgar resultado pela coluna Conversões nas próximas 2 semanas.** Ela piora por design. A régua válida é o Growth Pack, que vem do CRM.
