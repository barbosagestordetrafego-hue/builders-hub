# Builders Hub

Este repositorio e o hub open-source de skills de IA da V4. Funciona como base de trabalho pessoal + biblioteca compartilhada de skills.

## Mapa dos projetos

- Antes de escolher um checkout ou mover arquivos, consulte [`PROJECT-MAP.md`](PROJECT-MAP.md), que separa Builders Hub, bases locais de clientes e o repositório RIS Tracking.

## Como funciona

- `.claude/skills/` e `.agents/skills/` — skills disponiveis (espelhadas pra funcionar no Claude Code e Anti-Gravity)
- `squads/` e `bases/` — Knowledge Bases pessoais do usuario (gitignored, ficam locais)
  - **Padrao obrigatorio:** `squads/{squad}/clientes/{cliente}/`. Toda KB de cliente vive dentro de um squad. Cliente solto, fora de squad, NAO existe — `/novo-cliente` recusa criar.
  - `squads/{squad}/` — cada squad tem `README.md` com membros, `CLAUDE.md` com contexto e `docs/` com acordos do time. Crie squad com `/novo-squad` antes do primeiro cliente.
  - `squads/{squad}/clientes/{cliente}/` — cada cliente tem `calls/` (transcripts brutos), `checkins/` (pautas, ensaios e reviews), `docs/`, `campanhas/`, `mission-control/` (estado vivo), `links.md` (recursos recorrentes — NotebookLM, Drive, site, etc) e `CLAUDE.md`/`AGENTS.md` proprios.
  - `bases/{projeto}/` — KBs de qualquer outra area (docs, dados, referencias) que nao sao cliente.
- Cada KB pode ter um CLAUDE.md/AGENTS.md proprio (gerado por `/contexto`). Leia ele primeiro quando trabalhar naquele contexto.
- `REGISTRY.md` — catalogo auto-gerado de todas as skills compartilhadas, agrupado por papel

## Skills de setup/fluxo (base)

- `/onboarding` — Guia a primeira configuracao. Valida git/gh 100% e depois instala dependencias. Roda sempre que algo do setup quebrar.
- `/sync-hub` — Puxa as skills compartilhadas mais recentes do repo remoto.
- `/compartilhar-skill` — Empacota uma skill local e abre PR pro hub publico.
- `/criador-de-skills` — Cria skill nova com prefixo de papel obrigatorio.
- `/contexto` — Le tudo numa KB, gera CLAUDE.md/AGENTS.md e atualiza Mission Control quando for cliente.
- `/novo-squad` — Cria pasta de squad com README de membros (rode antes do primeiro cliente).
- `/novo-cliente` · `/novo-projeto` — Cria pasta de KB com estrutura padrao. `/novo-cliente` agora pede o squad e coleta links uteis (NotebookLM, Drive, site, outros) que ficam em `links.md`.
- `/geral-brainstormar-sobre-minha-funcao` — Descobre onde IA agrega mais valor no dia a dia.
- `/geral-sabatina` — Stress-test de planos.
- `/geral-frontend-design` — Gera interfaces frontend de alta qualidade (pra skills que produzem UI).

## Skills compartilhadas (hub)

Toda skill compartilhada pelo time segue o padrao `{prefixo}-{nome}`. Dois tipos de prefixo:

- **Papeis** (skills que entregam trabalho final, agrupadas por quem usa): `geral-*` · `gt-*` · `designer-*` · `copy-*` · `account-*` · `coord-*`
- **Fontes** (skills que puxam dados de integracoes externas, reutilizaveis por outras): `v4mos-*` · `google-*` · `ga4-*` · `meta-*` · `hubspot-*` · `kommo-*` · `shopify-*` · `tray-*`

- Dica: pra ver so as skills do seu papel, digita `/gt`, `/designer`, `/account`, `/copy`, `/coord` ou `/geral` no Claude Code — o autocomplete filtra pelo prefixo. `geral-*` sao skills que qualquer papel usa.

Consulte [REGISTRY.md](./REGISTRY.md) pra ver tudo que o time ja compartilhou. Pra contribuir veja [CONTRIBUTING.md](./CONTRIBUTING.md).

