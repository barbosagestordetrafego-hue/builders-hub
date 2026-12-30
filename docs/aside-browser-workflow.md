# Fluxo de trabalho: navegador e Google pelo Aside Browser

## Objetivo

Quando uma tarefa precisar entrar, navegar ou operar um site pela interface web, especialmente um produto Google, o agente deve começar pelo Aside Browser. O Aside Browser funciona como a camada de execução visual e conversacional sobre as sessões já disponíveis no navegador.

Esta regra evita mandar automaticamente o usuário para resolver a tarefa no Google via chat ou MCP quando a interface web é o caminho mais simples.

## Regra de prioridade

1. **Aside Browser primeiro** para:
   - abrir e navegar em Google Search, Gmail, Drive, Docs, Sheets, Calendar, YouTube e NotebookLM;
   - ler páginas e documentos visualmente;
   - executar tarefas que dependem da interface, de contexto visual ou de uma sessão já autenticada;
   - preencher formulários, revisar configurações e preparar ações para confirmação do usuário.
2. **MCP, API ou skill específica do produto depois** quando:
   - a tarefa exigir grande volume de dados;
   - for necessário relatório estruturado, filtros precisos ou operação em lote;
   - a API for mais confiável ou eficiente que a interface;
   - o navegador não conseguir acessar o recurso.
3. Se houver dúvida entre interface e MCP, começar pelo Aside Browser e só mudar de caminho quando houver uma razão concreta.

## Procedimento obrigatório

1. Verificar as abas abertas do Aside Browser antes de abrir uma nova.
2. Se houver uma aba relevante, anexar-se a ela e confirmar o estado atual.
3. Se não houver, abrir somente a página Google necessária, sem criar abas aleatórias.
4. Para leitura, usar primeiro o snapshot acessível da página.
5. Depois de cada clique, envio ou alteração, obter um novo snapshot para confirmar o estado aceito pelo site.
6. Usar screenshot quando a confirmação depender de detalhes visuais ou quando a estrutura acessível não for suficiente.
7. Antes de enviar mensagens, excluir dados, alterar permissões, publicar ou realizar ações irreversíveis, pedir confirmação do usuário.

## Contas e autenticação

- Respeitar a conta Google atualmente selecionada na aba.
- Se houver mais de uma conta conectada, confirmar qual conta deve ser usada quando isso puder mudar o resultado.
- Nunca revelar senhas, tokens, códigos de autenticação ou outros segredos.
- Ler as instruções da skill oficial de contas Google antes de interagir com qualquer produto Google.

## Abas do Chrome comum

As abas do Chrome comum não são automaticamente transferidas para a sessão do Aside Browser. Nunca afirmar que elas foram importadas sem confirmação real.

Quando não houver abas disponíveis:

- informar claramente que a sessão do Aside não encontrou abas importáveis;
- abrir a página necessária no Aside Browser ou pedir os links;
- usar o histórico apenas como alternativa para localizar páginas visitadas, nunca como prova de que eram abas abertas.

## Economia de contexto

- Ler somente a parte necessária da página.
- Preferir snapshots focados e resumos curtos a cópias integrais de páginas extensas.
- Não abrir várias abas se uma página ou busca resolver a tarefa.
- Reutilizar a mesma aba quando isso não prejudicar o contexto.

## Comunicação com o usuário

Explicar a escolha de forma simples:

> “Vou usar o Aside Browser para operar a interface Google. Se a tarefa exigir dados em lote ou uma consulta estruturada, mudo para MCP/API.”

O Aside Browser não substitui o Google. Ele permite que o agente use Google, internet e ferramentas do usuário para executar tarefas orientadas por objetivo, em vez de apenas indicar onde o usuário deve clicar.

## Contexto do Builders Hub e conta de trabalho

Este repositório é a base de trabalho e está cadastrado no Aside como o projeto `builders-hub-main`. O Obsidian usa a mesma raiz como segundo cérebro.

Antes de agir:

1. Leia `AGENTS.md` e `CLAUDE.md` da raiz.
2. Use `HOME.md` e `obsidian-vault/00-Mapa-do-Vault.md` para localizar a base correta.
3. Se o pedido citar um cliente, entre em `squads/{squad}/clientes/{cliente}/` e leia o contexto local, `links.md` e `mission-control/` quando existirem.
4. Só depois abra ou reutilize a aba necessária no Aside Browser.

A conta Google padrão é `barbosa.vitor@v4company.com`. Antes de usar Gmail ou outro produto Google autenticado, consulte as contas conectadas e confirme o `uid`; nunca presuma o índice da conta.

Após uma tarefa significativa, registre decisões, resultado, arquivos e links em `obsidian-vault/conversas/`. Se a tarefa mudar o estado de um cliente, atualize também a KB correspondente. O Aside acompanha suas próprias métricas de execução e aprovação; o repositório não deve inventar uma taxa local sem fonte explícita.
