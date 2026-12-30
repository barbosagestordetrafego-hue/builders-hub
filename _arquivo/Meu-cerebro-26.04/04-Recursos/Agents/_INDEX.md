← [[HOME]] · [[Skills/SKILLS-INDEX|Skills]]

---
date: 2026-05-26
type: índice
tags: [agentes, aiox, índice, organização]
---

# 🤖 Agentes AIOX — Índice Completo

**Status:** 12 agentes ativos no Claude Code (synced via AIOX v5.0.3)

---

## 📍 Navegação Rápida

Os 12 agentes AIOX estão organizados por **autoridade** (quem tem controle sobre qual decisão). Clique em qualquer agent para entrar na categoria.

---

## 🎯 Agentes por Categoria

### 🏗️ **Arquitetura & Decisões Estratégicas**

#### [[Agent_Aria_Architect|🏛️ @architect (Aria)]]
**Autoridade:** Architecture decisions
**Use cases:**
- Decisões sobre estrutura do projeto
- Seleção de tecnologias
- Refactoring arquitetural
- Trade-offs técnicos
- Validação de design patterns

**Acionador:** "Preciso revisar a arquitetura", "Qual a melhor forma de estruturar isso?", "Que stack usar?"

---

#### [[Agent_Dara_DataEngineer|🗄️ @data-engineer (Dara)]]
**Autoridade:** Database design (delegada por @architect)
**Use cases:**
- Design de schemas
- Modelagem de dados
- Otimização de queries
- Decisões de banco (SQL vs NoSQL)
- Índices e performance

**Acionador:** "Preciso desenhar o banco", "Qual tabela usar?", "Como otimizar esse schema?"

---

### 👨‍💻 **Implementação & Qualidade**

#### [[Agent_Dex_Dev|💻 @dev (Dex)]]
**Autoridade:** Code implementation
**Use cases:**
- Escrita de código
- Debug de issues
- Pair programming
- Code reviews (feedback)
- Refactoring local

**Acionador:** "Implementa isso", "Tem um bug aqui", "Refatora esse módulo"

---

#### [[Agent_Quinn_QA|✅ @qa (Quinn)]]
**Autoridade:** Testing & quality gates
**Use cases:**
- Estratégia de testes
- Cobertura de testes
- Quality gates
- Validação de critérios de aceita
- Performance testing

**Acionador:** "Qual estratégia de teste usar?", "Precisamos de mais cobertura", "Esse código passa no quality?"

---

#### [[Agent_Uma_UXDesign|🎨 @ux-design-expert (Uma)]]
**Autoridade:** UX/UI design
**Use cases:**
- Design de interfaces
- User research
- Usability analysis
- Wireframes e prototypes
- Accessibility (WCAG)

**Acionador:** "Desenha a interface", "Qual a melhor UX aqui?", "User research disso"

---

### 📋 **Planejamento & Priorização**

#### [[Agent_Morgan_PM|📊 @pm (Morgan)]] ⚡ **EXCLUSIVO**
**Autoridade:** Epic orchestration (EXCLUSIVE — ninguém mais pode orquestrar epics)
**Use cases:**
- Planejamento de roadmap
- Sequenciamento de epics
- Priorização estratégica
- Decomposição de trabalho
- Dependency management

**Acionador:** "Como priorizar essa epic?", "Qual a sequência de trabalho?", "Que dependências existem?"

**⚠️ Lembrete:** PM é EXCLUSIVE — Morgan é o orquestrador de epics. Outros agents seguem a direção do PM.

---

#### [[Agent_River_SM|📝 @sm (River)]] ⚡ **EXCLUSIVO**
**Autoridade:** Story creation (EXCLUSIVE — River cria histórias)
**Use cases:**
- Escrita de histórias (user stories, technical stories)
- Refinamento de histórias
- Critérios de aceita
- Geração de stubs de testes

**Acionador:** "Cria uma história pra isso", "Refina essa story", "Qual o AC disso?"

**⚠️ Lembrete:** SM é EXCLUSIVE — River é quem cria histórias. Ninguém mais escreve stories.

---

#### [[Agent_Pax_PO|🔍 @po (Pax)]] ⚡ **EXCLUSIVO**
**Autoridade:** Story validation (EXCLUSIVE — Pax valida se história atende ao objetivo)
**Use cases:**
- Validação de histórias vs objetivo
- Aceitação ou rejeição de histórias
- Feedback pra refinar
- Priorização de ajustes

