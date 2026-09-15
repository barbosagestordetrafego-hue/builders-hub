---
date: 2026-09-15
hora: 09:40
tipo: conversa
tags: [conversa, captura, sync-gbrain]
---

# Conversa — 2026-09-15 09:40 sync-gbrain

## Intenção do usuário

Sincronizar o projeto e o Obsidian em `obsidian-vault/` com `/sync-gbrain --full`, excluindo credenciais, arquivos `.env` e caches.

## Resumo

O pré-voo encontrou o CLI `gbrain` instalado, mas o engine PGlite está com configuração quebrada (`gbrain_local_status: broken-config`). A skill exige interromper o reindex antes do orquestrador para evitar sincronização parcial.

## Decisões e aprendizados

- O mapa local do Obsidian pode ser atualizado com `scripts/sync-obsidian-vault.sh`, que indexa somente arquivos Markdown.
- Arquivos `.env`, tokens fora de Markdown, binários e caches não entram nesse mapa.
- O reindex completo do gbrain depende de reparar a configuração local com `/setup-gbrain` ou recriar o engine PGlite.

## Ações realizadas

- Regenerado `obsidian-vault/00-Mapa-do-Vault.md`.
- Confirmado que o mapa não contém caminhos `.env`, `cache`, `caches` ou `__pycache__`.
- Não executado `/sync-gbrain --full` enquanto o engine permanecer quebrado.

## Arquivos e links relacionados

- [[obsidian-vault/00-Mapa-do-Vault|Mapa vivo do Vault]]
- [[scripts/sync-obsidian-vault|Script de sincronização do Obsidian]]
- [[AGENTS|Instruções do projeto]]
