# Task: Obsidian Knowledge Harness

## Objetivo

Roteie uma solicitação usando o Obsidian curado e acione apenas os especialistas necessários.

## Execução

1. Rode `node scripts/obsidian-harness.mjs route "<objetivo>"`.
2. Leia somente as fontes do `KnowledgePack` necessárias ao domínio.
3. Use `knowledge-curator` primeiro para tarefas MEDIUM+.
4. Use `traffic-decision-agent` para Meta, Google, Growth Pack, CRM e funil.
5. Use `product-strategist` para hipóteses de produto.
6. Use `privacy-productization` antes de qualquer saída comercializável.
7. Entregue fontes, fatos, inferências, desconhecidos, decisão e próxima ação.

## Guardrails

- Não leia `_arquivo/`.
- Não exponha dados de cliente na camada generalizada.
- Não invente MQL, SQL, receita ou conversão.
- Não altere plataformas externas sem aprovação humana.
- Não faça fan-out acima do limite retornado pelo roteador.

## Validação

Rode `node scripts/obsidian-harness.test.mjs` e confirme que decisões sem evidência retornam `SEM DADO`.
