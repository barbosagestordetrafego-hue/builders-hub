---
date: 2026-09-16
hora: 12:10
tipo: conversa
tags: [conversa, gbrain, aiox, gstack, obsidian, contexto]
---

# Conversa — como o GBrain salva contexto

## Intenção do usuário

Salvar o contexto desta conversa e entender, na prática, como o GBrain armazena e recupera informações.

## Resumo

O projeto Builders Hub está com GBrain, AIOX e gstack configurados. O GBrain usa uma base PGlite local em `~/.gbrain/brain-live-v2.pglite`, com a fonte `default` apontando para a raiz do repositório.

## Como funciona na prática

1. O chat é capturado localmente pelo sincronizador do Codex a partir das sessões em `~/.codex/sessions`.
2. O sincronizador transforma a conversa em Markdown dentro de `obsidian-vault/conversas/codex/`.
3. O mapa do vault é regenerado para o Obsidian navegar pelas notas.
4. O `gbrain sync` lê os Markdown da fonte, cria páginas e divide o conteúdo em chunks.
5. A extração identifica backlinks, links e alguns metadados para criar contexto navegável.
6. Quando perguntamos algo, o GBrain pesquisa esses chunks e devolve as evidências ao agente pelo MCP.

O arquivo Markdown é a fonte de verdade legível e recuperável. A base PGlite é o índice operacional do GBrain; ela não substitui o arquivo original.

## Limites atuais

- A busca textual está funcionando.
- Embeddings vetoriais e síntese LLM dependem de providers/API keys ainda não configurados.
- Portanto, sem essas chaves, o GBrain salva e recupera contexto por palavras-chave, backlinks e estrutura do projeto.

## Ações realizadas

- Registrado este resumo no vault.
- O próximo sincronizador do Obsidian atualizará o mapa.
- A nota deve ser importada pelo próximo `gbrain sync` para ficar disponível nas consultas.

## Arquivos e links relacionados

- [[HOME]]
- [[AGENTS]]
- [[obsidian-vault/00-Mapa-do-Vault|Mapa vivo do Vault]]
- [[obsidian-vault/conversas/2026-09-16-configuracao-gbrain-100|Configuração do GBrain]]
- [[scripts/sync-codex-chats-to-obsidian|Captura de conversas]]
- [[scripts/sync-obsidian-vault|Mapa do Obsidian]]
- [[.gbrain-source|Fonte do GBrain]]
