---
date: 2026-05-26
type: categoria-skills
tags: [account, check-in, relacionamento]
---

# 📞 Account — Gestão de Contas e Check-ins

Skills para account managers, gestores de relacionamento e especialistas em atendimento ao cliente.

---

## 🎯 Funções Principais

### 1. **account-checkin-roleplay**
Prepara o account **80% pronto** pra reunião de check-in — gera pauta ROPRE V4 personalizada, simula as personas reais do cliente em roleplay realista, dá feedback em tempo real onde você titubeou.

**Quando usar:**
- Tem reunião de check-in marcada (hoje, amanhã, essa semana)
- Quer ensaiar contra o cliente real antes da call
- Precisa de pauta estruturada + lista de ataques esperados

**Resultado:**
- Pauta ROPRE V2 completa (estrutura, pesos, roteiro narrativo)
- 3–5 ataques esperados + scripts de defesa
- Roleplay realista com feedback
- Arquivo salvo em `checkins/{data}-prep-roleplay.md`

---

### 2. **account-checkin-review**
**Pós-call** — lê transcript da reunião (Gemini Notes ou texto colado) e atualiza toda a Knowledge Base do cliente automaticamente.

**Quando usar:**
- Acabou de fazer check-in com cliente
- Quer registrar o que foi combinado, o que funcionou, o que não funcionou
- Precisa atualizar Mission Control (apostas vivas, combinados, personas)

**Resultado:**
- Mission Control atualizado (combinados, apostas, personas, histórico)
- Diagnóstico ROPRE bloco-a-bloco da call
- 3 ataques que você defendeu mal (feed pra próximo roleplay)
- Arquivo salvo em `checkins/{data}-review.md`

---

### 3. **account-handoff**
**Primeira skill pra cliente novo** — transforma formulário de kickoff + reunião de vendas em Knowledge Base pronta pra operação começar.

**Quando usar:**
- Recebeu cliente novo de vendas
- Tem form de kickoff + transcript da reunião de vendas
- Precisa preparar primeira reunião de kickoff com cliente

**Resultado:**
- Resumo de vendas estruturado
- Form do cliente organizado
- Perguntas pra fazer no kickoff
- Riscos e promessas identificadas
- CLAUDE.md/AGENTS.md preliminares
- Mission Control inicial (OKRs, apostas, combinados, personas)
- Deck HTML interativo pra conduzir kickoff

---

### 4. **account-pesquisa-profunda-cliente**
Pesquisa profunda **acionável** do cliente — usa dados que já tem (form + transcript) pra preencher 4 prompts do Gemini Deep Research (cliente+digital+região, produto+setor, consumidor, concorrência).

**Quando usar:**
- Tem dados básicos do cliente (form + transcript de vendas)
- Quer entender profundamente o mercado, o consumidor, a concorrência dele
- Antes de criar copy, conteúdo, campanha ou landing page

**Resultado:**
- 4 pesquisas profundas prontas em `docs/pesquisa-profunda/`
- Insights de mercado, consumer, concorrência
- Base para estratégia de conteúdo
- Pronto pra passar pro copy/designer/GT

---

## 🔄 Fluxo Típico de Check-in

```
[1] Tem reunião marcada
        ↓
[2] /account-checkin-roleplay (prepara + ensaia)
        ↓
[3] Call real com cliente
        ↓
[4] /account-checkin-review (registra tudo)
        ↓
[5] Mission Control atualizado, pronto pro próximo
```

---

## 🔄 Fluxo Típico de Cliente Novo

```
[1] Recebe cliente novo de vendas (form + transcript)
        ↓
[2] /account-handoff (gera KB + deck pra kickoff)
        ↓
[3] /account-pesquisa-profunda-cliente (entende mercado)
        ↓
[4] /account-checkin-roleplay (prepara kickoff real)
        ↓
[5] Call de kickoff
        ↓
[6] /account-checkin-review (registra, atualiza MC)
```

---

## 📋 Pré-requisitos por Skill

| Skill | Pré-requisito | Descrição |
|---|---|---|
| **account-checkin-roleplay** | Mission Control completo | OKRs, apostas, combinados, personas, histórico |
| **account-checkin-review** | Transcript da call | Gemini Notes ou texto colado |
| **account-handoff** | Form + transcript de vendas | Dados do kickoff ou reunião comercial |
| **account-pesquisa-profunda-cliente** | Form + transcript de vendas | Dados básicos do cliente já na KB |

---

## 💡 Dicas

- **Roleplay fraco?** Significa que sua Mission Control está incompleta. Rode `/contexto` se tiver calls/kickoff recente.
- **Review rápido?** Salve um modelo do transcript — facilita depois.
- **Cliente novo?** Sempre `/account-handoff` primeiro — define o ritmo da operação.
- **Pesquisa profunda?** Faça logo após vendas — ajuda copy/design/GT a ser mais estratégico desde dia 1.

---

## 🔗 Conexões com Outras Skills

- **[[../05-Geral/geral-sabatina]]** — Teste o plano da conta antes de apresentar pro cliente
- **[[../02-GT/gt-pedro-sobral]]** — Audite campanhas de tráfego do cliente depois de check-in
- **[[../07-Fontes/v4mos-dados-meta-ads]]** — Puxe dados frescos pra entrada do roleplay
- **[[../06-Base/contexto]]** — Carregue a KB inteira quando começar com novo cliente

---

## 📞 Próxima Ação

→ [[../_QUICK-START]] — veja as 5 skills top pra começar hoje
