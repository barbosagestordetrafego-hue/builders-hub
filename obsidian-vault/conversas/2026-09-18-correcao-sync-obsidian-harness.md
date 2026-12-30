---
date: 2026-09-18
tipo: conversa
tags: [conversa, obsidian, sincronização, harness, diagnóstico]
status: validado operacionalmente
---

# Correção do sincronizador do Obsidian + harness

## Intenção

Registrar o contexto desta conversa e corrigir o gap que impedia novas sessões do Codex de aparecerem automaticamente no vault.

## Evidências

- O grafo do Obsidian funciona e reconheceu a teia temporária criada para teste.
- O LaunchAgent `com.vitorbarbosa.builders-hub.codex-obsidian-sync` está ativo.
- O processo em segundo plano falhava ao mover notas de `/private/tmp` para `Documents` com `Operation not permitted`.
- O mesmo script gravou uma sessão quando executado interativamente.
- O GBrain não foi consultado nesta execução porque o servidor MCP mantém o banco PGlite bloqueado para a CLI.

## Correção aplicada

- O sincronizador agora guarda notas e o índice em `~/.codex/obsidian-sync-pending` quando o macOS bloqueia o vault.
- Pendentes são reaplicados automaticamente quando a escrita volta.
- Sessões inalteradas não são recriadas a cada ciclo.
- O harness ganhou rota `integrations`, gate `sync-health` e diagnóstico `node scripts/obsidian-harness.mjs sync-health`.
- O fluxo continua com descoberta compartilhada, concorrência 1 e sem XHigh automático.

## Estado atual

- Teste da fila pendente: aprovado em vault temporário sem permissão e depois com permissão restaurada.
- Self-check do harness: aprovado.
- A cópia usada pelo LaunchAgent foi atualizada e o agente foi reiniciado.
- Uma sessão existente foi tocada para forçar o ciclo: o LaunchAgent regravou a nota no vault, a fila permaneceu vazia e o agente continuou ativo.
- Os 4.661 erros antigos permanecem no log; o health check agora os trata como históricos quando há uma sincronização posterior bem-sucedida.

## Próximo passo

Continuar observando `node scripts/obsidian-harness.mjs sync-health`; o status esperado agora é `healthy`, com `pendingCount: 0`.

## Referências

- [[2026-09-16-verificacao-obsidian-gbrain]]
- [[2026-09-15-auditoria-obsidian]]
- [[obsidian-vault/conversas/codex/rollout-2026-09-18T10-14-35-01a0b4a7-9014-7b51-a362-374d4c58a652|Histórico automático desta conversa]]
- [[docs/TASK_CONTRACT_OBSIDIAN_SYNC_HARNESS]]
- [[scripts/obsidian-harness]]
- [[scripts/sync-codex-chats-to-obsidian]]
