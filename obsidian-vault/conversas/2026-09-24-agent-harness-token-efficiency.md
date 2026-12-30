---
date: 2026-09-24
hora: 08:56
tipo: conversa
tags: [conversa, captura, agent-harness]
---

# Conversa — 2026-09-24 08:56 Agent Harness token efficiency

## Intenção do usuário

Adotar no Builders Hub a metodologia de prompt para melhorar a eficiência de tokens do Agent Harness e guardar esse material em uma nova pasta do repositório.

## Resumo

O harness existente já possui roteamento determinístico, adapter de provider, limites de concorrência e self-check. A metodologia foi incorporada como referência documental, sem otimizações especulativas porque ainda não há baseline de custo por tarefa.

## Decisões e aprendizados

- Medir por tarefa concluída, separando tokens de saída, entrada não cacheada e entrada cacheada.
- Manter o harness atual como fonte de verdade; não criar um segundo roteador.
- Aplicar mudanças de prompt, offloading e compactação somente depois de medir e validar qualidade.
- Registrar lacunas como desconhecidas, sem inventar métricas.

## Ações realizadas

- Criada a pasta `docs/architecture/agent-harness-token-efficiency/`.
- Preservado o texto original em `methodology-source.md`.
- Criado guia operacional e baseline em `README.md`.
- Criada story para rastrear a adoção.
- Adicionada referência no `AGENTS.md`.

## Arquivos e links relacionados

- [[docs/architecture/agent-harness-token-efficiency/README]]
- [[docs/architecture/obsidian-knowledge-harness]]
- [[docs/stories/2026-09-24-agent-harness-token-efficiency]]
- [[scripts/obsidian-harness]]
