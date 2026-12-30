# TASK CONTRACT — Obsidian Knowledge Harness

## Goal

Criar roteamento persistente de agentes baseado em conhecimento curado do Obsidian e conectar decisões read-only ao Traffic Control Room.

## Current State

- AIOX Master, agentes core e skills de tráfego já existem.
- O Traffic Hub já possui `buildDecisionQueue` e Control Room.
- O GBrain está configurado, mas o MCP/PGlite bloqueou a consulta nesta sessão.

## Scope

- Roteador determinístico em Node sem RAG próprio.
- Camadas curada, privada e generalizada.
- Skills de Knowledge Curator, Traffic Decision Agent, Product Strategist e Privacy/Productization Reviewer.
- Adaptador read-only para o Traffic Hub.
- Ranking reproduzível de cinco hipóteses de produto.

## Non-Goals

- Alterar campanhas, CRM, tracking ou mensagens externas.
- Criar banco vetorial.
- Publicar produto comercial.
- Ler `_arquivo/` na primeira versão.

## Constraints

- Evidência deve apontar fonte ou declarar `SEM DADO`.
- Concorrência padrão 1, teto 2.
- Sem XHigh automático.
- Skills devem existir em `.agents/skills/` e `.claude/skills/`.

## Existing Components

- `AIOX Master`, `@analyst`, `@architect`, `@dev`, `@qa`.
- `gt-puxa-dados-consolidados`, ICP Master, Pedro Sobral e Rastreador.
- Traffic Hub `decision-engine.ts` e `/control-room`.

## Acceptance Criteria

- Tarefa simples não dispara fluxo amplo.
- Diagnóstico de tráfego seleciona Curator + Traffic Decision Agent.
- Produto seleciona Curator + Product Strategist + Privacy Reviewer.
- Pack generalizado exclui fontes privadas e `_arquivo/`.
- Produtos são ranqueados de forma determinística.
- Traffic Hub preserva `SEM DADO` e continua read-only.

## Validation

- `node scripts/obsidian-harness.test.mjs`
- `npm test -- --runInBand` no Traffic Hub
- `npm run typecheck` no Traffic Hub
- `npm run lint` no Traffic Hub

## Rollback

Remover o adaptador `knowledge-harness` e reverter a importação no `ControlRoomClient`; o motor `decision-engine` permanece independente.
