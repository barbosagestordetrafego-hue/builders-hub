---
date: 2026-09-15
hora: 10:50
tipo: conversa
tags: [conversa, aiox, gbrain, gstack, infraestrutura]
---

# Conversa — 2026-09-15 AIOX + GBrain + gstack

## Intenção do usuário

Verificar e deixar configurada a estrutura AIOX no Builders Hub, integrada ao GBrain e ao gstack.

## Resultado

- Node.js v24.14.0, Bun 1.4.2, Git 2.50.1 e Claude Code 2.1.71 estão disponíveis.
- `.aiox/`, `.aiox-core/` e `AGENTS.md` existem na raiz; o AIOX já estava inicializado, então não houve instalação duplicada.
- `@aiox-orchestrator` é compatibilidade para `@aiox-master`, pois o AIOX consolidou os agentes legados nesse arquivo.
- `@pm`, `@architect`, `@dev`, `@qa` e `@devops` passaram no carregamento atual do AIOX.
- `AGENTS.md` recebeu o mapa de agentes e o gate obrigatório de consulta `gbrain think` + `gbrain search` antes de planos ou alterações.
- O MCP do GBrain foi re-registrado em escopo de usuário com `MCP_STDIO=1` e `serve --surface verbs`; `claude mcp get gbrain` retornou `✓ Connected` e o handshake JSON-RPC respondeu `initialize` + `tools/list`.
- `/plan-ceo-review`, `/cso` e `/ship` estão disponíveis nas skills locais do gstack.
- A simulação do orquestrador verificou 1.928 arquivos Markdown e passou nos seis agentes mapeados.

## Gaps conhecidos

- A síntese do `gbrain think` permanece sem LLM porque não há `ANTHROPIC_API_KEY`; a recuperação textual funcionou.
- O validador legado `audit-agent-config.js` procura `.aiox-core/agents/` e falha nesse layout; o check atual de frontmatter também não reconhece o YAML embutido nativo dos agentes AIOX.
- O AIOX doctor retornou 12 PASS, 5 WARN e 1 FAIL. Os avisos incluem documentação de framework ausente, registry antigo, ausência de `.husky` e skills AIOX não projetadas no Claude; o FAIL é o denylist de caminhos absolutos existente no repositório.
- `claude mcp list` ainda apresenta uma falha na sondagem global, embora `claude mcp get gbrain` e o handshake direto estejam conectados; `n8n-mcp` também aparece falhando nessa sondagem.

## Links

- [[AGENTS|Instruções do projeto]]
- [[obsidian-vault/00-Mapa-do-Vault|Mapa vivo do Vault]]
- [[obsidian-vault/conversas/2026-09-15-sync-gbrain|Diagnóstico anterior do GBrain]]
