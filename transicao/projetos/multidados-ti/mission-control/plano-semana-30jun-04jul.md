> ← [[multidados-ti|Multidados TI]] · [[HOME]] · [[ROI-Wolves/INDEX|ROI Wolves]]

# Plano de Ação — Semana 30/06 a 04/07/2026

**Status:** Q2 fechando (29/06), Q3 abre com urgência renovação (ago/set). Foco: aumentar volume de leads + consolidar tracking + validar Meta como segundo canal.

**Meta da semana:** 
- 🔴 **CRÍTICO:** Recuperar ~R$150/dia em budget desperdiçado (keywords genéricas + Display)
- 🟡 **ALTO:** Publicar GTM + testar tracking (fechar loop GA4→RD)
- 🟢 **MÉDIO:** Subir Customer Match 551 incorporadoras + ativar RD→Meta

---

## SEGUNDA 30/06 — Diagnóstico + Pausas

### 1️⃣ Verificar Saldo e Investimento Aprovado
- [ ] Confirmar saldo de campanhas (Neto/Adair)
- [ ] Validar que R$6.000–6.300/mês está sendo utilizado (~R$200/dia)
- [ ] **Nota:** Estava em R$130/dia por insegurança — investir o aprovado

### 2️⃣ URGENTE — Pausar Keywords Gastas (Recuperar ~R$150/dia)

**Essas keywords vazam orçamento SEM converter — pausar HOJE:**

| Keyword | Problema | Ação | Impacto |
|---------|----------|------|--------|
| `"automação atendimento whatsapp"` | CPC R$47,27 / R$94/dia em 1 dia / genérico | Pausar | +R$94/dia |
| `"gestão de pipeline de vendas"` | CPC R$58,70 / genérico sem segmento | Pausar | +R$58/dia |
| `"crm ia"` | CPC R$33 / 0 conversão | Pausar | +R$15/dia |
| `"CRM para imobiliária"` | Público errado (imobiliária ≠ incorporadora) | Pausar | +R$10/dia |

**Onde fazer:** Google Ads → cada campanha Search → pausar esses Ad Groups ou keywords dentro deles

**Resultado esperado:** ~R$177/dia recuperado → realocado para Search de incorporadora + PMAX

---

### 3️⃣ URGENTE — Reativar Keyword Boa (CPL R$29)

**Essa keyword foi pausada incorretamente — é a MELHOR da conta:**

| Keyword | Status | Ação | Por quê |
|---------|--------|------|---------|
| `"crm para atendimento ao cliente"` | PAUSED em múltiplos grupos | Reativar em TODOS os grupos | CPL histórico R$29 (3x melhor que média R$147) |

**Onde fazer:** Google Ads → procurar por "crm para atendimento" → reativar em cada campanha/grupo

**Resultado esperado:** +3–5 leads/semana com CPL R$29 (validado)

---

### 4️⃣ Desligar Display (Gasto sem Conversão)

**Display está desperdiçando ~R$57/semana com 0 conversões:**

- [ ] Ir em cada campanha Search
- [ ] Configurações → Redes → DESMARCAR "Rede de Display"
- [ ] Salvar
- [ ] Verificar se "Rede de pesquisa" fica marcado (o que quer)

**Resultado esperado:** ~R$8–10/dia convertido para Search

---

### 5️⃣ Investigar PMAX (Era Melhor Canal em Mai)

**PMAX com R$0 de spend 2 semanas seguidas — era R$22/conversão em mai:**

- [ ] Abrir campanha PMAX na conta
- [ ] Verificar: criativos reprovados? Conversão não está configurada? Público muito restritivo?
- [ ] Se conversão não está configurada → adicionar evento "generate_lead" (quando LP nova gerar leads)
- [ ] Se criativos reprovados → Ver Google Ads Editor e reaprovar manualmente
- [ ] Aumentar budget para R$20–30/dia e testar

**Nota:** Neto teve experiência ruim no passado ("muito aberto"). Se reativa, avisar: "Vamos testar com exclusões e criativo focado em incorporadora, não genérico".

