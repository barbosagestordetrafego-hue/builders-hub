# TASK CONTRACT — Sincronização Obsidian + Harness

## Goal

Capturar novas conversas no vault sem perda silenciosa quando o macOS bloquear o LaunchAgent e rotear esse diagnóstico pelo harness persistente.

## Current State

- O grafo do Obsidian funciona.
- O LaunchAgent `com.vitorbarbosa.builders-hub.codex-obsidian-sync` está ativo.
- O processo em segundo plano falha ao mover notas para `Documents` com `Operation not permitted`.
- A execução interativa do mesmo script consegue gravar no vault.
- O harness existente é determinístico, mas não classifica integrações nem expõe saúde do sincronizador.

## Scope

- Adicionar fila pendente em `~/.codex/obsidian-sync-pending`.
- Reaplicar pendentes quando o acesso ao vault voltar.
- Evitar reprocessamento e inundação do log para a mesma sessão sem mudança.
- Adicionar rota `integrations`/`qa` e comando `sync-health` ao harness.
- Registrar o contexto desta correção no vault.

## Non-Goals

- Não mover o vault.
- Não conceder permissões do macOS automaticamente.
- Não alterar campanhas, CRM ou o motor de decisões.

## Constraints

- Concorrência padrão 1, teto 2.
- Sem XHigh automático.
- Falhas de permissão não podem descartar a nota.
- Dados privados continuam fora do pack generalizado.

## Acceptance Criteria

- Falha de escrita gera pendente fora de `Documents`.
- Pendente é aplicado quando a gravação voltar.
- O loop não recria a mesma nota inalterada a cada ciclo.
- `sync-health` reporta bloqueio de permissão e fila.
- Rota do harness seleciona `integrations` + `qa` sem fan-out.
- O contexto deste chat existe em `obsidian-vault/conversas/`.

## Validation

- `node scripts/obsidian-harness.test.mjs`
- `node scripts/obsidian-harness.mjs sync-health`
- execução manual de uma sessão com `--file`
- verificação do LaunchAgent após instalar a cópia atualizada

## Rollback

Restaurar os dois scripts e remover apenas a fila `~/.codex/obsidian-sync-pending` se necessário.
