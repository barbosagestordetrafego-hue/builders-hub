---
date: 2026-09-29
hora: 13:48
tipo: conversa
tags: [conversa, captura, multidados, tracking]
---

# Conversa — 2026-09-29 13:48

## Intenção do usuário

Corrigir a ausência de conversões de leads da LP da Multidados no GA4 e nas campanhas Google Ads.

## Resumo

A conta Google Ads 2192656068 usa como ação principal `www.multidadosti.com.br/ – GA4 (web) generate_lead` (ID 6867855497), vinculada à propriedade institucional. O GTM da LP enviava `generate_lead` somente para `G-FJ4FF73GK0`, a propriedade da LP. O evento, portanto, não alimentava a ação principal usada pelas campanhas.

## Decisões e aprendizados

Manter a medição na propriedade da LP e adicionar o mesmo evento à propriedade institucional `G-GVCB1HF70R`, já vinculada ao Google Ads. Ambas as tags disparam com o acionador `Page URL contém /obrigado`. A UI do GA4 apresentou erro interno; recebimento em tempo real e status de evento principal da propriedade da LP não foram confirmados. Sem clique real atribuído de Google Ads, o teste sintético não valida a coluna de conversões das campanhas.

## Ações realizadas

- Publiquei a versão 22 do GTM `GTM-TSQJZG66` em 29/09/2026 13:48 com a tag `[MDTI] GA4 - Generate Lead (site/Google Ads)` apontada a `G-GVCB1HF70R`.
- Confirmei a versão ativa na UI e a presença de ambos os IDs GA4 e `generate_lead` no JavaScript público do contêiner.
- Enviei um formulário sintético `Teste Auditoria GA4` com endereço `auditoria.ga4@exemplo.com`; o site confirmou envio e redirecionou a `/obrigado`.

## Arquivos e links relacionados

- [[Multidados TI]]
- [LP](https://lp.multidadosti.com.br/crm)
- [GTM versão 22](https://tagmanager.google.com/?authuser=1#/versions/accounts/6006761686/containers/253578062/versions/22)