## Regras

- Sempre responda em portugues brasileiro.
- Quando o usuario pedir pra trabalhar com um cliente, entre em `squads/{squad}/clientes/{cliente}/` (caminho obrigatorio — cliente sempre dentro de squad). Pra projeto/area, use `bases/{projeto}/`.
- Nao invente dados. Se nao tem a informacao na KB, diga que nao tem.
- **Google e navegador:** para qualquer tarefa que exija entrar, navegar ou operar um site, especialmente Google/Gmail/Drive/Docs/Sheets/Calendar/YouTube/NotebookLM, comece pelo Aside Browser. A conta de trabalho padrao e `barbosa.vitor@v4company.com`; confirme o `uid` antes de operar produtos Google. Consulte [`docs/aside-browser-workflow.md`](./docs/aside-browser-workflow.md) e a regra [`.claude/rules/aside-browser-google.md`](./.claude/rules/aside-browser-google.md). Use MCP/API/skills especificas depois apenas quando houver motivo concreto, como consulta estruturada, grande volume ou limitacao do navegador.
- Quando o usuario fizer algo complexo, processual ou que ficou bom, sugira: "Isso ficou bom. Quer transformar em skill pra reutilizar? Roda /criador-de-skills. Quando estiver redonda, roda /compartilhar-skill pra o time usar tambem".
- **Duplo-write obrigatorio**: toda skill criada/editada deve existir identica em `.claude/skills/{nome}/` E `.agents/skills/{nome}/`. `/criador-de-skills` faz isso automaticamente; se voce editar manualmente, espelhe nos dois. `/sync-hub` tambem re-espelha apos pull.
- **Prefixo obrigatorio** em skills contribuidas: `{prefixo}-{nome}`. Prefixo pode ser de papel (geral/gt/designer/copy/account/coord) ou de fonte (v4mos/google/ga4/meta/hubspot/kommo/shopify/tray). Skills de base (onboarding, contexto, sync-hub, criador-de-skills, compartilhar-skill, novo-squad, novo-cliente, novo-projeto) sao excecao e ficam sem prefixo.
- Nunca commitar arquivos de `squads/` ou `bases/` — sao pessoais, ficam no `.gitignore` (so os templates `_template-*` sobem).
- Nunca editar `REGISTRY.md` a mao — e auto-gerado pelo script `scripts/build-registry.py` e pela GitHub Action.
- Se o fluxo git/gh quebrar em qualquer skill (sync, compartilhar, push), oriente rodar `/onboarding` de novo — os checks de setup sao a primeira coisa que ele faz.

---

<!-- AIOX-MANAGED SECTIONS -->
<!-- These sections are managed by AIOX. Edit content between markers carefully. -->
<!-- Your custom content above will be preserved during updates. -->

<!-- AIOX-MANAGED-START: core -->
## Core Rules

1. Siga a Constitution em `.aiox-core/constitution.md`
2. Priorize `CLI First -> Observability Second -> UI Third`
3. Trabalhe por stories em `docs/stories/`
4. Nao invente requisitos fora dos artefatos existentes
<!-- AIOX-MANAGED-END: core -->

<!-- AIOX-MANAGED-START: quality -->
## Quality Gates

- Rode `npm run lint`
- Rode `npm run typecheck`
- Rode `npm test`
- Atualize checklist e file list da story antes de concluir
<!-- AIOX-MANAGED-END: quality -->

<!-- AIOX-MANAGED-START: codebase -->
## Project Map

- Core framework: `.aiox-core/`
- CLI entrypoints: `bin/`
- Shared packages: `packages/`
- Tests: `tests/`
- Docs: `docs/`
<!-- AIOX-MANAGED-END: codebase -->

<!-- AIOX-MANAGED-START: commands -->
## Common Commands

- `npm run sync:ide`
- `npm run sync:ide:check`
- `npm run sync:skills:codex`
- `npm run sync:skills:codex:global` (opcional; neste repo o padrao e local-first)
- `npm run validate:structure`
- `npm run validate:agents`
<!-- AIOX-MANAGED-END: commands -->

