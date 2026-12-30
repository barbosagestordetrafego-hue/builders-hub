---
date: 2026-09-14
hora: 09:45
tipo: conversa
tags: [conversa, captura, meta-ads]
---

# Conversa — 2026-09-14 09:45

## Intenção do usuário

Consultar, via MCP do Meta Ads, o saldo de cada conta associada aos projetos ativos listados na planilha [[Índice Geral - Growth Packs Geral [2026]]].

## Resumo

A aba “Growth Packs” possui 20 projetos listados. O MCP Meta retornou 33 contas acessíveis e houve correspondência segura com 8 projetos. A primeira consulta usou o campo de cobrança `balance`, que não representa o valor exibido no Billing Hub. A validação correta usa “Fundos disponíveis” na tela de detalhes da conta.

## Decisões e aprendizados

- Não foram forçados pareamentos por nomes apenas parecidos.
- Valores corretos observados/retornados como fundos disponíveis: Faculdade Faesla R$0,00; JDL R$0,24; Multidados R$596,56; Conectenvios R$231,76; Mega Pastel R$0,00; Som Auto R$0,00.
- Molinos usa Mastercard *1215 e Hospi usa VISA *9533; não há saldo pré-pago numérico exposto pela fonte de pagamento.
- “Som Auto” corresponde à conta Meta, mas a conta está desabilitada.
- Os demais 12 projetos não tiveram uma conta Meta correspondente identificável entre as contas acessíveis.

## Ações realizadas

- Leitura da planilha: https://docs.google.com/spreadsheets/d/1BPtX1ph4XG4qW74JlLe7I5tEO9cLMn62382OLJWEpaQ/edit?gid=0#gid=0
- Consulta da lista de contas Meta e dos detalhes das contas correspondentes.
- Abertura do Billing Hub para validar o campo “Fundos disponíveis”; a tela de Multidados mostrou R$596,56.
- Registro dos saldos no retorno da conversa.

## Arquivos e links relacionados

- [[squads/ROI Wolves/MOC-ROI-Wolves|Squad ROI Wolves]]
- [Planilha de projetos](https://docs.google.com/spreadsheets/d/1BPtX1ph4XG4qW74JlLe7I5tEO9cLMn62382OLJWEpaQ/edit?gid=0#gid=0)
