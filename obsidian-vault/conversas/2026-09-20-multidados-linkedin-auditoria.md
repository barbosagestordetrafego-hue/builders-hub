---
date: 2026-09-20
hora: 16:00
tipo: conversa
tags: [conversa, multidados, linkedin, google-ads, meta-ads, auditoria]
---

# Conversa — Multidados TI: LinkedIn e auditoria de mídia

## Intenção do usuário

Subir a campanha pendente do LinkedIn da Multidados TI e entregar uma análise aprofundada das otimizações de Google Ads e Meta Ads.

## Resumo

Foi localizado o rascunho `Incorporação` na conta LinkedIn Campaign Manager `514728832`, campanha `[Lead] Incorporadora`, com objetivo Conversões no site, orçamento diário de R$40, público estimado em 5.700+ e dois anúncios em vídeo ativos. A campanha ainda não foi publicada.

O rascunho aponta para `https://multidadosti.com.br`, enquanto a KB define `https://lp.multidadosti.com.br/crm` como LP principal de aquisição e atribuição. O público usa Brasil + setores de construção/incorporação + idade, sem cargos/funções; o LinkedIn informa R$0 de investimento e zero resultados.

Google Ads: conta `219-265-6068` / `2192656068`; no recorte 21/08–17/09, Search Institucional ativo gastou R$351,29 com 389 impressões e 109 cliques; Demand Gen Remarketing gastou R$853,05 com 20.799 impressões e 287 cliques; Display Remarketing gastou R$289,22 com 321.437 impressões e 36.032 cliques. As três campanhas Search fundo por ICP permanecem pausadas e sem entrega no recorte. A API agregada retornou zero conversões, embora a camada de keyword contenha linhas com conversões; a fonte está inconsistente e deve ser cruzada com CRM/Growth Pack.

Meta Ads: conta `act_326853646451222`. A campanha de remarketing `[V4] [CBO] [RMKT] [FORM] [LEADS] [Aquisiçao]` reporta R$379,85, CTR 4,00%, 16.389 impressões, 655 cliques e 595 eventos `lead`; a campanha topo de seguidores reporta R$103,66 e zero leads. A contagem de 595 leads é incompatível com o histórico de leads qualificados da KB e deve ser tratada como evento técnico/falso até validação no CRM.

Atualização informada pelo usuário: Wingson Douglas teve reunião agendada em 17/09 e veio pela campanha do ChatGPT Ads. Este é o primeiro agendamento nominal confirmado nesta análise; portanto, ChatGPT passa a ser o único canal com sinal atual comprovado de fundo de funil, enquanto Google e Meta permanecem sem reunião nominal confirmada no recorte analisado. A amostra é n=1: o dado valida a qualidade potencial do canal, mas ainda não prova superioridade nem justifica escala automática.

## Decisões e aprendizados

Não lançar o LinkedIn sem confirmar se deve manter o site institucional ou corrigir a URL para a LP nova. A prioridade de otimização passa a ser medir e reproduzir reuniões agendadas, não maximizar eventos `lead`. A origem de Wingson deve ser validada no CRM com campanha, conjunto, anúncio, UTM, investimento e etapa posterior; só então o ChatGPT deve ser explorado como hipótese vencedora controlada. Não foram feitas alterações em Google ou Meta.

Atualização operacional posterior: a campanha foi ligada a pedido do usuário. O conjunto `Incorporação` ficou ativo e o grupo de campanhas `[Lead] Incorporadora` (código `798040013`) foi alterado de `Pausado` para `Ativo`; o LinkedIn confirmou que as alterações foram salvas. A plataforma ainda não apresentava entrega/impressões no momento da confirmação, então o próximo check deve verificar aprovação e início de veiculação.

## Ações realizadas

- Consulta de contexto do cliente em `squads/ROI Wolves/clientes/multidados-ti/`.
- Leitura de apostas vivas e OKR do Q3.
- Inspeção do rascunho e revisão do setup no LinkedIn.
- Consulta read-only das contas e métricas de Google Ads e Meta Ads.

## Arquivos e links relacionados

- [[squads/ROI Wolves/clientes/multidados-ti/CLAUDE|Contexto Multidados TI]]
- [[squads/ROI Wolves/clientes/multidados-ti/mission-control/apostas-vivas|Apostas vivas]]
- [[squads/ROI Wolves/clientes/multidados-ti/mission-control/okr-quarter|OKR Q3]]
- https://www.linkedin.com/campaignmanager/accounts/514728832/campaigns/455962983/review?businessId=personal
- https://lp.multidadosti.com.br/crm