**Resultado esperado:** Validar se Meta é 2º canal ou PMAX volta a rodar

---

## TERÇA 01/07 — Tracking + Monitoramento

### 1️⃣ URGENTE — Publicar GTM (Tags Criadas mas Não Ativas)

**As 3 tags novas estão criadas no GTM-TSQJZG66 mas não publicadas na LP ao vivo:**

- [ ] Abrir Google Tag Manager → GTM-TSQJZG66
- [ ] Clicar "Enviar" (botão vermelho, top direito)
- [ ] Confirmar em "Versão publicada" que tem data de hoje (01/07)

**Tags que vão publicar:**
1. `[MDTI] Conversoes` — captura formulário AJAX → `mdti_form_submit` + `fbq Lead`
2. `[GA4] Event — generate_lead` — dispara evento generate_lead em GA4 (G-GVCB1HF70R no RD Station)
3. Outras tags Meta de base (ViewContent, PageView)

**Resultado esperado:** Tracking completo LP nova → GA4 centralizado → RD Station

---

### 2️⃣ Testar GTM com Preview

Depois de publicar:

- [ ] Abrir GTM → clicar Preview (botão ao lado de Enviar)
- [ ] Acessar lp.multidadosti.com.br em nova aba
- [ ] Preencher o formulário completamente
- [ ] Voltar à aba GTM Preview e procurar por `mdti_form_submit` no histórico de eventos

**Se ver `mdti_form_submit`:** ✅ tracking funcionando
**Se não ver:** debugar qual tag disparou errado (checklist no CLAUDE.md)

---

### 3️⃣ Confirmar GA4 Recebeu Evento

- [ ] Abrir GA4 (propriedade G-GVCB1HF70R — RD Station)
- [ ] Ir em Tempo Real → Eventos
- [ ] Procurar por `generate_lead` ou `mdti_form_submit`
- [ ] Se estiver lá: ✅ closing the loop GA4→RD

**Nota:** pode levar 10–30min para aparecer

---

### 4️⃣ Monitorar Alterações do Dia Anterior

- [ ] Verificar se keywords pausadas deixaram de gastar (relatório de hoje vs ontem)
- [ ] Verificar se Display foi desligado em todas as campanhas
- [ ] Monitorar se CRM para atendimento ao cliente está gerando cliques novamente

---

## QUARTA 02/07 — Integrações + Públicos Meta

### 1️⃣ CRÍTICO — Subir Customer Match Google (551 Incorporadoras)

**Arquivo pronto:** `/Downloads/multidados_customer_match_google.csv`

Passo a passo:
- [ ] Abrir Google Ads → Ferramentas (menu esquerdo)
- [ ] Público-alvo
- [ ] Clientes (Customer Match)
- [ ] Clique "+ Cliente combinator" ou "+ Nova lista de clientes"
- [ ] Tipo: "Número de telefone"
- [ ] Upload → Selecionar `multidados_customer_match_google.csv`
- [ ] Nome lista: `[MDTI] Incorporadoras SP+RJ — 17jun (551)`
- [ ] Salvar

**Arquivo esperado:** 551 linhas (incorporadoras/construtoras com telefone E.164: +55...)

**Resultado esperado:** Lookalike automático de 551 empresas de alto potencial

---

### 2️⃣ CRÍTICO — Ativar Integração RD Station → Meta

**RD Station tem integração nativa com Meta para passar MQL/SQL como conversão offline (Gustavo Santana validou em bench):**

- [ ] Entrar em RD Station
- [ ] Ir em Integrações (ou Settings)
- [ ] Procurar por "Meta Ads" ou "Facebook Ads"
- [ ] Ativar integração
- [ ] Selecionar Ad Account ID (326853646451222 — Multidados TI)
- [ ] Definir qual evento RD = conversão Meta:
  - [ ] MQL → evento "Lead" no Meta
  - [ ] SQL → evento "Lead Qualificado" (verificar se existe)
- [ ] Salvar e testar com 1 lead

**Nota:** Isso fecha o loop. Meta vai otimizar diretamente para quem vira SQL (não só Lead).

