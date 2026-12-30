# MQL/SQL — Julho/2026 (Conectenvios)

Processado em 05/08/2026 a partir de 2 planilhas enviadas pelo cliente/time interno.

## ⚠️ Cobertura de dados (leia antes de usar no Growth Pack)

| Planilha | Período coberto | Cobertura de julho |
|---|---|---|
| Envios (Sistema/Varejo) | 01/07 a 31/07/2026 (5 semanas) | ✅ Mês completo |
| Pontos (negociações) | 01/07 a 21/07/2026 | 3 primeiras semanas — falta 22/07 a 31/07 |

Sistema/Varejo agora está completo (recebi as 5 semanas). Pontos ainda falta a última semana (22–31/07) — se tiver esse export, me manda que eu completo também.

---

## 1. Sistema/Varejo (planilha de Envios) — MÊS COMPLETO

**Arquivo:** `sistema-varejo-mql-sql-julho.csv` (80 linhas, 5 semanas consolidadas, ordenado por data de cadastro)
**Critério aplicado** (baseado na jornada real documentada em `checkins/Jornada de cliente SISTEMA.md` e no `CLAUDE.md` do cliente):
- **MQL = 1** para toda linha — é cadastro completo na plataforma (já passou pela fricção do formulário, e-mail válido, CNPJ/negócio implícito)
- **SQL = 1** quando `Faturamento > 0` OU `Envios > 0` — ou seja, saiu do cadastro e efetivamente gerou etiqueta/pagou (mesmo critério usado no breakdown "Ativo" do OKR)

| Métrica | Valor (julho completo) |
|---|---|
| Cadastros (linhas) | 80 |
| MQL | 80 |
| SQL (Ativo — faturou/enviou) | 5 |
| Taxa MQL→SQL | 6,25% |

### Breakdown por semana

| Semana | Período aprox. | Cadastros | MQL | SQL |
|---|---|---|---|---|
| 1ª semana | 01–03/07 | 15 | 15 | 2 |
| 2ª semana | 05–11/07 | 16 | 16 | 2 |
| 3ª semana | 12–18/07 | 23 | 23 | 0 |
| 4ª semana | 19–25/07 | 14 | 14 | 1 |
| 5ª semana | 27–31/07 | 12 | 12 | 0 |
| **Total** | — | **80** | **80** | **5** |

### Os 5 SQL de julho (quem faturou/enviou)

| Nome | Cadastro | Faturamento | Envios |
|---|---|---|---|
| Soraia Leal Nery | 01/07 | R$ 33,03 | 1 |
| Marco Tulio Souza Braga | 02/07 | R$ 36,82 | 1 |
| Thiago Teofilo | 08/07 | R$ 87,43 | 2 |
| Maurício de Souza Rocha | 10/07 | R$ 22,10 | 1 |
| Charlene Araujo Osakada | 19/07 | R$ 28,57 | 1 |

75 dos 80 cadastros (94%) seguem em **Boas-Vindas**, sem nenhum envio — reforça o root cause já mapeado no `okr-quarter.md`: fricção de cadastro + integrações faltantes (NuvemShop) travando a ativação. A 3ª semana (12–18/07, 23 cadastros) teve zero conversão — pior semana do mês em ativação.

---

## 2. Pontos (negociações — export Pipefy)

**Arquivo:** `pontos-mql-sql-julho.csv`
**Critério aplicado** (baseado na jornada real documentada em `checkins/Jornada de cliente Pontos.md`):
- **MQL = 1** para toda linha — são negociações abertas a partir de lead de marketing (form fast-034/025), já qualificadas o suficiente para entrar no funil comercial
- **SQL = 1** quando `Fase atual == "Ganho"` — fechou contrato e virou ponto ativo

| Métrica | Valor (01–21/07) |
|---|---|
| Negociações (linhas) | 50 |
| MQL | 50 |
| SQL (Ganho) | 5 |
| Taxa MQL→SQL | 10% |

### Breakdown por fase atual

| Fase | Qtd | % |
|---|---|---|
| Não tem interesse na proposta | 30 | 60% |
| Perdido | 7 | 14% |
| **Ganho (= SQL)** | **5** | **10%** |
| Reunião onboarding | 4 | 8% |
| Assinar Contrato | 2 | 4% |
| Negociação Bruno | 1 | 2% |
| Cadastro na Plataforma | 1 | 2% |

**Leitura:** 74% das negociações de julho (30 "Não tem interesse" + 7 "Perdido" = 37/50) já morreram no funil de Pontos. As 6 restantes em "Reunião onboarding" (4) + "Assinar Contrato" (2) são pipeline ainda vivo — podem virar SQL nas próximas semanas.

---

## Para vincular a campanhas no Growth Pack

Nenhuma das duas planilhas tem UTM/origem de campanha linha a linha. Sistema/Varejo tem uma coluna "Origem" na planilha original, mas só 1 dos 80 cadastros veio preenchido (SABOR DAS VERTENTES, "indicação V4" — nem é campanha paga, é indicação). Pontos tem "Origem: Formulário fast-034/025" repetido igual em todas as 50 linhas, não diferencia anúncio/campanha. Então **não dá pra ligar MQL/SQL individual a uma campanha específica com os dados que tenho agora**.

O que dá pra fazer hoje é o vínculo macro (mês vs. mês), cruzando com o que já está documentado no `mission-control/okr-quarter.md`:

| Funil | MQL julho | SQL julho | Canal principal | Investimento (referência mai-jun) |
|---|---|---|---|---|
| Sistema/Varejo | 80 | 5 | Google Search Varejo | R$ 160 (10 mai–8 jun) |
| Pontos | 50 | 5 | Meta Ads Pontos | R$ 885 (10 mai–8 jun) |

Se quiser MQL/SQL por campanha de fato no Growth Pack, sugiro pedir pro time (Gabi/José) exportar o Pipefy com a coluna de origem/UTM por negociação (ou pelo menos por form/campanha), e no Sistema pedir pra Gabi preencher a coluna "Origem" de verdade em toda linha. Aí a próxima rodada já sai linkada lead a lead.

## Arquivos gerados

- `sistema-varejo-mql-sql-julho.csv` — Sistema/Varejo, mês completo (80 linhas, 5 semanas)
- `pontos-mql-sql-julho.csv` — Pontos, 01–21/07 (50 linhas, falta última semana)
- `raw/` — CSVs originais recebidos (9 arquivos), preservados para auditoria
