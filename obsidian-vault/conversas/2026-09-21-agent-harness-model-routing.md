---
date: 2026-09-21
hora: 00:00
tipo: conversa
tags: [conversa, harness, arquitetura, roteamento]
---

# Conversa — 2026-09-21 Agent Harness com roteamento por modelo

## Intenção do usuário

Refatorar o Agent Harness para rotear domínio, complexidade, orçamento, capacidade de modelo, reasoning effort, concorrência e ordem de execução por tarefa.

## Resumo

O harness existente em `scripts/obsidian-harness.mjs` já tinha roteamento determinístico de conhecimento, tráfego, produto e sincronização, mas não possuía seleção por capacidade, budget policy, escalonamento ou limites de loop.

## Decisões e aprendizados

- O núcleo continua independente de vendor e usa `MODEL_ROUTES` por capacidade.
- Provider adapters normalizam catálogo, saúde e orçamento; o factory AIOX existente continua sendo a camada de execução.
- GREEN permite 2 concorrentes; YELLOW, RED e UNKNOWN usam 1; RED pode deferir workflow caro.
- XHigh nunca é automático.
- Discovery é compartilhado via `DISCOVERY_SUMMARY`; falhas persistentes terminam em `BLOCKED`.
- GBrain foi consultado, mas o PGlite estava bloqueado pelo `gbrain serve` ativo; o contexto ausente ficou como UNKNOWN.

## Ações realizadas

- Estendido `scripts/obsidian-harness.mjs`.
- Criado `scripts/agent-harness-provider-adapter.mjs`.
- Ampliado o self-check do harness.
- Registrados contrato, story e arquitetura.

## Arquivos e links relacionados

- [[docs/TASK_CONTRACT_AGENT_HARNESS_MODEL_ROUTING]]
- [[docs/stories/2026-09-21-agent-harness-model-routing]]
- [[docs/architecture/obsidian-knowledge-harness]]
- [[scripts/obsidian-harness.mjs]]
- [[scripts/agent-harness-provider-adapter.mjs]]
