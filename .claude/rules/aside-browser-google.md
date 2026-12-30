---
paths: **/*
---

# Regra operacional: Aside Browser + contexto do Builders Hub

## Prioridade

1. Use o Aside Browser primeiro para qualquer tarefa de navegador e para qualquer produto Google: Search, Gmail, Drive, Docs, Sheets, Calendar, YouTube, NotebookLM e painéis acessados pelo Chrome.
2. Nunca use `mcp__claude-in-chrome__*`.
3. Não use gstack `/browse` nem Playwright MCP como caminho padrão. Só faça fallback quando o Aside não conseguir acessar ou operar o recurso, quando a tarefa exigir lote/consulta estruturada, ou quando o usuário pedir explicitamente.

## Como interpretar pedidos

Pedidos operacionais como “conserte a automação da Superlógica da Prime” devem ser tratados como tarefas executáveis: identifique o cliente na KB, localize os links e instruções da ferramenta e então use o Aside Browser para investigar e corrigir a interface web. O usuário não precisa escrever “use o navegador”.

## Contexto obrigatório antes de agir

- Considere `/Users/vitorbarbosa/Documents/builders-hub-main` a base de trabalho e o projeto `builders-hub-main` no Aside.
- Leia as instruções da raiz antes de executar: `AGENTS.md`, `CLAUDE.md`, `HOME.md` e, quando necessário, `obsidian-vault/00-Mapa-do-Vault.md`.
- Se o pedido citar um cliente, resolva a pasta canônica em `squads/{squad}/clientes/{cliente}/` e leia o `CLAUDE.md`/`AGENTS.md` local, `links.md` e `mission-control/` antes de abrir o navegador.
- Use o Obsidian como índice e memória de trabalho, não como fonte para inventar fatos. Diferencie evidência encontrada, inferência e item a confirmar.

## Conta Google de trabalho

- A conta padrão do usuário é `barbosa.vitor@v4company.com`.
- Antes de Gmail ou de qualquer operação Google autenticada, consulte as contas conectadas com `googleAccounts.print()` ou `googleAccounts.list()` e confirme o `uid` correspondente.
- Nunca escolha uma conta apenas pelo índice presumido e nunca exponha senhas, tokens ou códigos.
- Se houver mais de uma conta possível ou a ação puder afetar outra identidade, pare e peça confirmação.

## Execução no navegador

- Verifique as abas abertas do Aside antes de abrir outra; reutilize e anexe à aba relevante.
- Leia primeiro com `snapshot(page, { interactive: true })`.
- Depois de cada clique, envio ou alteração, faça novo snapshot para confirmar o estado aceito.
- Antes de enviar e-mail, publicar, apagar, alterar permissões ou executar qualquer ação irreversível, peça confirmação. Para Gmail, prepare o rascunho no formato `gmail-draft` quando aplicável.
- Não trate uma tentativa como concluída sem evidência do estado final.

## Contexto e registro

- Após uma tarefa significativa, registre decisão, resultado, arquivos e links em `obsidian-vault/conversas/`, usando `obsidian-vault/templates/nota-conversa.md` quando fizer registro manual.
- Atualize a KB do cliente quando a tarefa alterar combinados, pendências, métricas, estratégia ou contexto operacional.
- As métricas de aprovação das tarefas do navegador pertencem ao acompanhamento do Aside. Não crie ou apresente uma taxa local sem fonte explícita.
- Se uma tarefa falhar, registre a causa e o próximo passo mínimo, sem mascarar como sucesso.