<!-- AIOX-MANAGED-START: shortcuts -->
## Agent Shortcuts

Preferencia de ativacao no Codex CLI:
1. Use `/skills` e selecione `aiox-<agent-id>` vindo de `.codex/skills` (ex.: `aiox-architect`)
2. Se preferir, use os atalhos abaixo (`@architect`, `/architect`, etc.)

Interprete os atalhos abaixo carregando o arquivo correspondente em `.aiox-core/development/agents/` (fallback: `.codex/agents/`), renderize o greeting via `generate-greeting.js` e assuma a persona ate `*exit`:

- `@architect`, `/architect`, `/architect.md` -> `.aiox-core/development/agents/architect.md`
- `@dev`, `/dev`, `/dev.md` -> `.aiox-core/development/agents/dev.md`
- `@qa`, `/qa`, `/qa.md` -> `.aiox-core/development/agents/qa.md`
- `@pm`, `/pm`, `/pm.md` -> `.aiox-core/development/agents/pm.md`
- `@po`, `/po`, `/po.md` -> `.aiox-core/development/agents/po.md`
- `@sm`, `/sm`, `/sm.md` -> `.aiox-core/development/agents/sm.md`
- `@analyst`, `/analyst`, `/analyst.md` -> `.aiox-core/development/agents/analyst.md`
- `@devops`, `/devops`, `/devops.md` -> `.aiox-core/development/agents/devops.md`
- `@data-engineer`, `/data-engineer`, `/data-engineer.md` -> `.aiox-core/development/agents/data-engineer.md`
- `@ux-design-expert`, `/ux-design-expert`, `/ux-design-expert.md` -> `.aiox-core/development/agents/ux-design-expert.md`
- `@squad-creator`, `/squad-creator`, `/squad-creator.md` -> `.aiox-core/development/agents/squad-creator.md`
- `@aiox-master`, `/aiox-master`, `/aiox-master.md` -> `.aiox-core/development/agents/aiox-master.md`
- `@aiox-orchestrator` -> alias compatível de `@aiox-master`; o agente legado foi consolidado em `.aiox-core/development/agents/aiox-master.md`
<!-- AIOX-MANAGED-END: shortcuts -->

## AIOX Agent Team

- `@aiox-orchestrator` / `@aiox-master`: orquestração, governança e roteamento
- `@pm`: requisitos, PRDs e escopo
- `@architect`: arquitetura e decisões técnicas
- `@dev`: implementação
- `@qa`: testes e veredito de qualidade
- `@devops`: deploy, manutenção e operações remotas do Git

## AIOX + GBrain Memory Gate

- Regra estrita: antes de propor qualquer plano ou alteração em qualquer projeto, o agente DEVE consultar a memória do GBrain via MCP, usando `gbrain think "<pergunta>"` e `gbrain search "<termos>"` (ou as ferramentas MCP equivalentes).
- O agente deve considerar os resultados recuperados, registrar limitações como lock PGlite, ausência de provider ou falta de síntese LLM, e não inventar contexto ausente.
- Se a consulta não puder ser executada, o agente deve reportar o bloqueio e resolver a integração antes de propor ou aplicar mudanças.

## Registro no Obsidian

- O vault do Obsidian é a raiz deste repositório; use `HOME.md` e `obsidian-vault/00-Mapa-do-Vault.md` como portas de entrada.
- Em conversas que gerem decisão, entrega, mudança de arquivo ou próximo passo, registre um resumo em `obsidian-vault/conversas/` usando `obsidian-vault/templates/nota-conversa.md`.
- Conecte o resumo a projetos, clientes e bases com backlinks `[[...]]`; não sobrescreva reflexões pessoais.

## GBrain Configuration (configured by /setup-gbrain)
- Mode: local-stdio
- Engine: pglite
- Config file: ~/.gbrain/config.json (mode 0600)
- Setup date: 2026-09-15
- MCP registered: yes (user scope)
- Artifacts sync: full
- Current repo policy: read-write

## GBrain Search Guidance (configured by /sync-gbrain)
<!-- gstack-gbrain-search-guidance:start -->

