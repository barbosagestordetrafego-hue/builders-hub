# Builders Hub

## Memória ativa

- **Protocolo T:** projeto de melhoria do agente comercial de pré-qualificação no Datacrazy; atendimento humano principal por **Denise Alves**; pipeline **Vendas**.
- Prompt original preservado em [`memory/projects/protocolo-t-prompt-pre-qualificacao.md`](memory/projects/protocolo-t-prompt-pre-qualificacao.md).
- Prompt revisado, auditor e plano de testes em `bases/protocolo-t-agentes/`.
- Glossário do projeto em [`memory/glossary.md`](memory/glossary.md).

Este repositorio e o hub open-source de skills de IA da V4. Funciona como base de trabalho pessoal + biblioteca compartilhada de skills.

## Navegacao web e Google pelo Aside Browser

- Para qualquer tarefa de navegador, especialmente Google Chrome, Gmail, Drive, Docs, Sheets, Calendar, YouTube ou NotebookLM, use o Aside Browser primeiro.
- Nunca utilize ferramentas `mcp__claude-in-chrome__*`.
- Nao use gstack `/browse` nem Playwright MCP como caminho padrao para tarefas Google. So use como fallback quando o Aside nao conseguir executar ou quando o usuario pedir explicitamente.
- A conta Google de trabalho padrao e `barbosa.vitor@v4company.com`; confirme as contas conectadas e use o `uid` correto antes de operar Gmail ou outro produto Google.
- Antes de executar uma tarefa de cliente, leia o contexto da raiz e a KB do cliente em `squads/{squad}/clientes/{cliente}/`, incluindo `CLAUDE.md`, `links.md` e `mission-control/` quando existirem.
- Siga o procedimento completo em [`docs/aside-browser-workflow.md`](./docs/aside-browser-workflow.md).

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

**Regra de descoberta (nao negociavel):** se voce nao acha uma skill digitando o prefixo do seu papel, ela esta com o nome errado — nao e problema de busca. Toda skill de trabalho tem que responder ao filtro do papel dela. Skill sem prefixo so existe na lista de base abaixo.

## Skills arquivadas

`.claude/skills-arquivo/` (espelhado em `.agents/skills-arquivo/`) guarda skills que sairam do autocomplete mas continuam no disco:

- **Dev/AIOX** (15) — develop-story, full-sdc, review-story, wave-execute, coderabbit-review, apply-qa-fixes, close-story, validate-story-draft, aiox-commit, checklist-runner, architect-first, mcp-builder, skill-creator, synapse, tech-search
- **Design genericas** (8) — design, design-system, banner-design, brand, ui-styling, ui-ux-pro-max, slides, geral-frontend-design. A `designer-criar-lp` le esses arquivos sob demanda.

Pra reativar qualquer uma: `mv .claude/skills-arquivo/{nome} .claude/skills/{nome}` (e espelhe em `.agents/`).

Consulte [REGISTRY.md](./REGISTRY.md) pra ver tudo que o time ja compartilhou. Pra contribuir veja [CONTRIBUTING.md](./CONTRIBUTING.md).

## Recursos Consolidados

### 📊 Notebook LM — Cases V4 (SaaS/CRM)
**URL (PRIVADO):** https://notebooklm.google.com/notebook/40987247-8d8d-4b0a-b663-279e42dae977

**Conteúdo:** Compilado de todos os cases SaaS/CRM da V4 com dados consolidados:
- CPL (Custo Por Lead) por cliente e canal
- Taxa de MQL (Lead → MQL %)
- Taxa de Conversão (MQL → SQL %)
- Ticket Médio Mensal
- CAC (Custo de Aquisição por Cliente)
- ROI de Campanhas
- Ciclo de Venda
- Performance por Vertical/Segmento
- Benchmarks por Canal (Google Search, Meta Ads, PMAX, Video, Indicação)

**Status:** Privado (requer autenticação Google). **AÇÃO:** Mudar permissão pra "Qualquer pessoa com o link" OU integrar dados em Google Sheets/Docs compartilhado pra acesso automático.

**Uso:** Quando trabalhar com Multidados ou qualquer caso SaaS/CRM, consulte este Notebook pra comparar CPL, MQL rate, ticket vs benchmarks de mercado.

---

## Skill routing

When the user's request matches an available skill, invoke it via the Skill tool. When in doubt, invoke the skill.

Key routing rules:
- Product ideas/brainstorming → invoke /office-hours
- Strategy/scope → invoke /plan-ceo-review
- Architecture → invoke /plan-eng-review
- Design system/plan review → invoke /design-consultation or /plan-design-review
- Full review pipeline → invoke /autoplan
- Bugs/errors → invoke /investigate
- QA/testing site behavior → invoke /qa or /qa-only
- Code review/diff check → invoke /review
- Visual polish → invoke /design-review
- Ship/deploy/PR → invoke /ship or /land-and-deploy
- Save progress → invoke /context-save
- Resume context → invoke /context-restore
- Author a backlog-ready spec/issue → invoke /spec

## Regras

- Sempre responda em portugues brasileiro.
- Quando o usuario pedir pra trabalhar com um cliente, entre em `squads/{squad}/clientes/{cliente}/` (caminho obrigatorio — cliente sempre dentro de squad). Pra projeto/area, use `bases/{projeto}/`.
- Nao invente dados. Se nao tem a informacao na KB, diga que nao tem.
- **Google e navegador:** para qualquer tarefa que exija entrar, navegar ou operar um site, especialmente Google/Gmail/Drive/Docs/Sheets/Calendar/YouTube/NotebookLM, comece pelo Aside Browser. A conta de trabalho padrao e `barbosa.vitor@v4company.com`; confirme o `uid` antes de operar produtos Google. Consulte [`docs/aside-browser-workflow.md`](./docs/aside-browser-workflow.md) e [`.claude/rules/aside-browser-google.md`](./.claude/rules/aside-browser-google.md). Use MCP/API/skills especificas depois apenas quando houver motivo concreto, como consulta estruturada, grande volume ou limitacao do navegador.
- Quando o usuario fizer algo complexo, processual ou que ficou bom, sugira: "Isso ficou bom. Quer transformar em skill pra reutilizar? Roda /criador-de-skills. Quando estiver redonda, roda /compartilhar-skill pra o time usar tambem".
- **Duplo-write obrigatorio**: toda skill criada/editada deve existir identica em `.claude/skills/{nome}/` E `.agents/skills/{nome}/`. `/criador-de-skills` faz isso automaticamente; se voce editar manualmente, espelhe nos dois. `/sync-hub` tambem re-espelha apos pull.
- **Prefixo obrigatorio** em skills contribuidas: `{prefixo}-{nome}`. Prefixo pode ser de papel (geral/gt/designer/copy/account/coord) ou de fonte (v4mos/google/ga4/meta/hubspot/kommo/shopify/tray). Skills de base (onboarding, contexto, sync-hub, criador-de-skills, compartilhar-skill, novo-squad, novo-cliente, novo-projeto) sao excecao e ficam sem prefixo.
- Nunca commitar arquivos de `squads/` ou `bases/` — sao pessoais, ficam no `.gitignore` (so os templates `_template-*` sobem).
- Nunca editar `REGISTRY.md` a mao — e auto-gerado pelo script `scripts/build-registry.py` e pela GitHub Action.
- Se o fluxo git/gh quebrar em qualquer skill (sync, compartilhar, push), oriente rodar `/onboarding` de novo — os checks de setup sao a primeira coisa que ele faz.
