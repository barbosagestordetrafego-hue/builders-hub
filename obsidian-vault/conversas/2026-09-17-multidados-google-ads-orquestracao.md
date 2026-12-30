---
date: 2026-09-17
hora: 09:11
tipo: conversa
tags: [conversa, multidados, google-ads, toc]
---

# Conversa — 2026-09-17 09:11

## Intenção do usuário

Orquestrar tarefas para otimizar as campanhas do projeto Multidados, analisar palavras-chave e decidir quais campanhas poderão ser ligadas no Google Ads.

## Resumo

Conta confirmada: Multidados TI, customer ID 219-265-6068, usuário barbosa.vitor@v4company.com. Na janela aproximada de 21/08–17/09/2026, a conta exibiu R$1.453,47 de custo, 339.199 impressões, 36.166 cliques e 0 conversões no Google Ads.

O gasto está concentrado em Demand Gen (R$831,43; 276 cliques; 0 conversões), Display remarketing (R$287,21; 35.787 cliques; 0 conversões) e Search institucional (R$334,84; 103 cliques; 0 conversões). A Search institucional informa que o site não tem tag do Google.

Há três candidatos Search de fundo: ERP/CRM Incorporadoras (campaign ID 23851223986; R$40,25/dia; 20 keywords, todas pausadas), Pré-Venda — Processo Comercial (campaign ID 23713695042; R$20,51/dia; 20 keywords, todas pausadas) e CRM Incorporadoras Fundo 20260824-215853 (campaign ID 24181300234; R$50/dia; 20 keywords, grupos e keywords pausados). Nenhum deve ser ligado no estado atual.

## Decisões e aprendizados

- Meta real: oportunidades qualificadas, MQL/SQL e reuniões; não cliques ou leads brutos.
- Restrição dominante: mensuração de qualidade + estrutura de Search ICP. A conta tem tráfego, mas não consegue provar conversão qualificada.
- Ação prioritária: corrigir Google tag/GTM e mapear `qualify_lead`/MQL antes de liberar verba adicional.
- Search deve começar com correspondência exata/de frase, termos ICP e negativas; remover broad genérica e termos como “funil de vendas”/“gratuito” quando não forem intenção comercial.
- Demand Gen e Display não devem receber aumento de orçamento enquanto permanecerem com 0 conversões qualificadas.

## Ações realizadas

- Acessada somente a conta correta pelo Aside Browser; nenhuma campanha, orçamento ou keyword foi alterada.
- Consultada a tabela de campanhas, keywords e o contexto local de Multidados.
- Registrada a fila de execução: tracking → limpeza de keywords/anúncios → teste Search controlado → revisão de MQL/SQL em 7 dias.

## Arquivos e links relacionados

- [[clients/Multidados-TI]]
- [[transicao/projetos/multidados-ti/mission-control/apostas-vivas]]
- [[transicao/projetos/multidados-ti/mission-control/auditorias-google-ads]]
- [[transicao/projetos/multidados-ti/campanhas/hierarquia-campanhas-base-search-27ago2026]]
- [[transicao/projetos/multidados-ti/campanhas/google-search-pre-vendas-vendas-crm-27ago2026]]

## Rodada DIP — últimos 7 dias

Janela operacional: 11–17/09/2026 no GA4 e 10–16/09/2026 no fechamento semanal de mídia.

- Growth Pack: R$730,64 de investimento; 150 leads manuais, mas MQL/SQL/vendas vazios e erro de conversão.
- Planilha `[V4] Nova LP`: 4 leads brutos recentes, todos ChatGPT Ads / `fundo_crm_construtoras`, pendentes de validação.
- Growth Pack `bd Google Ads`: R$383,01, 125.783 impressões, 13.246 cliques e 0 conversões; a consulta estruturada da conta ao vivo soma R$426,12 nas três campanhas ativas, também com 0 conversões. Search ICP permanece pausada.
- GA4 `[V4] Nova LP`: 5 novos leads no período 11–17/09, 0 qualificados e 0 convertidos; origem Paid Search trouxe 1 lead, mas sem vínculo confiável com a planilha.
- RD Station: a propriedade mostra tráfego `RD Station / email`, porém não há fonte operacional de estágios comerciais acessível nesta rodada.

Conclusão TOC: a restrição dominante é a mensuração/qualificação ponta a ponta. O próximo passo é fechar a identidade do lead e devolver MQL/SQL ao GA4/Ads; só então liberar o teste Search ICP `23851223986 — ERP/CRM Incorporadoras`. Nenhuma campanha ou planilha foi alterada.

## Rodada multicanal — 17/09/2026

- O GBrain foi consultado pelo canal IPC local porque outra sessão mantinha o PGlite aberto. A memória retornou apenas cartões arquivados da Multidados e nenhum fato atual (`factsCount: 0`); a KB atual permaneceu como fonte de verdade.
- Conta Google Ads confirmada na interface: `219-265-6068 — Multidados TI`, usuário `barbosa.vitor@v4company.com`.
- A Search `23851223986 — ERP/CRM Incorporadoras` está pausada com R$40,25/dia, 6 grupos e 52 keywords. Há duplicações de grupos, broad genéricas e 109 negativas majoritariamente de concorrentes em nível de grupo.
- A exportação atual da aba `[V4] Nova LP` trouxe 87 registros e a coluna de data com `#ERROR!`; não foi possível reproduzir os 4 leads ChatGPT registrados na auditoria. A divergência virou o primeiro item do P0.
- A lista de clientes já foi usada no Meta em um semelhante de 1% em maio; a decisão é atualizar a fonte e separar exclusão de clientes atuais do seed de melhores clientes.
- Google Customer Match exige 100 usuários ativos; LinkedIn Contact Lists exige 300 linhas e 300 contas correspondidas; ChatGPT Ads permite lista menor para exclusão, mas exige 25 mil usuários correspondidos para inclusão ou ajuste de lance.
- O plano operacional foi ampliado com uma fila multicanal subordinada ao mesmo evento mestre de MQL. Nenhuma campanha, orçamento, keyword, audiência ou planilha foi alterada.

Próximo passo: corrigir/reconciliar a fonte de leads e validar o retorno de `lead_qualified` antes de solicitar confirmação para publicar a limpeza da Search e as audiências.
