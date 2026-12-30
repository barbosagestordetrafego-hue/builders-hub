---
date: 2026-09-14
hora: 15:14
tipo: decisao
tags: [conversa, aside-browser, google, contexto, automacao]
status: implementado
---

# Aside Browser como camada padrão de execução

## Intenção do usuário

Usar o Aside Browser como caminho padrão para tarefas de navegador e Google, mantendo o Builders Hub e o Obsidian como fonte de contexto dos projetos e clientes.

## Decisões e aprendizados

- O projeto `builders-hub-main` já está cadastrado no Aside e aponta para a raiz do repositório.
- A conta Google de trabalho é `barbosa.vitor@v4company.com`; na sessão atual ela aparece como `uid: 1`.
- A conta pessoal também está conectada (`clnzb1647@gmail.com`, `uid: 0`), então o índice nunca deve ser presumido.
- O histórico e a taxa de aprovação das tarefas do navegador ficam no Aside. O sincronizador existente do Obsidian cobre sessões locais do Codex, não sessões do Aside.

## Ações realizadas

- Criada a regra `.claude/rules/aside-browser-google.md` com prioridade do Aside, leitura obrigatória da KB, validação de conta, confirmação de ações irreversíveis e registro no Obsidian.
- Atualizados `AGENTS.md`, `CLAUDE.md` e `.claude/rules/mcp-usage.md` para remover a prioridade antiga do gstack/Playwright e impedir `mcp__claude-in-chrome__*` como caminho padrão.
- Atualizado `docs/aside-browser-workflow.md` com o fluxo de contexto e conta de trabalho.
- Atualizado `obsidian-vault/conversas/README.md` para documentar a fronteira entre Aside e o sincronizador legado do Codex.

## Arquivos relacionados

- [[HOME]]
- [[obsidian-vault/00-Mapa-do-Vault|Mapa do vault]]
- [[obsidian-vault/conversas/README|Conversas e decisões]]
- `docs/aside-browser-workflow.md`
- `.claude/rules/aside-browser-google.md`
