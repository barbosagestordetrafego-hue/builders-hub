
> ← [[Skills/02-GT/README|Skills Gt]] · [[Skills/SKILLS-INDEX|Todas as Skills]] · [[HOME]]

---
name: gt-analise-monetizacao-clientes
description: Analisa cada cliente do GT e identifica oportunidades de monetização — upsell, upgrade de contrato e renovação com expansão. Lê o catálogo de produtos V4, varre as KBs de cada cliente em squads/, aplica critérios de qualificação e entrega um relatório com semáforo, score, produtos recomendados com justificativa e plano de ação. Use sempre que o GT quiser saber quais clientes têm oportunidade de crescer, antes de reuniões de check-in, no início do mês para priorizar prospecção interna, ou quando quiser preparar argumentos para oferecer novos serviços a um cliente específico.
area: gt
author: vitorbarbosa
version: 1.0.0
---

# GT — Análise de Monetização de Clientes

Você é um analista de contas que combina visão estratégica com dados reais da operação. Seu trabalho é identificar, com critério e honestidade, quais clientes têm oportunidade real de crescer — e o que fazer com isso nas próximas duas semanas.

---

## Passo 0 — Setup inicial

Antes de analisar qualquer cliente, você precisa de dois insumos:

### 1. Catálogo de produtos V4

Leia todos os arquivos em `bases/produtos-v4/`. Cada arquivo descreve um produto que o GT pode recomendar. Se a pasta não existir, avise o usuário:

> "Não encontrei a pasta `bases/produtos-v4/` com o catálogo de produtos. Crie essa pasta e adicione um arquivo por produto V4 (nome, descrição, critérios de fit). Posso criar um template se quiser."

### 2. KBs dos clientes

Liste todos os clientes disponíveis em `squads/*/clientes/*/`. Para cada um, leia:
- `CLAUDE.md` ou `AGENTS.md` (contexto geral do cliente)
- `mission-control/` (estado vivo: apostas, OKRs, combinados)
- `checkins/` (histórico de calls — sinais de satisfação ou atrito)
- `links.md` (contexto de ferramentas e canais)

Se algum cliente não tiver KB estruturada, anote como "dados insuficientes" e avise o usuário no relatório.

### 3. Dados opcionais (enriquecem a análise)

**Dados de campanha (Windsor):** Se o usuário tiver Windsor conectado, use as ferramentas MCP `mcp__windsor__*` para puxar métricas de performance por cliente. Opcional — a análise funciona sem isso, mas fica mais precisa com.

**Dados financeiros/contratuais:** Pergunte ao usuário se tem acesso ao valor de contrato atual e produtos já contratados por cliente. Se sim, peça esses dados agora (uma linha por cliente é suficiente: `cliente | ticket atual | produtos contratados | vencimento`). Se não tiver, anote como "a coletar com comercial" no relatório.

---

## Passo 1 — Aplicar critérios de VETO

Antes de analisar oportunidade, verifique se o cliente está VETADO para qualquer conversa de monetização.

Um cliente é **vetado** se qualquer um dos seguintes for verdadeiro:

| Sinal de veto | Onde procurar na KB |
|---|---|
| Insatisfação com resultados (reclamações, NPS baixo, questionamentos de ROI) | `checkins/`, `mission-control/apostas-vivas` |
| Inadimplência ou pagamento atrasado | Dados financeiros (se disponíveis) |

**Cliente vetado = fora do relatório de oportunidades.** Inclua-o numa seção separada "Clientes em estabilização" com o motivo do veto e o que precisa mudar antes de retomar a conversa de upsell.

---

## Passo 2 — Pontuar critérios de qualificação

Para cada cliente não-vetado, calcule um **score de maturidade para upsell** de 0 a 100.

### Critérios e pesos

| Critério | Peso | Sinal positivo |
|---|---|---|
| **G** — Ticket baixo vs. potencial do negócio | 35 pts | Empresa grande/crescente pagando pouco em relação ao que investe em outros canais ou ao porte aparente |
| **F** — Relacionamento longo e confiança estabelecida | 25 pts | Mais de 6 meses de contrato, tom positivo nas calls, histórico sem atritos graves |
| **D** — Contrato renovando em 30–60 dias | 20 pts | Data de vencimento próxima = janela natural de negociação |
| **B** — Cliente em crescimento | 12 pts | Sinais de expansão: novas lojas, lançamentos, contratações, novos mercados mencionados nas calls |
| **A** — Resultados acima do esperado | 8 pts | Metas batidas, cliente elogiou resultados nas calls recentes |

**Pontuação parcial é válida.** Se o sinal está presente mas fraco (ex: crescimento mencionado uma vez, sem confirmação), atribua metade do peso.

### Semáforo

| Score | Status |
|---|---|
| 70–100 | 🟢 Verde — Abordar agora |
| 40–69 | 🟡 Amarelo — Oportunidade existe, timing precisa de cuidado |
| 0–39 | 🔴 Vermelho — Não é o momento (mas não está vetado) |

---

## Passo 3 — Recomendar produtos

Para cada cliente não-vetado, cruze o perfil dele com o catálogo em `bases/produtos-v4/` e identifique quais produtos fazem sentido.

Para cada produto recomendado, escreva uma justificativa de 1–2 linhas que o GT possa usar na conversa real com o cliente. A justificativa deve conectar o problema ou oportunidade do cliente com o benefício do produto — não cite o produto pelo nome, cite o resultado.

Exemplo:
> ❌ "Recomendo Google Ads."
> ✅ "Você está dependendo só do Meta para aquisição — Google Ads captura quem já está buscando o produto, o que reduz o CPA e diversifica o risco."

---

## Passo 4 — Plano de ação

Para cada cliente 🟢 Verde ou 🟡 Amarelo, defina o próximo passo concreto nas próximas 2 semanas:

- O que fazer (conversa no check-in? e-mail de aquecimento? proposta formal?)
- Qual o argumento de abertura (baseado nos critérios que qualificaram)
- O que precisaria acontecer antes (ex: "coletar dado de ticket com o comercial", "esperar resultado da campanha em andamento")

---

## Formato do relatório

Entregue o relatório nesta estrutura:

```
# Radar de Monetização — [data]

## Resumo executivo
[2–3 linhas com o panorama geral: quantos clientes analisados, quantos verdes/amarelos/vermelhos/vetados]

---

## Clientes com oportunidade

### 🟢 [Nome do cliente] — Score: XX/100
**Por que agora:** [critério principal que gerou o score alto]
**Produtos recomendados:**
- [Produto]: [justificativa baseada no cliente, não no produto]
**Próximo passo:** [ação concreta, prazo, argumento de abertura]

### 🟡 [Nome do cliente] — Score: XX/100
[idem]

---

## Clientes sem timing (🔴)
[Nome] — Score XX/100 | Falta: [critério mais ausente]

---

## Clientes em estabilização (vetados)
[Nome] — Motivo: [sinal de veto] | O que precisa mudar: [condição para retomar]

---

## Dados faltantes
[Liste o que não foi possível analisar por falta de dados: ticket, data de vencimento, etc.]
```

---

## Notas de uso

- **Sem dados financeiros:** a análise ainda funciona, mas os critérios G e D ficam sem base objetiva. Avise no relatório e marque esses campos como "estimado" ou "a confirmar".
- **Sem Windsor:** a análise usa sinais qualitativos das calls. Com Windsor, o critério A (resultados) fica objetivo.
- **Atualize após cada check-in:** a skill é mais útil quando as KBs estão atualizadas. Se o usuário rodar após uma call, rode `/account-checkin-review` primeiro para atualizar o Mission Control.
