# Story — Metodologia de eficiência de tokens do Agent Harness

**Status**: Done  
**Story ID**: 2026-09-24-agent-harness-token-efficiency  
**Assignee**: @dev  
**Created**: 2026-09-24

## Objetivo

Adotar no repositório a metodologia fornecida pelo usuário para reduzir custo por tarefa concluída sem reduzir qualidade, preservando o harness existente e adiando otimizações sem baseline.

## Acceptance Criteria

- [x] Texto original preservado em uma pasta própria.
- [x] Guia operacional explica a ordem de diagnóstico, medição, priorização e validação.
- [x] Baseline separa o que foi observado do que ainda não é medido.
- [x] `AGENTS.md` aponta para a metodologia em mudanças futuras do harness.
- [x] Nenhuma alteração especulativa foi feita no roteador ou no provider adapter.

## File List

- `docs/architecture/agent-harness-token-efficiency/README.md`
- `docs/architecture/agent-harness-token-efficiency/methodology-source.md`
- `AGENTS.md`
- `docs/stories/2026-09-24-agent-harness-token-efficiency.md`
- `obsidian-vault/conversas/2026-09-24-agent-harness-token-efficiency.md`

## Validation

- [ ] Telemetria de custo por tarefa — próxima story.
- [x] Self-check atual do harness executado após a documentação.

## Gaps

- O repositório ainda não registra billing type, cache hit, custo por tarefa ou qualidade antes/depois.
- A consulta CLI do GBrain foi bloqueada pelo `gbrain serve`; a consulta MCP funcionou com busca keyword-only.

