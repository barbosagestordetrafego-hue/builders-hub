---
date: 2026-05-26
type: guia
tags: [agentes, aiox, howto, início-rápido]
---

# 🤖 Como Usar os Agentes AIOX — Guia Completo

Você tem 12 agentes AIOX ativos no Claude Code. Aqui está como acioná-los e como funcionam juntos.

---

## 📍 Estrutura

```
04-Recursos/
└── Agents/
    ├── _INDEX.md ← Mapa completo de agentes + autoridades
    ├── _QUICK-START.md ← Quick wins
    ├── COMO-USAR-AGENTES.md ← Você está aqui
    │
    └── Agentes (pode expandir com docs individuais):
        ├── Agent_Aria_Architect/
        ├── Agent_Dara_DataEngineer/
        ├── Agent_Dex_Dev/
        ├── Agent_Quinn_QA/
        ├── Agent_Uma_UXDesign/
        ├── Agent_Morgan_PM/
        ├── Agent_River_SM/
        ├── Agent_Pax_PO/
        ├── Agent_Alex_Analyst/
        └── Agent_Gage_DevOps/
```

---

## 🎯 Como Acionar um Agente

### Sintaxe Básica

No Claude Code, use:
```
@agent-name
```

Exemplo:
```
@dev
Implementa um endpoint GET /users que retorna lista de usuários
```

---

## 🔄 Fluxo Típico (Story-Driven Development)

Este é o fluxo recomendado quando você tem um projeto novo:

### 1️⃣ **Planning (Morgan — @pm)**
```
@pm
Preciso estruturar o roadmap para Q2. Temos 3 áreas de trabalho:
- Auth system
- User dashboard
- Integração com API externa
Cria a sequência de epics e dependências.
```

**O que Morgan faz:**
- Quebra as 3 áreas em epics sequenciais
- Identifica dependências
- Prioriza a ordem

---

### 2️⃣ **Story Creation (River — @sm)**
```
@sm
Baseado na epic "Auth system" que Morgan priorizou, cria:
- User story pra signup
- User story pra login
- User story pra password reset
```

**O que River faz:**
- Escreve histórias estruturadas (As a / I want / So that)
- Define acceptance criteria (AC)
- Cria stubs de testes

---

### 3️⃣ **Story Validation (Pax — @po)**
```
@po
Valida essas 3 histórias:
1. Elas cobrem a epic "Auth system"?
2. Os AC são testáveis?
3. Posso começar a implementar?
```

**O que Pax faz:**
- Valida contra o objetivo original
- Rejeita ou aprova
- Sugere refinamentos se necessário

---

### 4️⃣ **Architecture (Aria — @architect)**
```
@architect
A história de "Login" que aprovamos precisa de:
- Qual estrutura de autenticação usar (JWT, Sessions)?
- Qual banco de dados?
- Qual camada de segurança?
```

**O que Aria faz:**
- Define o design arquitetural
- Valida padrões
- Delega database design pra Dara se necessário

---

### 4️⃣b **Database Design (Dara — @data-engineer)** [se Aria solicitar]
```
@data-engineer
Aria sugeriu JWT + PostgreSQL. Desenha:
- Schema do usuário
- Relações
- Índices pra performance
```

**O que Dara faz:**
- Cria o modelo de dados
- Otimiza queries
- Valida integridade

---

### 5️⃣ **Implementation (Dex — @dev)**
```
@dev
Implementa a história de login com:
- Controller de login
- Validação de senha
- JWT generation
Usa a arquitetura aprovada por Aria.
```

**O que Dex faz:**
- Escreve o código
- Segue a arquitetura de Aria
- Entrega pronto pra teste

---

### 6️⃣ **Testing (Quinn — @qa)**
```
@qa
Valida o código de login de Dex:
- Testes unitários dos validators
- Testes de integração do endpoint
- Security checks (password hashing, etc)
Qual a cobertura mínima?
```

**O que Quinn faz:**
- Define estratégia de testes
- Valida cobertura
- Aprova ou rejeita

---

### 7️⃣ **Deploy (Gage — @devops)**
```
@devops
Código de login passou em todos os testes.
- Cria PR de login
- Faz review
- Merge na main
- Deploy pra produção
```

**O que Gage faz:**
- Cria e gerencia PR
- Merge e push
- Release management

---

## 📊 Quando Usar Cada Agente (Cheat Sheet)

