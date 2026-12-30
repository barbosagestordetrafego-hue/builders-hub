# TASK CONTRACT — Agent Harness com Roteamento por Modelo

## Goal

Refatorar o roteador determinístico do Agent Harness para selecionar domínio, complexidade, capacidade de modelo, esforço, orçamento, concorrência, ordem de execução e estado terminal por tarefa.

## Current State

- `scripts/obsidian-harness.mjs` já roteia domínio e complexidade básica.
- O orçamento é sempre `unknown`, a concorrência sempre 1 e os modelos não são resolvidos por capacidade.
- O AIOX já possui providers de execução em `.aiox-core/infrastructure/integrations/ai-providers/`; o novo roteador não deve duplicar essa camada.
- O GBrain está configurado, mas a consulta nesta sessão foi bloqueada pelo PGlite já aberto pelo processo `gbrain serve`; contexto ausente permanece `UNKNOWN`.

## Scope

- Complexity Router 0–4.
- Domínios mínimos de frontend, ui-ux, backend, database, integrations, crm-domain, security, qa, infrastructure e architecture, preservando as rotas de conhecimento existentes.
- `MODEL_ROUTES` por capacidade e esforço, sem IDs de vendor hard-coded no núcleo.
- Adapter injetável para catálogo de modelos, saúde e telemetria normalizada.
- Budget policy GREEN/YELLOW/RED/UNKNOWN, hard cap 2, sem XHigh automático.
- Discovery compartilhado, limites de retry/review/QA, escalonamento por evidência e evidências antes de DONE.

## Non-Goals

- Executar chamadas de modelo ou alterar providers existentes.
- Criar runtime de IA do produto CRM.
- Criar banco, RAG ou nova dependência.
- Alterar campanhas, CRM, mensagens externas ou integrações de produção.

## Constraints

- Mudança de harness, independente do runtime de produto.
- CLI first; provider secrets não entram em arquivos do projeto.
- RED bloqueia workflow amplo e retorna `DEFERRED_EXPENSIVE_TASK` para complexidade 3+.
- Implementação automatizada continua sujeita a budget ceiling, story binding e intent scan do AIOX.

## Existing Components

- `scripts/obsidian-harness.mjs`
- `scripts/obsidian-harness.test.mjs`
- `.aiox-core/infrastructure/integrations/ai-providers/`
- `.aiox-core/core/permissions/dispatch-governance.js`

## Acceptance Criteria

- [x] Roteamento por domínio e complexidade 0–4.
- [x] Roteamento por capacidade de modelo com adapter separado.
- [x] Budget GREEN/YELLOW/RED/UNKNOWN e hard cap 2.
- [x] Sem XHigh automático; escalonamento e limites de loop explícitos.
- [x] Discovery compartilhado e instrução contra rescan integral.
- [x] Estados DONE/BLOCKED e evidência obrigatória expostos na rota.
- [x] Comandos anteriores `pack`, `products` e `sync-health` preservados.

## Validation

- `node scripts/obsidian-harness.test.mjs`
- `node scripts/obsidian-harness.mjs route "implemente uma tela frontend"`
- `node --check` não se aplica a ESM com imports; o self-check cobre importação e execução.

## Rollback

Reverter `scripts/obsidian-harness.mjs`, remover `scripts/agent-harness-provider-adapter.mjs` e retirar esta documentação; os comandos anteriores permanecem no mesmo script.