**Resultado esperado:** CPL qualificado desce. Meta algoritmo otimiza automaticamente.

---

### 3️⃣ ALTO — Alter Conversão Meta [LP-PICEL] Lead Convertido (Pendência Manual)

**`[LP-PICEL] Lead Convertido` estava configurada como "páginas específicas" — precisa ser alterada para evento Lead do pixel:**

- [ ] Abrir Meta Ads Manager
- [ ] Ferramentas (menu esquerdo) → Eventos Manager (ou Pixels)
- [ ] Procurar por conversão `[LP-PICEL] Lead Convertido`
- [ ] Alterar de "Web Page View" → "Lead" (evento padrão pixel)
- [ ] Salvar

**Resultado esperado:** Meta passa a registrar corretamente leads da LP nova

---

### 4️⃣ MÉDIO — Criar Lookalike a Partir de Incorporadoras Apify

**Aguardou 24-48h de match desde 17/jun. Agora deve estar ready:**

- [ ] Abrir Meta Ads Manager → Públicos
- [ ] Procurar por `[LISTA] Incorporadoras SP+RJ — Apify 17jun` (ID: 120247176041660451)
- [ ] Se status = "Ready" ou "Matches": clicar nela
- [ ] Botão "Criar Lookalike Público"
- [ ] Selecionar: País "Brasil", Tamanho "1%"
- [ ] Nome: `[LOOKALIKE] Incorporadoras SP+RJ 1% — Apify`
- [ ] Criar

**Resultado esperado:** Público de ~500k pessoas similares a 116 incorporadoras → aplicar no conjunto Fundo de Conversão

---

## QUINTA 03/07 — Validação + Ajustes

### 1️⃣ Aplicar Públicos no Conjunto Fundo (Conversão)

**Campanha 2: `[MDTI] FUNDO — Conversão` deve usar:**

- [ ] Público: `[LISTA] Incorporadoras SP+RJ — Apify 17jun`
- [ ] OU Lookalike: `[LOOKALIKE] Incorporadoras SP+RJ 1%`
- [ ] Exclusões:
  - `[FUNIL-EXCL] Lead Convertido — 90D` (ID: 120247113348650451)
  - clientes ativos
  - `[FUNIL-TOPO] EXCLUIR — Contato com Marca 30D` (não precisa aqui, mas não faz mal)

Checar em Meta Ads Manager → Campanha 2 → Conjunto de Anúncios

---

### 2️⃣ Monitorar Métricas Diárias

**Criar checklist do cockpit semanal (para sexta):**

| Métrica | Segunda | Terça | Quarta | Quinta | Meta |
|---------|---------|-------|--------|--------|------|
| Google Ads spend | R$ | R$ | R$ | R$ | ~R$130/dia |
| Google leads | — | — | — | — | >5/dia |
| Meta spend | R$ | R$ | R$ | R$ | ~R$50/dia |
| Meta leads | — | — | — | — | >2/dia |
| PMAX status | Paused | Paused | Paused | Running? | R$20–30/dia |
| GTM tracking | Offline | Offline | ✅ Live | ✅ Live | Events em GA4 |
| Budget total | — | — | — | — | ~R$200/dia (R$6k/mês ÷ 30) |

---

### 3️⃣ Alertas de Pausa de Campanha

**Sexta-feira 04/07 é o dia que Neto/V4 bate saldos:**

- [ ] Confirmar com Adair se precisa de boleto extra para semana 07–13/07
- [ ] Avisá-lo se saldo estiver baixo (SE vai parar em dia útil próximo)

---

## SEXTA 04/07 — Check-in Semanal + Roadmap Próximo

### 1️⃣ Cockpit Semanal com Samuel (Coordenador)

**Apresentar:**
- [ ] Resumo de ações executadas (pausas, reativações, tracking publicado)
- [ ] Gráfico: spend Google + Meta + PMAX (se ativado)
- [ ] Leads gerados seg–qua
- [ ] MQL rate preliminar (ainda baixo em 1 semana, mas trending)
- [ ] Status de pendências (GTM live? RD→Meta ativado?)

