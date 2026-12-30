# Obsidian Knowledge Harness

## Objetivo

Usar o Obsidian como memória curada para o Codex/AIOX, roteando cada solicitação para o menor conjunto de agentes capaz de resolvê-la. O primeiro laboratório é o Traffic Control Room no Traffic Hub.

## Camadas

1. **Curada/generalizada:** `HOME.md`, `bases/produtos-v4/`, `bases/cerebro-insights/`, `obsidian-vault/project-learnings/`, frameworks de tráfego e conhecimento operacional.
2. **Privada:** KBs de clientes, conversas, contratos, métricas identificáveis e notas de projeto.
3. **Comercializável:** padrões anonimizados, métodos e templates aprovados pelo agente de privacidade.

`_arquivo/` fica fora do escopo inicial. A implementação não cria banco vetorial: usa referências de arquivo, títulos, índices e contexto compilado.

## Roteamento

O `AIOX Master` continua coordenando. O roteador determinístico em `scripts/obsidian-harness.mjs` classifica complexidade, domínio, papéis, fases, política de escrita, orçamento e concorrência. A saída é uma rota por agente, não uma escolha única para a tarefa inteira.

O fluxo é:

```text
GOAL → DOMAIN → COMPLEXITY → BUDGET → CAPABILITY/MODEL → EFFORT → CONCURRENCY → ORDER → AGENTS → GATES → EVIDENCE → DONE/BLOCKED
```

`MODEL_ROUTES` mapeia papéis para capacidades (`fast-general`, `agentic-code`, `reasoning`, etc.). `scripts/agent-harness-provider-adapter.mjs` resolve a capacidade contra o catálogo do provider e degrada para `unknown` quando catálogo, saúde ou telemetria falham. IDs concretos de vendor pertencem ao adapter/configuração, não ao núcleo do router.

GREEN permite até 2 agentes; YELLOW, RED e UNKNOWN usam 1. RED bloqueia workflows amplos e pode retornar `DEFERRED_EXPENSIVE_TASK`. O effort automático fica entre low, medium e high; XHigh exige solicitação explícita.

Cada rota expõe `DISCOVERY_SUMMARY`, limites de `2` retries de implementação, `2` ciclos de review e `2` ciclos de QA. Falhas persistentes terminam em `BLOCKED`; DONE exige a lista de evidências e os quality gates aplicáveis.

O sincronizador de conversas usa `~/.codex/obsidian-sync-pending` como fila de segurança quando o processo em segundo plano não consegue gravar no vault. O estado pode ser consultado com `node scripts/obsidian-harness.mjs sync-health`; erros antigos no log não degradam o status quando existe uma sincronização posterior bem-sucedida.

Papéis novos:

- **Knowledge Curator:** monta `KnowledgePack`, elimina duplicidade e registra lacunas.
- **Traffic Decision Agent:** converte dados em restrição, evidência, próxima ação e revisão.
- **Product Strategist:** transforma padrões repetidos em hipóteses de produto com score reproduzível.
- **Privacy/Productization Reviewer:** impede que dados privados cheguem à camada comercial.

Papéis existentes de ICP, validação de campanha, tracking, Architect, Dev e QA são reutilizados.

## Contratos

```ts
type KnowledgePack = {
  scope: string[];
  sourceRefs: string[];
  facts: string[];
  unknowns: string[];
  privacyClass: 'private' | 'generalized';
  freshness?: string;
};

type TaskRoute = {
  complexity: 0 | 1 | 2 | 3 | 4;
  domains: string[];
  roles: string[];
  phases: string[];
  budget: { mode: 'green' | 'yellow' | 'red' | 'unknown'; maxConcurrency: number };
  strategy: { agents: Array<{ role: string; capability: string; model: string | null; reasoningEffort: string }> };
  discovery: { shared: boolean; artifact: string | null; rescanWholeRepo: boolean };
  writePolicy: 'read-only' | 'human-approved' | 'authorized';
};

type Decision = {
  goal: string;
  constraint: string;
  evidence: string[];
  action: string;
  confidence: number;
  reviewAt?: string;
};
```

## Guardrails

- Orçamento desconhecido usa concorrência 1; teto absoluto 2.
- XHigh nunca é selecionado automaticamente.
- Ações externas começam em read-only e exigem aprovação humana.
- MQL, SQL, receita ou conversão ausentes retornam `SEM DADO`.
- Cada decisão aponta evidência e origem.
- O GBrain deve ser consultado quando o MCP estiver disponível; nesta implementação a indisponibilidade é registrada como `UNKNOWN`.
- O harness de desenvolvimento permanece separado do futuro Product Agent Runtime.

## Uso

```bash
node scripts/obsidian-harness.mjs pack
node scripts/obsidian-harness.mjs route "audite o Growth Pack Control Room"
node scripts/obsidian-harness.mjs products
node scripts/obsidian-harness.mjs sync-health
node scripts/obsidian-harness.test.mjs
```

Para o CLI resolver IDs concretos, o adapter aceita catálogo e telemetria normalizados sem secrets:

```bash
AGENT_HARNESS_MODELS_JSON='[{"id":"code-model","capabilities":["agentic-code"]}]' \
AGENT_HARNESS_USAGE_JSON='{"mode":"green"}' \
node scripts/obsidian-harness.mjs route "implemente uma tela frontend"
```
