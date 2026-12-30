# Story — Roteamento do Agent Harness por modelo

**Status**: Done  
**Story ID**: 2026-09-21-agent-harness-model-routing  
**Assignee**: @dev  
**Created**: 2026-09-21

## Objetivo

Fazer o Agent Harness escolher agentes, capacidades de modelo, esforço, orçamento, concorrência e ordem de execução sem transformar o harness de desenvolvimento em runtime de IA do produto.

## Acceptance Criteria

- [x] Complexidade determinística de 0 a 4.
- [x] Domínios especializados são selecionados apenas quando relevantes.
- [x] `MODEL_ROUTES` centraliza capacidade e effort.
- [x] Provider adapter normaliza catálogo e orçamento sem expor segredos.
- [x] GREEN permite no máximo 2 concorrentes; demais estados usam 1.
- [x] RED bloqueia workflow caro e retorna estado de deferimento.
- [x] XHigh não é selecionado automaticamente.
- [x] Discovery compartilhado, limites de loop e estados DONE/BLOCKED existem na saída.
- [x] Self-check do harness passa.

## File List

- `scripts/obsidian-harness.mjs`
- `scripts/agent-harness-provider-adapter.mjs`
- `scripts/obsidian-harness.test.mjs`
- `docs/TASK_CONTRACT_AGENT_HARNESS_MODEL_ROUTING.md`
- `docs/architecture/obsidian-knowledge-harness.md`

## Validation

- [x] `node scripts/obsidian-harness.test.mjs` — aprovado.
- [x] `node scripts/obsidian-harness.mjs route "implemente uma tela frontend"` — JSON válido.
- [x] `node --check` nos dois scripts — aprovado.
- [x] `pack`, `products` e `sync-health` via CLI — aprovados.

## Dev Agent Record

- `npm test`, `npm run lint` e `npm run typecheck` não existem no `package.json`; não foram declarados como aprovados.

## Notes

- A consulta ao GBrain foi tentada, mas o PGlite está bloqueado pelo `gbrain serve` ativo; isso foi preservado como UNKNOWN, sem inventar contexto.
