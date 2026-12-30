---
date: 2026-05-26
type: quick-start
tags: [agentes, aiox, quick-start]
---

# 🚀 Agentes AIOX — Quick Start

**5 ataques imediatos com agentes. Escolhe um conforme seu caso agora.**

---

## 1️⃣ Pesquisa Rápida (Sem Decisões Pesadas)

**Situação:** "Preciso entender o mercado de auth antes de decidir"

```
@analyst

Qual é o estado atual de autenticação em apps web 2025?
- Opções modernas (JWT vs Sessions vs OAuth vs passkeys)
- Tendências de segurança
- O que gigantes (Google, Meta, GitHub) estão usando
- Recomendações pra startup
```

**Tempo:** 5-10 min
**Resultado:** Research pronto. Passa pra @pm depois.

---

## 2️⃣ Estrutura Rápida (Se tá com pressa de roadmap)

**Situação:** "Tenho 3 áreas pra fazer esse quarter. Qual a ordem?"

```
@pm

Tenho esses 3 temas:
1. Auth system (crítico)
2. User dashboard (importante)
3. API integrations (nice-to-have)

Qual a sequência? Qual começa primeiro? Que dependências existem?
```

**Tempo:** 5 min
**Resultado:** Roadmap aprovado. Morgan já estruturou.

---

## 3️⃣ Implementação Rápida (Se já sabe o que fazer)

**Situação:** "Preciso de um endpoint GET /users agora"

```
@dev

Implementa um endpoint GET /users que:
- Retorna lista de usuários com id, name, email
- Paginação (page, limit)
- Autenticação via JWT
- Use Express + TypeScript
```

**Tempo:** 10-15 min
**Resultado:** Código pronto. Passa pra @qa depois.

---

## 4️⃣ Design UX (Se tá precisando de interface)

**Situação:** "Como desenhar a tela de login?"

```
@uma

Preciso de uma tela de login com:
- Email + password
- "Esqueci a senha" link
- "Criar conta" link
- Mobile-first responsive
- Design clean e moderno

Wireframe + copy?
```

**Tempo:** 10 min
**Resultado:** Wireframe + copy pronto. Passa pra @dev implementar.

---

## 5️⃣ Validação Rápida (Se precisa aprovar histórias)

**Situação:** "Essas 3 histórias estão prontas?"

```
@po

Valida essas 3 histórias de auth:

1. "Como usuário, quero fazer signup com email"
   AC: Validar email único, hash de senha, confirmar conta

2. "Como usuário, quero fazer login com email + password"
   AC: Validar credenciais, gerar JWT, redirect

3. "Como usuário, quero resetar senha"
   AC: Email de reset, token de 24h, nova senha

Prontas pra dev?
```

**Tempo:** 5 min
**Resultado:** Aprovação (ou ajustes). Histórias sobem pra @dev.

---

## 🎯 Qual Escolher Agora?

- **"Não sei nem por onde começar"** → Use **#2** (@pm — roadmap)
- **"Ja tenho tudo planejado, quero código"** → Use **#3** (@dev — implementação)
- **"Preciso de pesquisa antes de decidir"** → Use **#1** (@analyst — análise)
- **"Preciso de interface"** → Use **#4** (@uma — design)
- **"Tenho histórias pra validar"** → Use **#5** (@po — validação)

---

## 🔗 Próximo Passo

→ Escolha um dos 5 acima.
→ Copie e cole no Claude Code.
→ Adapte conforme seu projeto.
→ Veja a mágica acontecer.

**Se quiser entender melhor cada agente:**
→ Abra [[Agents/_INDEX]] — descrição completa de todos os 12.

---

**Última atualização:** 2026-05-26 | **AIOX:** v5.0.3
