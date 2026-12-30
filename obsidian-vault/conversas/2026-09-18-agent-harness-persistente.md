---
date: 2026-09-18
hora: 09:38
tipo: conversa
tags: [conversa, harness, codex]
---

# Conversa — 2026-09-18 09:38

## Intenção do usuário

Aplicar o agente do pacote `agent-harness-skills.zip` para operar persistentemente nas sessões.

## Resumo

Os documentos anexados descrevem um pacote de skills de harness para desenvolvimento: bootstrap, roteamento adaptativo e adaptadores de provedores. A solicitação do usuário foi interpretada como instalação global no Codex, não como implementação de um runtime de IA no produto.

## Decisões e aprendizados

- Instalar as três skills no escopo global `~/.codex/skills`.
- Ativar a política por meio de `~/.codex/AGENTS.md`, com classificação de complexidade, descoberta compartilhada, execução sequencial por padrão, limite de concorrência 2 e sem XHigh automático.
- Manter adaptadores de provedores opcionais e sem credenciais em arquivos do projeto.
- A consulta ao GBrain via CLI ficou limitada porque o servidor MCP já mantém o banco PGlite aberto; nenhum contexto ausente foi inventado.

## Ações realizadas

- Instaladas `agent-harness-bootstrap`, `adaptive-agent-harness` e `agent-provider-adapters` globalmente.
- Atualizado `~/.codex/AGENTS.md` para carregar a política em novas sessões.

## Arquivos e links relacionados

- `~/.codex/AGENTS.md`
- `~/.codex/skills/agent-harness-bootstrap/SKILL.md`
- `~/.codex/skills/adaptive-agent-harness/SKILL.md`
- `~/.codex/skills/agent-provider-adapters/SKILL.md`
- `/Users/vitorbarbosa/Downloads/agent-harness-skills.zip`
