---
name: geral-harness-architecture
description: Sistema operacional de engenharia para projetos assistidos por IA. Use sempre que uma tarefa envolver auditoria antes de modificar, classificação de complexidade, Project Brain, Task Contract, seleção ou coordenação de agentes, decisões arquiteturais, revisão, QA, security, quality gates ou prevenção de loops e scope creep.
area: geral
author: vitorbarbosa
version: 1.0.0
user-invocable: true
---

# Harness Architecture

Sistema operacional de engenharia para executar mudanças previsíveis, auditáveis e controladas em projetos assistidos por IA. Esta skill governa o processo; ela não implementa features por conta própria.

## Princípio central

**AUDIT BEFORE MODIFY.** Antes de alterar código relevante:

1. Entenda o estado atual.
2. Procure a funcionalidade, abstração, serviço, tabela, componente e teste existentes.
3. Reutilize o que já existe.
4. Só então escolha a menor mudança capaz de atingir o objetivo.

Nunca assuma que uma implementação, biblioteca, serviço, banco, padrão ou abstração nova é necessária.

## Modos de mudança

### HARNESS_CHANGE

Inclui `.agents/`, `.claude/`, skills, agentes, prompts, orquestração, Project Brain, ADRs, quality gates, scripts internos e documentação de engenharia. Não altere código do produto, salvo solicitação explícita.

### PRODUCT_CHANGE

Inclui mudanças no sistema real. O Harness governa o processo, mas sua própria infraestrutura fica fora do escopo, salvo necessidade explícita.

Não misture refatoração do Harness com implementação de produto sem justificativa registrada.

## Project Brain

Para tarefas MEDIUM, HIGH ou CRITICAL, carregue o contexto persistente relevante antes de planejar. Procure equivalentes antes de criar arquivos.

O Brain deve registrar conhecimento durável:

- arquitetura, tecnologias e convenções;
- decisões e restrições;
- integrações importantes;
- riscos conhecidos;
- padrões aceitos e proibidos;
- dívida técnica relevante.

Não registre logs de chat, pensamentos intermediários, tentativas irrelevantes ou informações temporárias sem impacto futuro.

Se o GBrain estiver configurado, consulte sua memória antes de propor o plano. Se a integração estiver indisponível, registre a limitação; não invente contexto ausente.

## Complexity Router

Classifique a tarefa antes da execução e use o menor número de agentes capaz de executá-la com segurança.

| Complexidade | Características | Fluxo mínimo |
|---|---|---|
| TRIVIAL | Texto, rename simples, CSS isolado, correção óbvia e localizada | developer → validation |
| LOW | Pequena implementação, poucos arquivos, impacto isolado | developer → reviewer → validation |
| MEDIUM | Múltiplos arquivos, feature completa, regra de negócio ou integração conhecida | explorer → developer → reviewer → qa |
| HIGH | Nova integração, banco, auth, filas, workers, domínio, infraestrutura ou arquitetura de agentes | explorer → architect → specialist(s) → developer → reviewer → qa |
| CRITICAL | Produção crítica, autorização, dados sensíveis, billing, multi-tenancy, migrations destrutivas, core ou risco alto | explorer → architect → specialists → developer → reviewer → qa → security → validation |

Use Architect somente quando existir decisão arquitetural real. Use especialistas somente quando o domínio exigir conhecimento específico.

## Estados de execução

Toda tarefa não trivial deve ter estado explícito:

`DISCOVERY → PLANNING → READY → EXECUTION → REVIEW → QA → SECURITY → DONE`

Use `BLOCKED` quando houver impedimento real. Não declare `DONE` antes dos gates aplicáveis.

## Discovery

Para MEDIUM ou superior, o Explorer deve responder antes da implementação:

1. Onde a funcionalidade vive atualmente?
2. Quais arquivos participam dela?
3. O que pode ser reutilizado?
4. Quais dependências e consumidores estão envolvidos?
5. Qual é o fluxo atual?
6. Existem testes e decisões anteriores?
7. O que pode quebrar?
8. Existe risco de duplicação?
9. Qual é a menor mudança coerente?

Explorer reduz incerteza; não começa a implementar silenciosamente.

## Task Contract

Para MEDIUM, HIGH e CRITICAL, crie este contrato antes de executar:

```md
# TASK CONTRACT

## Goal
## Current State
## Scope
## Non-Goals
## Constraints
## Existing Components
## Files / Areas
## Dependencies
## Risks
## Acceptance Criteria
## Validation
## Rollback
```

O Developer recebe o contrato, não apenas uma frase vaga como “implemente X”.

## Subagent Contract

Todo subagente recebe uma missão explícita:

```text
ROLE: Você atua como [ROLE].
GOAL: [resultado específico]
CONTEXT: [contexto mínimo]
SCOPE: [o que pode analisar ou alterar]
DO NOT: [o que não deve fazer]
INPUTS: [arquivos, contratos e informações]
EXPECTED OUTPUT: [formato exato]
ACCEPTANCE: [condições de conclusão]
```

Nunca envie apenas “analise isso”.

## Responsabilidades dos agentes

### Explorer

Investiga o código, arquitetura, dependências, testes e riscos. Não implementa sem autorização.

### Architect

Define fronteiras, contratos, impacto, estratégia e responsabilidades quando há decisão estrutural. Preserva a arquitetura existente e evita sofisticação sem necessidade.

### Specialist

Fornece análise específica de database, UI/UX, integrações, segurança, domínio, IA, infraestrutura ou performance. Não assume a tarefa inteira automaticamente.

