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

O pré-voo encontrou o CLI `gbrain` instalado, mas o processo `gbrain serve` mantinha o engine PGlite ocupado. Depois de encerrar o processo concorrente, o setup e o sync foram concluídos com avisos de qualidade conhecidos.

## Decisões e aprendizados

- O mapa local do Obsidian pode ser atualizado com `scripts/sync-obsidian-vault.sh`, que indexa somente arquivos Markdown.
- Arquivos `.env`, tokens fora de Markdown, binários e caches não entram nesse mapa.
- A fonte existente `default` não pode ser duplicada nem arquivada enquanto for a fonte padrão; o worktree foi pinado nela com `.gbrain-source`.
- O pack `gbrain-everything` habilita as fases de engenharia, mas embeddings ainda dependem de um provider configurado.

## Ações realizadas

- Regenerado `obsidian-vault/00-Mapa-do-Vault.md`.
- Confirmado que o mapa não contém caminhos `.env`, `cache`, `caches` ou `__pycache__`.
- Encerrado o `gbrain serve` concorrente e reconectado o MCP do Claude Code.
- Aplicada a política `read-write` ao remoto deste projeto.
- Executado full sync filtrado: 73 arquivos de código avaliados, 16 páginas importadas, 57 inalteradas e 0 erros; 47 arquivos legados/fora do escopo foram excluídos.
- Ativado `gbrain-everything` e executado `dream`: backlinks e extrações concluídos; `extract_atoms` ficou disponível, mas não encontrou transcripts/páginas processáveis; `resolve_symbol_edges` caminhou 2.000 chunks e resolveu 0 edges.
- Embeddings seguem pendentes porque o brain foi inicializado com `--no-embedding` e nenhum provider está configurado; arquivos Bash usam fallback textual.
- Executado `gbrain reindex-code --force --yes`: 73 páginas avaliadas, 16 reindexadas e 57 falhas. O bloqueio imediato é a ausência de `ZEROENTROPY_API_KEY` para o modelo legado `zembed-1`; também apareceram falhas de read-back/`putPage: RETURNING produced no row`, indicando que parte das páginas escritas não foi indexada no DB.

## Arquivos e links relacionados

- [[obsidian-vault/00-Mapa-do-Vault|Mapa vivo do Vault]]
- [[scripts/sync-obsidian-vault|Script de sincronização do Obsidian]]
- [[AGENTS|Instruções do projeto]]
