---
date: 2026-09-18
tipo: conversa
tags: [conversa, harness, obsidian, traffic-control-room, produto]
---

# Obsidian Knowledge Harness — implementação

## Intenção do usuário

Implementar o harness que usa o Obsidian como memória curada, roteia agentes e alimenta o Traffic Control Room.

## Decisões

- O Traffic Control Room é o primeiro laboratório.
- Builders Hub permanece como conhecimento/orquestração; Traffic Hub permanece como runtime.
- O roteamento é determinístico, read-only por padrão e sem RAG próprio.
- O GBrain continua marcado como `UNKNOWN` nesta sessão porque o servidor MCP manteve o lock do PGlite.

## Entrega

- Criado `scripts/obsidian-harness.mjs` com pack curado, roteamento, normalização de decisão e ranking de produtos.
- Criados testes determinísticos em `scripts/obsidian-harness.test.mjs`.
- Criadas skills espelhadas de Knowledge Curator, Traffic Decision Agent, Product Strategist e Privacy/Productization Reviewer.
- Criados contrato, task AIOX e documentação dos produtos candidatos.
- Adicionado adaptador `knowledge-harness` ao Traffic Hub e ligado ao Control Room sem alterar o motor de decisões.

## Produtos priorizados

1. Traffic Control Room.
2. Campaign Preflight.
3. Tracking & Revenue Integrity.
4. Revenue Retention OS.
5. Project Context OS.

## Validação

O self-check do Builders Hub passou. O Traffic Hub passou em 353 testes, typecheck e lint; o lint mantém dois warnings preexistentes de dependências de `useEffect`.
