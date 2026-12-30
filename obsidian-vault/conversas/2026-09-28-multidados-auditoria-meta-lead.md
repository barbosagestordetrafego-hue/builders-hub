---
date: 2026-09-28
tipo: conversa
tags: [conversa, tracking, multidados]
---

# Auditoria do Lead Meta — Multidados

## Intenção do usuário

Contar Lead somente após chegada à página de obrigado da LP.

## Evidências

- LP: `https://lp.multidadosti.com.br/crm`; obrigado: `https://lp.multidadosti.com.br/obrigado`.
- GTM `GTM-TSQJZG66`: tag base do pixel `2526379780883699` envia PageView em todas as páginas. A tag `[MDTI] Meta Pixel - Lead` usa o acionador `[MDTI] Thank You Page` e exige referer da `/crm` e ausência de envio anterior na sessão.
- Meta Events Manager, conjunto `[V4] Multidados NOVA LP` (`2526379780883699`), período 31/08–27/09: aproximadamente 41,8 mil Lead e 16,2 mil PageView. Amostras de Lead nas últimas 24 h incluem `/crm` pelo Pixel e pela API de Conversões e `/obrigado` pelo Pixel. O volume de Lead é incompatível com geração real de formulários.
- Eventos automáticos do Meta e rastreamento sem código estão desativados. A lista de conversões personalizadas da conta estava vazia. Portanto, a pendência antiga `[LP-PICEL] Lead Convertido` não explica sozinha os eventos recebidos.
- A LP envia formulário ao webhook `multidados-novo-lead` no n8n e só então redireciona. Consulta estruturada aos workflows do n8n confirmou que esse fluxo não envia `Lead` à CAPI. Outro workflow ativo envia `Lead` para contatos da LeadLinks, com `event_source_url` do domínio da LeadLinks; ele não explica os eventos amostrados em `/crm`.
- O JavaScript público da GreatPages carregado em `/crm` (`pages.greatpages.com.br/lp.multidadosti.com.br-crm/1789221624/js.js`) executa `fbq('init','2526379780883699',...)` e `fbq('track','Lead',{},{eventID:eid})` em `InserirScriptsInline()` durante o carregamento da página. O HTML da `/crm` também contém um pixel `noscript` com `ev=Lead`. Esta é a fonte comprovada dos `Lead` indevidos pelo navegador, fora do GTM.
- O JavaScript público atual de `/obrigado` não contém `fbq('track','Lead')` próprio; o disparo válido depende da tag do GTM. A anotação de 16/09 sobre um disparo inline nessa página estava desatualizada para a versão atual.
- O usuário autenticou no V4Pages pelo Aside. Em `LP B | MULTIDADOS` (página `3624452`), a integração **Facebook API** estava ativa com pixel `2526379780883699`, token de API configurado e evento de rastreamento `Lead`. Isso explica o Pixel e a CAPI em `/crm`.

## Estado e próximo passo

Integração Facebook API desativada em `/crm`, configuração salva e página publicada no V4Pages em 28/09. A versão pública mudou para `1790637809`: HTML sem `noscript ev=Lead`, JavaScript sem `fbq('track','Lead')` e sem `fbq('init','2526379780883699')`; GTM `GTM-TSQJZG66` permanece. A página `/obrigado` também mantém GTM e não tem `Lead` inline. O container GTM publicado contém o `PageView` base e a tag `Lead` condicionada a `/obrigado`, referrer `/crm` e trava de sessão.

Teste funcional no Aside: envio do formulário com registro fictício identificado `TESTE TRACKING V4 2026-09-28` e e-mail `teste.tracking.20260928@example.com` foi aceito e redirecionou a `/obrigado`. A tela de eventos da Meta informa que os dados podem demorar até 30 minutos; no momento da auditoria mostrava última atividade de `Lead` e `PageView` há 1 hora, portanto não confirmou a contagem do teste em tempo real. A sessão de Eventos de Teste também não exibiu eventos após abrir `/crm`. Não afirmar que um único `Lead` foi recebido pela Meta com base só na navegação.

## Teste do pixel Meta após a correção

- Pelo Gerenciador de Eventos Meta autenticado, foi aberta uma sessão de `Eventos de teste` para `https://lp.multidadosti.com.br/crm`. Essa tela não exibiu os eventos do navegador durante a sessão; portanto não serve como prova de ingestão pela Meta neste teste.
- Pela extensão **Consultor de Dados de Anúncios da Meta** no Chrome, ao abrir `/crm`, o pixel `2526379780883699` mostrou `PageView` e `ViewContent`, sem `Lead`.
- Uma segunda submissão fictícia identificada como `TESTE META 2026-09-28` (`teste.meta.20260928@example.com`) foi aceita e redirecionou de `/crm` para `/obrigado`. Na extensão, a lista completa da jornada mostrou **um único `Lead`**, associado a `/obrigado`; o URL da requisição foi `facebook.com/tr` com `ev=Lead`, `dl=https://lp.multidadosti.com.br/obrigado` e `rl=https://lp.multidadosti.com.br/crm`. Também apareceram `PageView`/`ViewContent` e `SubscribedButtonClick` da jornada.
- A extensão mostrou `Evento enviado`, mas a tela de `Eventos de teste` da Meta permaneceu sem linhas. Validação da recepção no backend Meta ainda não foi comprovada pela interface de Eventos de Teste.

## Links

- [[squads/ROI Wolves/clientes/multidados-ti/CLAUDE|Multidados TI]]
- https://eventsmanager.facebook.com/events_manager2/list/dataset/2526379780883699/overview?business_id=156824728823893&act=326853646451222
- https://tagmanager.google.com/#/container/accounts/6006761686/containers/253578062/workspaces/22/tags
