---
date: 2026-05-26
type: categoria-skills
tags: [fontes, integrações, dados, apis]
---

# 🔌 Fontes — Integrações e APIs de Dados

Skills que puxam dados de plataformas externas. Usadas por outras skills que precisam de dados frescos.

---

## 🎯 Principal Skill

### **v4mos-dados-meta-ads**
Puxa dados de Meta Ads via API V4mos — aceita pergunta em linguagem natural, traduz em fetch correto, entrega em qualquer formato.

**Quando usar:**
- Precisa de qualquer dado de Meta Ads
- Quer evitar entrar no Ads Manager manualmente
- Precisa de ROAS, CPL, CTR, leads, spend, quality ranking, breakdowns
- Quer dados frescos pra check-in, report, tableau

**Entrada:**
- Pergunta em português ("leads dessa semana", "ROAS do mês passado", "qual ad gastou mais")
- Dados em clientes/{cliente}/.env (se não tiver, pergunta e salva)

**Resultado:**
- Dados em qualquer formato: tabela, gráfico, CSV, HTML, PDF
- Análise rápida sem sair do Obsidian
- Pronto pra colar em Growth Pack, check-in, apresentação

**Suporta:**
- Meta Ads (Facebook + Instagram)
- Métricas: ROAS, CPL, CPM, CTR, leads, spend, quality ranking
- Breakdowns: plataforma, região, demografia, criativo
- Períodos customizados

---

## 🔄 Fluxo de Uso

```
[1] Tem pergunta sobre Meta Ads
        ↓
[2] /v4mos-dados-meta-ads (faz a pergunta)
        ↓
[3] Escolhe formato (tabela, gráfico, CSV, HTML, PDF)
        ↓
[4] Copia/cola ou analisa
```

---

## 📋 Pré-requisitos

| Skill | Pré-requisito | Descrição |
|---|---|---|
| **v4mos-dados-meta-ads** | Conta Meta Ads | Credenciais em clientes/{cliente}/.env |

---

## 💡 Dicas

- **Sempre v4mos, nunca Ads Manager manual** — economiza tempo, reduz erro.
- **Dados frescos todo dia** — roda v4mos todo dia pra entrada de check-in.
- **Breakdowns ajudam diagnóstico** — peça breakdowns por criativo, região, plataforma pra identificar gargalos.
- **CSV pra análise profunda** — se quer fazer análise em Sheets/Tableau, pede CSV.

---

## 🔗 Conexões

- **[[../02-GT/gt-pedro-sobral]]** — Recebe dados frescos de v4mos
- **[[../02-GT/v4mos-dados-meta-ads]]** — É essa skill (refência cruzada)
- **[[../01-Account/account-checkin-roleplay]]** — Entra com dados frescos de v4mos
- **[[../02-GT/gt-preenche-growth-pack]]** — Similar, mas com Kommo CRM

---

## 📊 Próxima Ação

→ [[../_QUICK-START]] — veja as 5 skills top pra começar hoje