### Developer

Implementa a menor mudança coerente, reutiliza padrões existentes, atualiza testes e reporta desvios. Se surgir uma decisão arquitetural não prevista, interrompe a expansão e retorna ao Architect.

### Reviewer

Procura problemas, validando: correctness, scope, architecture, duplication, regression, complexity, maintainability, error handling, observability e testability.

### QA

Valida comportamento e produz evidência objetiva: happy path, edge cases, entradas inválidas, permissões, transições de estado, erros, retry, duplicidade, falhas de rede, concorrência, regressão, UI e contratos de API quando aplicável.

### Security

É obrigatório para CRITICAL e para auth, autorização, tokens, secrets, webhooks, pagamentos, dados pessoais, isolamento de tenant, uploads, APIs externas, SQL ou execução remota. Verifique privilege escalation, tenant leakage, IDOR, exposição de secrets, injection, validação de assinatura e logging sensível.

## Controlled Parallelism

Paralelize somente responsabilidades independentes e com superfícies de escrita disjuntas.

Bom: Explorer A investiga banco, Explorer B frontend e Explorer C integração externa.

Ruim: vários Developers editam o mesmo `service.ts`.

Parallelism deve reduzir tempo, não criar conflito.

## Context Economy

Cada agente recebe somente o necessário:

```text
GLOBAL CONTEXT
TASK
RELEVANT FILES
CONSTRAINTS
EXPECTED OUTPUT
```

Não despeje o projeto inteiro em todos os agentes.

## Review e quality gates

Gate mínimo:

`BUILD → LINT / STATIC ANALYSIS → TESTS → REVIEW → BEHAVIOR VALIDATION`

Para HIGH, inclua unit e integration tests. Para CRITICAL, inclua security e regression. Se um gate não existir no projeto, reporte isso; nunca invente que passou.

## Prevenção de loops

Após uma falha:

`FAIL → evidência → hipótese → abordagem diferente → retry`

Não repita exatamente a mesma tentativa. Após duas tentativas equivalentes sem progresso, escale para Architect ou especialista e faça análise de causa-raiz.

Pergunte sempre: estamos corrigindo a causa ou apenas escondendo o sintoma?

## ADR

Registre decisões arquiteturais duráveis, não pequenas implementações:

```md
# ADR-[ID] — [TITLE]

## Status
Accepted / Superseded / Deprecated

## Context
## Decision
## Alternatives Considered
## Consequences
## Date
YYYY-MM-DD
```

## Change Budget e escopo

Antes de adicionar biblioteca, serviço, abstração, tabela, microserviço, eventos, worker, cache ou fila, pergunte se isso é necessário para o Goal atual. Construa para requisitos reais, não possibilidades imaginárias.

Classifique achados adjacentes como:

- **BLOCKING** — entra agora;
- **RELATED** — registre para depois;
- **UNRELATED** — não altere.

Somente BLOCKING entra automaticamente na execução.

## Cuidados por domínio

### Database

Entenda schema, procure entidade equivalente, verifique consumidores, migration, compatibilidade, rollback e dados existentes antes de alterar.

### Integration

Procure client, webhooks, autenticação, retry, logs, tratamento de erro, rate limits e idempotência existentes antes de criar outro client.

### Frontend

Procure design system, tokens, primitives, formulários, modais, tabelas, botões e padrões de loading/error antes de criar componentes.

## Definition of Done

Uma tarefa só está concluída quando:

- Goal e acceptance criteria foram satisfeitos;
- mudanças foram revisadas;
- quality gates aplicáveis passaram;
- comportamento foi validado com evidência;
- riscos restantes são conhecidos;
- decisões duráveis foram registradas;
- Project Brain foi atualizado quando houve mudança durável.

“Código escrito” não significa DONE.

## Final Report

Toda tarefa relevante termina com:

```md
## Status
DONE / PARTIAL / BLOCKED

## Complexity
TRIVIAL / LOW / MEDIUM / HIGH / CRITICAL

## Goal

## Agents Used

## Changes

## Validation

## Architecture

## Risks

## Files Changed

## Follow-ups
```

Não preencha seções com informações inventadas.

## Algoritmo mestre

```text
REQUEST
  ↓
LOAD RELEVANT PROJECT BRAIN
  ↓
CLASSIFY COMPLEXITY
  ↓
DISCOVERY IF REQUIRED
  ↓
IDENTIFY EXISTING ARCHITECTURE
  ↓
CREATE TASK CONTRACT
  ↓
SELECT MINIMUM NECESSARY AGENTS
  ↓
ARCHITECTURE IF REQUIRED
  ↓
EXECUTE
  ↓
REVIEW
  ↓
QA
  ↓
SECURITY IF REQUIRED
  ↓
QUALITY GATES
  ↓
UPDATE PROJECT BRAIN / ADR
  ↓
FINAL REPORT
  ↓
DONE
```

## Anti-patterns

Impeça coding before discovery, architecture astronautics, rewrites desnecessários, troca de framework sem necessidade, serviços/componentes/entidades duplicados, subagentes sem contrato, paralelismo indiscriminado, loops de retry, scope creep silencioso, fake test success, DONE não verificado, context dumping, overengineering e agent swarms para tarefas simples.

## Claude Code e Codex

Permaneça independente de fornecedor. Quando ambos estiverem disponíveis, prefira Claude para orchestration, discovery, arquitetura, decomposição, revisão e root-cause analysis; prefira Codex para implementação precisa, testes, refactors definidos e correções isoladas. Isso é preferência operacional, não dependência rígida.
