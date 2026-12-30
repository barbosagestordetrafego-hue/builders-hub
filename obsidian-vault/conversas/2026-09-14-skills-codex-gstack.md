---
date: 2026-09-14
hora: 09:15
tipo: conversa
tags: [conversa, captura, skills, gstack, codex]
---

# Conversa — 2026-09-14 09:15

## Intenção do usuário

Entender por que skills instaladas, como `/design-shotgun`, não estão sendo aplicadas nesta sessão.

## Resumo

O gstack foi instalado em `~/.claude/skills/gstack` pelo setup padrão do Claude Code. A skill `design-shotgun` existe dentro do gstack, mas não existe em `.codex/skills` do projeto nem em `~/.codex/skills`; portanto, não entra no catálogo desta sessão do Codex.

## Decisões e aprendizados

- Claude Code, Codex e o hub do projeto usam diretórios de descoberta diferentes.
- O `AGENTS.md` menciona `npm run sync:skills:codex`, mas o `package.json` atual não declara esse script.
- Para disponibilizar o gstack no Codex, executar o setup específico `./setup --host codex` e iniciar uma nova sessão.

## Ações realizadas

- Inspeção somente leitura dos diretórios de skills, instalação do gstack, registry e `package.json`.
- Executado `./setup --host codex` em `~/.claude/skills/gstack`.
- Geradas 55 skills em `~/.codex/skills`, incluindo `gstack-design-shotgun`.
- Confirmado o binário `gstack-skill-start`.

## Arquivos e links relacionados

- [[Builders Hub]]
- [[gstack]]
- [[CLAUDE.md]]

## Atualização — instalação concluída

O gstack foi instalado com sucesso para o Codex. É necessário iniciar uma nova sessão para recarregar o catálogo de skills.
