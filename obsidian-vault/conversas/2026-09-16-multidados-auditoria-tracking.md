---
date: 2026-09-16
hora: 10:28
tipo: conversa
tags: [conversa, tracking, multidados]
---

# Conversa — 2026-09-16 10:28

## Intenção do usuário

Auditar e corrigir o Lead do Meta da LP da Multidados TI sem enviar formulário, abrir a página de obrigado sem necessidade, duplicar eventos ou alterar campanhas/orçamento.

## Resumo

Foi verificada a LP pública e o contêiner GTM associado. A LP envia submissão ao webhook e redireciona após sucesso. O GTM autenticado contém a tag `[MDTI] Meta Pixel - Lead` como HTML personalizado com `fbq('track','Lead')`, acionada por `[MDTI] Thank You Page`.

## Decisões e aprendizados

- Não publicar alteração sem confirmação imediata, conforme regra operacional do navegador.
- Não criar uma segunda tag Lead enquanto houver script direto no obrigado.
- O workspace GTM estava sem alterações pendentes no momento da verificação.
- Consulta ao GBrain foi tentada, mas o CLI encontrou o banco PGlite já aberto pelo servidor MCP.

## Ações realizadas

- Inspecionada a LP sem preencher nem enviar o formulário.
- Confirmada a sessão Google de trabalho no UID `0`.
- Localizado o contêiner `GTM-TSQJZG66` da LP.
- Inspecionada a tag existente e seu trigger.
- Nenhuma alteração de tracking foi salva ou publicada.

## Arquivos e links relacionados

- LP: https://lp.multidadosti.com.br/crm
- GTM: https://tagmanager.google.com/#/container/accounts/6006761686/containers/253578062/workspaces/18/tags
- Cliente: [[_arquivo/Meu-cerebro-26.04/02-Projetos/Squad - ROI Wolves/multidados-ti/CLAUDE]]
