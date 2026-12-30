---
date: 2026-09-14
hora: 09:00
tipo: conversa
tags: [conversa, captura, gstack]
---

# Conversa — 2026-09-14 09:00

## Intenção do usuário

Instalar o gstack globalmente, registrar suas regras e skills no `CLAUDE.md` e decidir depois se ele deve ser adicionado ao projeto para os colegas de equipe.

## Resumo

O gstack foi clonado em `~/.claude/skills/gstack`. O comando informado usava `./setupe`, mas o instalador correto é `./setup`; a primeira execução exigiu Bun, que foi instalado, e a segunda concluiu com sucesso.

## Decisões e aprendizados

- Toda navegação na web deve usar `/browse` do gstack.
- Ferramentas `mcp__claude-in-chrome__*` não devem ser utilizadas.
- A inclusão do gstack no projeto para os colegas ainda depende da decisão do usuário.

## Ações realizadas

- Instalado Bun, dependência exigida pelo setup.
- Executado o setup do gstack e gerado o binário de browse e o navegador de fallback.
- Adicionada a seção `gstack` ao `CLAUDE.md` raiz com a lista solicitada de skills.
- Instalado o GBrain globalmente via Bun `1.4.2`.
- Inicializado o PGLite em `/Users/vitorbarbosa/.gbrain/brain.pglite` e executado `gbrain doctor`.
- O banco está vazio e o diagnóstico terminou com avisos sobre o modelo de embeddings descontinuado, sem impacto imediato enquanto não houver embeddings.
- Configurado `search.mode=balanced` e `link_resolution.global_basename=true`.
- Registrado o MCP global `gbrain` no Codex com `gbrain serve --surface verbs`.
- Importadas 3.436 páginas e extraídos 17.004 backlinks; a fonte `default` aponta para o Vault.
- O watcher contínuo foi encerrado porque mantém o lock do PGLite; o MCP é a camada persistente de acesso sem bloquear consultas.
- Permanecem 3 arquivos com YAML inválido e 8 arquivos com nomes contendo colchetes, todos sem alteração para preservar as notas originais.
- Próximo teste recomendado: `gbrain doctor`, `gbrain list --limit 5`, `gbrain search "Teoria das Restrições"` e, em uma nova sessão do Codex, consultar o MCP `gbrain`.

## Arquivos e links relacionados

- [[Builders Hub]]
- [[CLAUDE.md]]
- [[gstack]]
- [[gbrain]]

## Atualização — 2026-09-14

- Confirmado que `~/.claude/skills/gstack` já existia na versão `v1.84.1.0`; não foi clonado por cima.
- Executado novamente `./setup`; `/design-shotgun`, `/browse` e `/connect-chrome` ficaram registrados no Claude.
- Criado `~/.claude/CLAUDE.md` com a regra de usar `/browse`, proibição de `mcp__claude-in-chrome__*` e a lista solicitada de skills.
- A inclusão no projeto atual para os colegas permanece pendente de confirmação do usuário.
- Decisão: manter o gstack apenas na configuração global pessoal; não adicionar ao projeto compartilhado.
