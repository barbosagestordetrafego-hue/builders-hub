# Agent Harness — eficiência de tokens

## Status

Metodologia adotada como referência para mudanças futuras no harness. A implementação de otimizações de custo ainda está em diagnóstico porque o repositório não registra, hoje, custo por tarefa, tokens por tipo de cobrança ou cache hits.

## Fonte

- [`methodology-source.md`](./methodology-source.md) — texto original fornecido pelo usuário.
- Harness atual: [`scripts/obsidian-harness.mjs`](../../../scripts/obsidian-harness.mjs), [`scripts/agent-harness-provider-adapter.mjs`](../../../scripts/agent-harness-provider-adapter.mjs) e [`docs/architecture/obsidian-knowledge-harness.md`](../obsidian-knowledge-harness.md).

## Como esta metodologia será usada

Antes de alterar o Agent Harness:

1. Mapear montagem de requests, prompt, ferramentas, histórico, compactação, retrieval e subagentes.
2. Medir por tarefa, separando tokens de saída, entrada não cacheada e entrada cacheada.
3. Classificar cada instrução como manter, reescrever, remover ou mover para contexto descobrível.
4. Priorizar mudanças por gasto removível e risco de qualidade.
5. Aplicar diretamente apenas telemetria, serialização/cache determinísticos, preservação de raciocínio e correções de erro recorrente.
6. Colocar mudanças de prompt, offloading de ferramentas, compactação e formato de saída atrás de flag ou proposta.
7. Propor mudanças de modelo, esforço, roteamento e divisão de agentes até haver evidência suficiente.

O critério é custo por tarefa concluída, não tokens por request. Nenhuma redução será aceita se houver queda mensurável de qualidade.

## Baseline conhecido

| Área | Estado atual | Lacuna |
|---|---|---|
| Roteamento | Determinístico, com domínio, complexidade, orçamento, esforço e concorrência | Não mede custo de execução por tarefa |
| Provider adapter | Normaliza modelos e orçamento | Não expõe preços, billing type ou cache hit |
| Tool output | CLI e artefatos locais já existem | Não há política geral para persistir saídas grandes e retornar só caminho/tamanho/cauda |
| Prompt/contexto | Instruções distribuídas em `AGENTS.md`, `CLAUDE.md`, `.aiox-core` e projeções | Não há inventário de tokens por seção nem renderização comparável |
| Evals | Self-check determinístico do harness | Não há conjunto fixo de tarefas reais com custo e qualidade antes/depois |
| GBrain | Memória consultável via MCP | Busca desta adoção degradou para keyword-only; o CLI estava bloqueado pelo `gbrain serve` ativo |

Essas lacunas são desconhecidas, não resultados nulos. Não devem ser preenchidas com estimativas inventadas.

## Próximo incremento seguro

Criar uma story separada para telemetria mínima por tarefa e uma amostra fixa de tarefas representativas. Só depois disso decidir se há uma otimização que valha entrar no código.