**Validações needed from Samuel:**
- OK para ativar PMAX com R$20–30/dia?
- OK para continuar com Meta R$50/dia?
- Budget de R$200/dia está OK para puxar até segunda?

---

### 2️⃣ Roadmap Próxima Semana (07–11/07)

Se a semana 30/06–04/07 rodar bem, a próxima semana (07–11/07) foca em:

- [ ] Analisar dados da semana: keywords + públicos Meta + PMAX performance
- [ ] Escalar palavra-chave que converteu (CRM para atendimento + organizar processo comercial)
- [ ] Confirmar que RD→Meta está passando MQL (checar relatório Meta)
- [ ] Preparar briefing de criativos para Bianca (se ainda não enviado)
- [ ] Rodar Apify para BH + Curitiba + Goiânia? (crédito free reset em 16/jul, então não — esperar)

---

### 3️⃣ Preparar Próximo Check-in com Neto (~29/07)

**Coletar dados até 29/07:**
- Leads totais jun/2026 (será ~40–50 se conseguir rodar bem)
- MQL rate jun (meta >35%, conseguiu 35% em 18/jun)
- 3 SQL confirmados
- Projeção para Q3 (ago–set):
  - Volume de leads por canal
  - MQL rate por canal
  - Runway para renovação (ago/set)

**Avisar Bianca e Neto:**
- Projeção 3 meses necessária até ~ 15/07
- Dados brutos sobre ticket médio, segmento e probabilidade de close

---

## 📊 Resumo Executivo da Semana

| Objetivo | Tarefa | Impacto | Status |
|----------|--------|---------|--------|
| 🔴 Recuperar budget | Pausar 4 keywords + desligar Display | +R$170/dia | Segunda |
| 🔴 Reativar keyword boa | Reativar CRM para atendimento ao cliente | +3–5 leads/dia | Segunda |
| 🟡 Fechar tracking loop | Publicar GTM + testar + ativar RD→Meta | GA4→RD integrado | Terça |
| 🟢 Expandir targeting | Subir Customer Match 551 incorporadoras | Lookalike automático | Quarta |
| 🟢 Validar 2º canal | Investigar e reativar PMAX | Testar CPL | Terça |

---

## ⚠️ Alertas Críticos

1. **PMAX:** Se não ligar de novo ou não conseguir melhorar, recomendação vai ser: "PMAX em standby, focar em Google Search + Meta funil". Avisar Neto antecipadamente.

2. **Meta ainda fraco:** CTR 2,69% vs Google 4–6%. Qualificação via n8n + RD→Meta deve melhorar nas próximas semanas. Se não melhorar em 2 semanas, avaliar reduzir Meta para R$20/dia.

3. **Renovação ago/set:** Precisa ter dados de 60+ leads + MQL rate >35% até ~15/jul para apresentar projeção confiante. Semana 30/jun–04/jul é crítica.

4. **Boletos:** Não deixar saldo cair. Sexta-feira V4 verifica — avisar Adair com antecedência se precisar de +R$.

---

## Checklist Diário (Imprima/Cole Aqui)

```
SEGUNDA 30/06:
[ ] Pausar 4 keywords gastas
[ ] Reativar CRM para atendimento ao cliente
[ ] Desligar Display
[ ] Investigar PMAX
[ ] Confirmar saldo

TERÇA 01/07:
[ ] Publicar GTM
[ ] Testar GTM Preview
[ ] Verificar GA4 tempo real
[ ] Monitorar spend do dia anterior

QUARTA 02/07:
[ ] Subir Customer Match 551
[ ] Ativar RD→Meta integração
[ ] Alterar conversão Meta (manual)
[ ] Criar Lookalike Apify

QUINTA 03/07:
[ ] Aplicar públicos Conversão
[ ] Monitorar métricas
[ ] Conferir saldo sexta

SEXTA 04/07:
[ ] Cockpit semanal com Samuel
[ ] Roadmap próxima semana
[ ] Coletar dados para check-in Neto
[ ] Preparar projeção 3 meses
```

---

**Atualizado:** 28/06/2026 às 14h
**Próximo update:** 04/07/2026 (sexta)
