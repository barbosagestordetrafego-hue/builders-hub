---
date: 2026-05-26
type: guia-rápido
tags: [skills, início-rápido]
---

# 🚀 Quick Start — Top 5 Skills

Use essas 5 skills pra resolver 80% dos seus problemas. Salve essas linhas de comando:

---

## 1️⃣ **[[01-Account/account-checkin-roleplay]]** — Preparar Check-in

**Quando usar:** Você tem reunião de check-in com cliente essa semana.

**O que faz:** Monta pauta ROPRE pronta (45min), simula as personas reais do cliente em roleplay, dá feedback de defesa contra ataques esperados.

```
/account-checkin-roleplay
```

**Resultado:** Pauta, lista de ataques + scripts, pontos fracos do ensaio, confiança pra ligar.

---

## 2️⃣ **[[02-GT/v4mos-dados-meta-ads]]** — Puxar Dados de Meta Ads

**Quando usar:** Você precisa de números — leads, spend, ROAS, CTR, CPL, qualquer métrica de Meta.

**O que faz:** Busca dados frescos de Meta Ads, aceita pergunta em linguagem natural.

```
/v4mos-dados-meta-ads
```

**Resultado:** Tabelas, gráficos, CSV, HTML — escolha o formato que preferir.

---

## 3️⃣ **[[01-Account/account-checkin-review]]** — Review Pós-Call

**Quando usar:** Você terminou reunião de check-in com cliente e quer registrar tudo.

**O que faz:** Lê transcript da call (Gemini Notes ou texto colado), atualiza Mission Control (combinados, apostas vivas, personas), entrega diagnóstico ROPRE bloco-a-bloco.

```
/account-checkin-review
```

**Resultado:** Combinados atualizados, apostas mortas/vivas/novas, personas refinadas, histórico registrado.

---

## 4️⃣ **[[05-Geral/geral-sabatina]]** — Testar um Plano

**Quando usar:** Você tem um plano (campanha, estratégia, oferta) e quer ser questionado implacavelmente sobre cada detalhe.

**O que faz:** Entrevista investigativa até esgotar todas as ramificações — descobre furos na lógica antes do cliente descobrir.

```
/geral-sabatina
```

**Resultado:** Plano mais sólido, respostas pra cada objeção, confiança.

---

## 5️⃣ **[[06-Base/contexto]]** — Carregar uma KB Inteira

**Quando usar:** Você quer que a IA "conheça" um cliente, squad ou projeto antes de começar trabalho.

**O que faz:** Lê TODOS os arquivos da KB, gera CLAUDE.md/AGENTS.md, cria/atualiza Mission Control (OKRs, apostas, combinados, personas, histórico).

```
/contexto
```

**Resultado:** IA pronta, Mission Control alimentado, ready to go.

---

## 📌 Ordem de Uso Comum

**Novo cliente:**
```
/novo-cliente → /account-handoff → /contexto → /account-checkin-roleplay
```

**Antes de check-in:**
```
/v4mos-dados-meta-ads → /account-checkin-roleplay
```

**Depois de check-in:**
```
/account-checkin-review
```

**Revisar estratégia:**
```
/geral-sabatina → /gt-pedro-sobral (se tráfego)
```

---

## 💡 Dica de Ouro

Se está em dúvida sobre qual skill usar, vire pro Obsidian e:
- Ctrl+P → digite o problema em português ("checkin", "dados", "campanha")
- Autocomplete vai sugerir a skill certa
- Ou veja [[_INDEX]] e navegue por categoria

**Nunca mais olhe pra fora do Obsidian.** Tudo que você precisa está aqui.
