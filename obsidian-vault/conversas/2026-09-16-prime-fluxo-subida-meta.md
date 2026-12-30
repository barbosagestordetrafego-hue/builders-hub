---
date: 2026-09-16
hora: 17:16
tipo: conversa
tags: [conversa, aprendizado, meta-ads, prime]
---

# Conversa — fluxo de subida de anúncios da Prime

## Intenção do usuário

Registrar o procedimento padrão para criar anúncios Meta da Prime a partir de links de imóveis.

## Resumo

O código do imóvel é o trecho final da URL, como `AP0770_PRIMOB`. O fluxo usa a campanha existente, conjunto de venda, criativos do Drive/Downloads, cinco variações de copy e formulário nativo duplicado sem mudar perguntas.

## Decisões e aprendizados

- No formulário duplicado, manter o parâmetro de rastreamento `REF` e alterar somente o valor para o código do imóvel.
- Retornar o ID do formulário após a criação.
- Renomear o formulário antes de concluir/criar para `FORM - {código do imóvel}`. Depois de criado, a nomenclatura não pode ser corrigida.
- Os imóveis `AP0770_PRIMOB` e `AP0813_PRIMOB` já estavam ativos e não devem ser recriados.
- O registro no GBrain não foi concluído porque o banco PGlite estava bloqueado pelo processo `gbrain serve`; o procedimento foi salvo no contexto local persistente da Prime.
- Correção de aprendizado: o formulário duplicado de AP0813 acabou criado como `FORM - AP0770_PRIMOB-copy`; o nome correto seria `FORM - AP0813_PRIMOB`. Como o formulário já existia, o usuário orientou associá-lo ao rascunho sem criar outro. ID: `3946787595616108`; parâmetro `REF` com valor `AP0813_PRIMOB`.

## Ações realizadas

- Atualizado o contexto operacional da Prime com o fluxo de subida de anúncios.
- Criado o rascunho `AD - AP0813_PRIMOB` no conjunto `CONJ 1 VENDA - NITEROI RJ`, com o vídeo `AP0813_PRIMOB.mov` (Meta video ID `1602744231498836`).
- Inseridas cinco variações de texto principal, cinco títulos e cinco descrições; CTA `Cadastre-se`; formulário existente selecionado; anúncio mantido em rascunho.

## Arquivos e links relacionados

- [[squads/ROI Wolves/clientes/prime-acessoria/CLAUDE]]
- https://www.primeconsultoriaimobiliaria.com/imovel/AP0770_PRIMOB
- https://www.primeconsultoriaimobiliaria.com/imovel/AP0813_PRIMOB
