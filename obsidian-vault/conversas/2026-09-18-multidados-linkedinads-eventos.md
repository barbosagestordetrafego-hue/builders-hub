---
date: 2026-09-18
hora: 16:06
tipo: conversa
tags: [conversa, tracking, linkedin-ads, multidados]
---

# Conversa — 2026-09-18 16:06

## Intenção do usuário

Verificar se os eventos do LinkedIn Ads da Multidados TI estão configurados corretamente.

## Resumo

Na conta LinkedIn Campaign Manager da Multidados TI (514728832), existem três conversões específicas por evento: Form Conversion (categoria Entrar em contato), WhatsApp Opened (Registrar evento) e WhatsApp Conversion (Lead). Apenas WhatsApp Opened aparece como Ativa; as outras duas estão como Sem atividade recente.

O GTM-TSQJZG66 contém a tag “MDTI LinkedIn Base”, com Partner ID 8249233 e carregamento da Insight Tag em Initialization - All Pages. Não foram encontradas tags de evento para os conversion_id 24955433, 24955425 e 24955417. A área Versões do GTM informou que o contêiner não tem versões, então a publicação da tag base não foi confirmada.

## Decisões e aprendizados

- A configuração do cadastro no LinkedIn está coerente, mas a implementação está incompleta ou não comprovada.
- O evento “WhatsApp Opened” é o único com sinal recente no LinkedIn.
- Não publicar nem alterar GTM sem validar o disparo e confirmar o responsável.

## Ações realizadas

- Inspecionada a lista de conversões do LinkedIn Ads.
- Confirmados os códigos: 24955433 (Form Conversion), 24955425 (WhatsApp Opened), 24955417 (WhatsApp Conversion).
- Inspecionados nome, categoria, janela de atribuição, código manual e status.
- Inspecionada a tag base do LinkedIn no GTM e seu acionador Initialization - All Pages.
- Verificada a lista de tags do GTM; não há tag de conversão LinkedIn visível.
- Nenhuma alteração ou publicação foi realizada.

## Arquivos e links relacionados

- LP: https://lp.multidadosti.com.br/crm
- LinkedIn conversões: https://www.linkedin.com/campaignmanager/accounts/514728832/website-tracking/conversions?businessId=personal
- GTM: https://tagmanager.google.com/#/container/accounts/6006761686/containers/253578062/workspaces/20/tags
- Cliente: [[squads/ROI Wolves/clientes/multidados-ti/CLAUDE]]