| **Situação** | **Agente** | **Comando** |
|---|---|---|
| **"Preciso de um roadmap"** | @pm (Morgan) | `@pm Estrutura 2 meses de trabalho` |
| **"Preciso escrever stories"** | @sm (River) | `@sm Cria 5 stories pra auth` |
| **"Histórias estão boas?"** | @po (Pax) | `@po Valida essas 3 stories` |
| **"Como devo arquitetar?"** | @architect (Aria) | `@architect Design auth system` |
| **"Qual banco de dados?"** | @data-engineer (Dara) | `@data-engineer Schema de usuários` |
| **"Implementa o código"** | @dev (Dex) | `@dev Implementa login endpoint` |
| **"Como testar?"** | @qa (Quinn) | `@qa Estratégia de testes` |
| **"Pesquisa de mercado"** | @analyst (Alex) | `@analyst Analisa ferramentas de auth` |
| **"UX/UI da tela de login"** | @ux-design-expert (Uma) | `@uma Design a tela de login` |
| **"Faz push / PR / merge"** | @devops (Gage) | `@devops Push de login pra main` |

---

## ⚡ Autoridades EXCLUSIVE (Important!)

Esses 4 agentes têm **autoridade exclusiva**. Ninguém mais pode fazer:

### @pm (Morgan) — Epic Orchestration
**Exclusive:** Ninguém mais orquestra epics
```
@pm
Preciso da sequência de trabalho pra Q2.
```
Morgan é o ÚNICO que pode decidir a prioridade de epics.

---

### @sm (River) — Story Creation
**Exclusive:** Ninguém mais escreve stories
```
@sm
Cria 3 stories baseado na epic de auth.
```
River é o ÚNICO que cria histórias estruturadas.

---

### @po (Pax) — Story Validation
**Exclusive:** Ninguém mais valida histórias
```
@po
Essas stories estão prontas pra dev?
```
Sem validação de Pax, história não passa.

---

### @devops (Gage) — git push & PRs
**Exclusive:** Ninguém mais faz push
```
@devops
Faz push de login pra main.
```
Gage é o ÚNICO responsável por push, PR e merge.

---

## 🔀 Fluxos Alternativos

### Se você precisa de UX/UI **antes** de implementação:

```
@pm → @sm → @po → @architect
         ↓
      @uma (UX Design)
         ↓
      @dev (implementa baseado em design)
```

### Se você precisa de análise de dados **antes** de feature planning:

```
@analyst (pesquisa)
     ↓
@pm (usa insights pra priorizar)
     ↓
@sm → @po → @architect → @dev
```

---

## 💡 Dicas de Ouro

✅ **Sempre comece pelo @pm**
- Roadmap vem primeiro
- Depois histórias
- Depois implementação

✅ **Respeite as autoridades EXCLUSIVE**
- @pm é ÚNICO pra orquestrar epics
- @sm é ÚNICO pra criar stories
- @po é ÚNICO pra validar
- @devops é ÚNICO pra push

✅ **Valide antes de implementar**
- Sempre passe por @po antes de @dev
- Sempre passe por @architect antes de @dev

✅ **Use outros agentes em paralelo**
- @analyst pesquisa enquanto @pm planeja
- @uma desenha UX enquanto @architect decide tecnologia

---

## 🚀 Atalhos (Quick Wins)

**Apenas quero implementar?**
```
@dev
[Implementa algo]
```

**Apenas quero testar?**
```
@qa
[Avalia testes]
```

**Apenas quero pesquisar?**
```
@analyst
[Pesquisa algo]
```

**Preciso de design?**
```
@uma
[Desenha interface]
```

---

## 🆘 Troubleshooting

**Problema:** "Agente não responde ou parece offline"
**Solução:** Verifique em [[Agents/_INDEX]] que o agente está listado como ativo.

**Problema:** "Qual agente usar?"
**Solução:** Veja a [[Agents/_QUICK-START]] ou o cheat sheet acima.

**Problema:** "Conflito de autoridades"
**Solução:** Respeite as 4 EXCLUSIVE. Morgan → River → Pax é a ordem correta.

---

## 📚 Para Saber Mais

- **[[Agents/_INDEX]]** — Descrição completa de cada agente + autoridades
- **[[Agents/_QUICK-START]]** — 5 ataques imediatos com agentes
- **[[Skills/_INDEX]]** — Diferença entre agentes AIOX vs skills do Builders Hub

---

## 🎓 Próximo Passo

1. Abra [[Agents/_QUICK-START]]
2. Pegue um caso imediato
3. Acione o agente (copie o exemplo)
4. Veja como funciona
5. Adapte pra seu projeto

**Sugestão:** Comece com `@analyst` pra pesquisa ou `@dev` se já sabe o que quer implementar.

---

**Última atualização:** 2026-05-26 | **AIOX:** v5.0.3