GBrain is set up and synced on this machine. The agent should prefer gbrain
over Grep when the question is semantic or when you don't know the exact
identifier yet.

**This worktree is pinned to a worktree-scoped code source** via the
`.gbrain-source` file in the repo root (kubectl-style context).
`gbrain code-def`, `code-refs`, `code-callers`, `code-callees`, `search`, and
`query` from anywhere under this worktree route to that source by default —
no `--source` flag needed (gbrain >= 0.41.38.0; on older gbrain the call-graph
commands need `--source "$(cat .gbrain-source)"`). Conductor sibling worktrees
of the same repo each have their own pin and their own indexed pages, so
semantic results match the code on disk here.

Call-graph queries (`code-callers`/`code-callees`) also need the graph to be
built first — run `/sync-gbrain --dream` (or `--full`) if they return
`count: 0`. This only works if this source's gbrain schema pack extracts code
symbols; on a non-code-aware pack `--dream` completes but the graph stays empty
and reports a WARN. `code-def`/`code-refs` need the same extraction.

Two indexed corpora available via the `gbrain` CLI:
- This worktree's code (auto-pinned via `.gbrain-source`).
- `~/.gstack/` curated memory (registered as `gstack-brain-<user>` source via
  the existing federation pipeline).

Prefer gbrain when:
- "Where is X handled?" / semantic intent, no exact string yet:
    `gbrain search "<terms>"` or `gbrain query "<question>"`
- "Where is symbol Y defined?" / symbol-based code questions:
    `gbrain code-def <symbol>` or `gbrain code-refs <symbol>`
- "What calls Y?" / "What does Y depend on?":
    `gbrain code-callers <symbol>` / `gbrain code-callees <symbol>`
- "What did we decide last time?" / past plans, retros, learnings:
    `gbrain search "<terms>" --source gstack-brain-<user>`

Grep is still right for known exact strings, regex, multiline patterns, and
file globs. Run `/sync-gbrain` after meaningful code changes; for ongoing
auto-sync across all worktrees, run `gbrain autopilot --install` once per
machine — gbrain's daemon handles incremental refresh on a schedule.

Safety: don't run `/sync-gbrain` while `gbrain autopilot` is active — the
orchestrator refuses destructive source ops when it detects a running autopilot
to avoid racing it (#1734). Prefer registering user repos with `gbrain sources
add --path <dir>` (no `--url`): URL-managed sources can auto-reclone, and the
sync code walk for them requires an explicit `--allow-reclone` opt-in.

<!-- gstack-gbrain-search-guidance:end -->

## Facts

<!--- gbrain:facts:begin -->

| # | claim | kind | confidence | visibility | notability | valid_from | valid_until | source | context |
|---|-------|------|------------|------------|------------|------------|-------------|--------|---------|
| 1 | O usuário quer que análises de tráfego pago sigam cinco fases: cálculo reproduzível por código; no mínimo três hipóteses concorrentes; auditoria crítica de amostra, sazonalidade e plataforma; restrição dominante via TOC com guardrails; e registro do experimento para feedback posterior. | preference | 1.0 | world | medium | 2026-09-17 |  | conversa com o usuário em 2026-09-17 |  |
| 2 | O usuário prefere escrita natural, clara e direta em português brasileiro, sem travessões (— ou –), especialmente nos textos produzidos pela IA. Reformular com pontos, vírgulas, dois-pontos ou parênteses. | preference | 1.0 | world | medium | 2026-09-30 |  | conversa com o usuário em 2026-09-30 | Aplicar em respostas e materiais. |
<!--- gbrain:facts:end -->

## Metodologia de eficiência do Agent Harness

- Mudanças no harness devem seguir [`docs/architecture/agent-harness-token-efficiency/README.md`](./docs/architecture/agent-harness-token-efficiency/README.md): mapear e medir por tarefa antes de otimizar.
- O texto de referência está em [`methodology-source.md`](./docs/architecture/agent-harness-token-efficiency/methodology-source.md); não otimizar prompt, ferramentas, compactação ou roteamento sem baseline e validação de qualidade.
