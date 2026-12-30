---
date: 2026-09-16
hora: 15:41
tipo: conversa
tags: [conversa, gbrain, pglite, harness, aiox]
---

# Conversa — reparo do GBrain PGlite

## Intenção do usuário

Restaurar o GBrain antes de continuar outras tarefas, usando o `aiox-master` junto do Harness.

## Resumo

O GBrain estava com o transporte MCP fechado e um lock PGlite órfão. Após liberar o processo `gbrain serve`, o doctor identificou `wal-corruption-likely`: `stale postmaster.pid` e estado WAL/checkpoint inconsistente.

## Decisões e aprendizados

- O runtime PGlite estava saudável; o problema era o store local após shutdown incompleto.
- O reparo correto foi `gbrain pglite-repair --yes`, preservando os arquivos de dados e criando backup do WAL.
- Comandos do GBrain que acessam `~/.gbrain` precisam de acesso elevado neste ambiente; o sandbox mascara falhas de permissão como timeout de lock.
- A busca voltou a funcionar em modo keyword-only. Busca vetorial e embeddings continuam pendentes por falta de provider.

## Ações realizadas

- Reiniciado o processo `gbrain serve` travado.
- Movidos os locks órfãos identificados para `/private/tmp` como backup recuperável.
- Reparado o WAL em place.
- Doctor validado com `connection: ok` e 1162 páginas.
- Smoke test oficial `put → search → delete` aprovado.
- Configuração MCP Codex confirmada: `gbrain serve --surface verbs`.

## Arquivos e links relacionados

- [[AGENTS]]
- [[obsidian-vault/conversas/2026-09-16-configuracao-gbrain-100|Configuração anterior do GBrain]]
- [[.gbrain-source|Fonte do GBrain]]
- Backup local: `~/.gbrain/brain-live-v2.pglite.wal-repair-backup-1789583757381`