**Acionador:** "Valida essa história?", "Isso atende ao objetivo?", "Posso começar a implementar?"

**⚠️ Lembrete:** PO é EXCLUSIVE — Pax valida histórias. Sem validação de Pax, história não desce pro @dev.

---

### 🔍 **Análise & Pesquisa**

#### [[Agent_Alex_Analyst|🔬 @analyst (Alex)]]
**Autoridade:** Research & analysis
**Use cases:**
- Pesquisa de mercado
- Análise de competidores
- Análise de dados
- Tendências tecnológicas
- Insights de uso

**Acionador:** "Pesquisa o mercado", "Analisa os dados", "Qual a tendência aqui?"

---

### 🚀 **Deploy & Release**

#### [[Agent_Gage_DevOps|🚀 @devops (Gage)]] ⚡ **EXCLUSIVO**
**Autoridade:** git push & PRs (EXCLUSIVE — Gage é quem faz push)
**Use cases:**
- `git push` e management de branches
- Criação de PRs
- Merges
- Release management
- CI/CD

**Acionador:** "Faz push disso", "Cria uma PR", "Merge na main"

**⚠️ Lembrete:** DevOps é EXCLUSIVE — Gage é quem faz qualquer operação de git/PR. Ninguém mais pode fazer push.

---

## 📊 Resumo de Autoridades

| Agente | Papel | Tipo | Quando Usar |
|--------|-------|------|-------------|
| @architect (Aria) | Decisões arquiteturais | Estratégico | Decisões de design / stack / estrutura |
| @data-engineer (Dara) | Database design | Especialista | Schema / otimização / banco de dados |
| @dev (Dex) | Implementação | Executor | Código / debug / refactoring |
| @qa (Quinn) | Quality gates | Validador | Testes / cobertura / quality |
| @ux-design-expert (Uma) | UX/UI design | Especialista | Interface / research / usability |
| **@pm (Morgan)** | **Epic orchestration** | **EXCLUSIVE** | **Roadmap / priorização / sequência** |
| **@sm (River)** | **Story creation** | **EXCLUSIVE** | **Escrita de stories / refinamento** |
| **@po (Pax)** | **Story validation** | **EXCLUSIVE** | **Validação vs objetivo** |
| @analyst (Alex) | Pesquisa / análise | Especialista | Market research / dados / insights |
| **@devops (Gage)** | **git push & PRs** | **EXCLUSIVE** | **Deploy / branches / releases** |

---

## 🔄 Fluxo Típico (Story-Driven)

```
@pm (Morgan)
   ↓ Cria epic + sequencia
@sm (River)
   ↓ Cria histórias detalhadas
@po (Pax)
   ↓ Valida contra objetivo
@dev (Dex) + @qa (Quinn) + @architect (Aria)
   ↓ Implementam / testam / revisam arquitetura
@devops (Gage)
   ↓ Faz push e merge
```

---

## ⚡ Agentes EXCLUSIVE (guardar!)

Esses 4 agentes têm autoridade **EXCLUSIVA** em suas áreas:

| Agente | O que é EXCLUSIVE | Consequência |
|--------|------------------|-------------|
| **@pm** | Orquestração de epics | Roadmap vem de Morgan, ponto |
| **@sm** | Criação de histórias | Stories nascem de River, ninguém mais cria |
| **@po** | Validação de histórias | Sem Pax = história não valida |
| **@devops** | git push & PRs | Qualquer push/PR é responsabilidade de Gage |

---

## 🚀 Quick Start

Se você não sabe por onde começar:
- **Decisão arquitetural?** → Chama @architect (Aria)
- **Implementar código?** → Chama @dev (Dex)
- **Testar?** → Chama @qa (Quinn)
- **Pesquisar?** → Chama @analyst (Alex)
- **Fazer push?** → Chama @devops (Gage)

Veja [[Agents/_QUICK-START]] pra quick wins imediatos.

---

## 📚 Leitura Completa

→ Abra [[Agents/COMO-USAR-AGENTES]] pra guia detalhado de como acionaros agentes e fluxos típicos.

---

**Última atualização:** 2026-05-26 | **AIOX Version:** v5.0.3 | **Agentes ativos:** 12
