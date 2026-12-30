---
name: "source-command-resumo"
description: "Migrated source command `resumo`"
---

# source-command-resumo

Use this skill when the user asks to run the migrated source command `resumo`.

## Command Template

# /resumo

Registre a conversa atual em uma nota Markdown dentro de `obsidian-vault/conversas/`.

## Regras

1. Não invente conteúdo; diferencie fatos, decisões e pendências.
2. Use o template `obsidian-vault/templates/nota-conversa.md` como referência.
3. Nomeie o arquivo como `YYYY-MM-DD-HHmm-slug.md`.
4. Inclua backlinks `[[...]]` para projetos, clientes, bases e arquivos citados.
5. Se a conversa tiver relação com a nota diária do dia, adicione uma linha com o link em `obsidian-vault/conversas/diarias/YYYY-MM-DD.md`.
6. Não sobrescreva notas existentes; crie uma nova nota ou atualize somente a nota diária com autorização implícita deste comando.

## Estrutura mínima

- Intenção do usuário
- Resumo
- Decisões e aprendizados
- Ações realizadas
- Arquivos e links relacionados
