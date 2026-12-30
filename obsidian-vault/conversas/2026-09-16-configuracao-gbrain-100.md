---
date: 2026-09-16
hora: 12:00
tipo: conversa
tags: [conversa, gbrain, obsidian, sincronização]
---

# Conversa — configuração do GBrain 100%

## Intenção do usuário

Ativar o GBrain com o máximo de contexto do projeto e deixá-lo pronto para operar corretamente.

## Resumo

O GBrain foi reconfigurado em PGlite local, atualizado para a versão 0.50.5.0, com o pack `gbrain-everything` ativo. A base final está em `~/.gbrain/brain-live-v2.pglite`, com a fonte `default` apontando para este repositório.

O contexto atual foi importado em modo completo, incluindo o working tree: 1.160 páginas, 8.507 chunks e 1.629 links. A busca textual, a extração de links e o sincronizador oficial passaram sem erros.

## Decisões e aprendizados

- As bases anteriores foram preservadas; `brain-live-v2.pglite` é a base ativa estável.
- O MCP do GBrain continua registrado em escopo do usuário via `gbrain serve --surface verbs`.
- Autopilot residente não foi instalado porque PGlite é single-writer; o MCP/serve é o dono recomendado do lock.
- Embeddings e síntese LLM permanecem pendentes: não há provider/API key configurado. Até isso ser fornecido, o GBrain opera com busca textual e `think` em fallback.

## Ações realizadas

- Atualizado o CLI do GBrain para `0.50.5.0`.
- Ativado o schema pack `gbrain-everything`.
- Criada e ativada a base `brain-live-v2.pglite`.
- Importado o repositório e o estado não commitado; depois, extraídos links pendentes.
- Executado o sincronizador oficial: código, memória e artefatos `OK`, 0 erros.
- Validado `gbrain sources list`, busca textual, `gbrain think`, `gbrain stats` e `gbrain doctor`.

## Arquivos e links relacionados

- [[HOME]]
- [[AGENTS]]
- [[obsidian-vault/00-Mapa-do-Vault|Mapa vivo do Vault]]
- [[obsidian-vault/conversas/2026-09-16-configuracao-obsidian-100|Configuração do Obsidian]]
- [[scripts/sync-obsidian-vault|Sincronizador do Obsidian]]
- [[scripts/sync-codex-chats-to-obsidian|Captura de conversas]]
- [[.gbrain-source|Fonte do GBrain]]
