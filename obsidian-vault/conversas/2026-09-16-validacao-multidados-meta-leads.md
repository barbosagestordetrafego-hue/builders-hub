---
date: 2026-09-16
hora: 10:00
tipo: conversa
tags: [conversa, captura, meta-ads, multidados]
---

# Conversa — 2026-09-16 Validação Multidados Meta Leads

## Intenção do usuário

Validar onde os leads da Multidados estão chegando no Meta Ads e entender por que há campanhas com cerca de 300 leads sem correspondência aparente na planilha de backup.

## Resumo

Na conta `act_326853646451222`, a campanha `[V4] [CBO] [RMKT] [FORM] [LEADS] [Aquisiçao]` registrou 334 eventos `lead` entre 2026-06-18 e 2026-09-15, mas o conjunto está otimizado para conversão fora do site via Pixel, não para formulário instantâneo do Meta. O anúncio aponta para `https://lp.multidadosti.com.br/crm`.

Dos 334 eventos: 317 vieram do conjunto `[NOVO] Remarketing Consolidado — R$40/dia` e 17 do conjunto `[LISTA] Lista construtoras`. No remarketing, 239 eventos vieram de Audience Network, incluindo 167 em `rewarded_video`, sinal forte de evento de Pixel mal configurado ou tráfego de baixa qualidade.

A planilha `Bakcup - Multidados` existe, foi editada recentemente e tem abas para leads antigos e para a nova LP. A aba `V4 Nova LP` possui 54 linhas; somente 2 têm atribuição explícita à campanha Meta atual. A aba antiga contém 4 registros explicitamente atribuídos a uma campanha Meta anterior. A aba `Planilha do comercial` não possui base de leads.

## Decisões e aprendizados

- Não tratar os 334 eventos do Meta como 334 contatos reais sem reconciliar com submissões do formulário, logs/server-side ou CRM.
- Restrição dominante: medição/qualidade do evento `LEAD` e reconciliação de destino, não falta absoluta de uma planilha.
- Não pausar nem alterar campanhas sem autorização; validar primeiro o disparo do Pixel na nova LP e o recebimento da submissão.

## Ações realizadas

- Consultada a conta Meta e campanhas, conjuntos, anúncios, criativos e insights por posicionamento.
- Identificado o destino `https://lp.multidadosti.com.br/crm` nos criativos da campanha atual.
- Confirmado que o volume alto está concentrado em Pixel `LEAD`, com maior concentração em Audience Network/rewarded video.
- Consultada a planilha de backup pelo Aside Browser e exportada apenas para leitura para reconciliação de estrutura e contagens.
- Auditada a LP real: o formulário envia para o webhook n8n `multidados-novo-lead` e redireciona para `https://lp.multidadosti.com.br/obrigado`; a página de obrigado já contém `fbq("track","Lead")` em pageview. A LP de origem não dispara `Lead`.
- Orquestração executada em três frentes: auditoria técnica, reconciliação de dados e execução GTM.
- Publicada a versão 18 do contêiner `GTM-TSQJZG66`, tag `[MDTI] Meta Pixel - Lead`: mantém o disparo no pageview de `/obrigado`, mas exige origem `/crm` e bloqueia repetição na mesma sessão via `sessionStorage`.
- Não foi enviado formulário de teste nem alterado campanha, orçamento, webhook ou CRM.
- A correção impede novos disparos do GTM por acesso direto/reload; os 334 eventos históricos não podem ser convertidos retroativamente em contatos. A implementação inline própria da página de obrigado ainda deve ser removida ou alinhada no editor da LP para eliminar a segunda fonte de disparo identificada na auditoria.
- GBrain não foi consultado por bloqueio de banco PGlite (`live_serve` ativo); não houve retry.

## Arquivos e links relacionados

- [[Multidados-TI]]
- [Backup Multidados](https://docs.google.com/spreadsheets/d/18lz1YbQflBIIU4MgyAm7PFDy7ZsFFySDZ17NUb9wKfk/edit)
- [Contexto local do cliente](/Users/vitorbarbosa/Documents/builders-hub-main/_arquivo/Meu-cerebro-26.04/02-Projetos/Squad%20-%20ROI%20Wolves/multidados-ti/CLAUDE.md)
