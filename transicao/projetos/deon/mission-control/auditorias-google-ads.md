# Auditorias de Google Ads — Deon

## Auditoria — 02/09/2026

**Objetivo:** validar se o rastreamento de leads e as campanhas estavam contabilizando e otimizando na noite de 02/09/2026.

**Camadas avaliadas:** contexto do cliente, mensuração em GA4/Google Ads e configuração das campanhas. Palavras-chave, termos de busca, parcelas de impressão e CRM/MegaZap não foram avaliados nesta rodada.

### Evidências

- GA4 Realtime: 0 usuários ativos nos últimos 30 minutos/5 minutos e nenhum evento visível no momento da consulta.
- GA4, período “Hoje — 02/09/2026”: 0 eventos; aquisição de leads com 0 novos leads, 0 leads qualificados e 0 leads convertidos.
- Google Ads, conta `687-009-9468`, período “Hoje”, fuso GMT-03:00: 22 cliques, R$23,89 de custo, CTR de 8,09% e 0,00 conversões.
- A campanha de Pesquisa ativa que entregou tráfego está com 272 impressões, 22 cliques, CTR de 8,09%, CPC médio de R$1,09 e orçamento de R$15,50/dia.
- A campanha `[SEARCH] [CASCAVEL] [PROMOÇÕES]` está ativa, em aprendizado, mas sem entrega hoje. As demais campanhas estão pausadas.
- Na campanha ativa com entrega, a meta específica é `Contatos`, a ação é `Site Deon - Bem Viver - GA4 (web) generate_lead_ads` e a estratégia é `Maximizar conversões`.
- A própria interface informa “Não há conversões recentes” e “A configuração do acompanhamento de conversões está incompleta”.

### Diagnóstico

**Problema:** o Google Ads ainda não contabilizou conversões hoje.

**Evidência:** o Google Ads tem tráfego, mas registra 0 conversões; o GA4 também não mostra eventos ou leads no período de hoje. A meta nova está corretamente vinculada à campanha, porém permanece pendente até receber uma conversão processada.

**Hipótese:** o sinal de conversão ainda não foi validado com um lead real originado do anúncio — ou o evento ainda não foi processado/atribuído. Não é possível concluir apenas por essa consulta se houve uma conversa humana no WhatsApp/MegaZap.

**Impacto:** o gate de resultado não foi passado. Portanto, não há base para aumentar orçamento, alterar lances ou declarar uma campanha vencedora por leads.

### Ação, prioridade e métrica

- **P0 — Explorar a restrição:** manter o rastreamento atual e observar o primeiro clique/conversa real originado do Google Ads.
- **P1 — Subordinar:** não alterar orçamento, estratégia de lances, status das campanhas ou reativar campanhas pausadas nesta noite.
- **P1 — Métrica de aprovação:** primeira conversão atribuída no Google Ads para `generate_lead_ads`; depois, CPL e qualidade do lead.
- CTR de 8,09% está dentro da referência de Pesquisa no Brasil, mas clique sem conversão não autoriza escala.
- Parcela de impressões perdida por orçamento, topo da página e topo absoluto: **sem dado** nesta rodada; não estimar.

### Testes em andamento

- Evento derivado do GA4 `generate_lead_ads` criado para a importação e definido como conversão principal no Google Ads.
- A campanha ativa está apontando para essa ação correta, mas a ação continua com status pendente até registrar o primeiro resultado.

### Fora do escopo e pendências

- A confirmação de lead humano no WhatsApp/MegaZap e uma eventual integração com o CRM ficaram pendentes, conforme orientação do cliente.
- `generate_contact` permanece secundário; a meta principal é `generate_lead_ads`.
- Nenhuma alteração de campanha, orçamento ou lance foi feita nesta auditoria.

### Decisões descartadas nesta rodada

- Aumentar orçamento.
- Trocar estratégia ou meta de lances.
- Reativar campanhas pausadas.
- Criar PMax ou redistribuir verba.

Essas ações ficam bloqueadas até existir uma conversão confiável e atribuída.

## Auditoria — 10/09/2026

**Objetivo:** analisar as campanhas de Pesquisa ativas, termos de pesquisa, anúncios, destino e estado atual da mensuração.

**Período observado no Google Ads:** 11/08/2026 a 09/09/2026, conta `687-009-9468`, fuso GMT-03:00.

**Camadas avaliadas:** contexto da conta, mensuração, campanhas, palavras-chave/termos, anúncios e página de destino. Conversão comercial final (MQL, SQL e venda por campanha) não foi conciliada nesta rodada.

### Diagnósticos

### O Google está otimizando para lead, não para venda

**Natureza:** tracking  
**Problema encontrado:** as 25 conversões registradas são da mesma ação importada do GA4 (`generate_lead_ads`), sem compra ou venda importada.  
**Evidência nos dados:** `generate_lead_ads` está Principal, Ativa, com 25 conversões e valor total de R$ 127,92; a compra do GA4 e as chamadas estão com “Conversões pendentes” e 0,00. A ação antiga de compra aparece com “Configuração incorreta”.  
**Hipótese:** o algoritmo recebe um evento de contato como sinal final, mas não recebe a qualidade do lead nem a receita efetivamente fechada.  
**Impacto:** CPA de R$ 46,57 é CPA de evento, não CAC ou custo por venda; escalar com esse número pode comprar mais contatos sem aumentar faturamento.  
**Ação recomendada:** conciliar `gclid`/UTM, protocolo do MegaZap e venda na planilha; manter uma conversão primária provisória apenas se ela representar um lead real e, em seguida, importar MQL/SQL/venda com valor.  
**Prioridade:** alta  
**Métrica que vamos acompanhar:** taxa Google → MQL → SQL → venda e receita/margem atribuída por campanha; o teste só passa quando essas etapas forem conciliáveis.

### A cobrança pode interromper a entrega

**Natureza:** mídia  
**Problema encontrado:** a conta informa que não consegue efetuar cobrança nas formas de pagamento atuais.  
**Evidência nos dados:** alerta persistente “Nova forma de pagamento exigida — Não é possível efetuar a cobrança nas suas formas de pagamento atuais”.  
**Hipótese:** a restrição de faturamento pode limitar ou interromper a veiculação, tornando qualquer teste de performance instável.  
**Impacto:** perda de demanda e pacing irregular antes mesmo de otimizar campanha.  
**Ação recomendada:** regularizar a forma de pagamento e verificar se o alerta desapareceu e se o gasto diário volta a acompanhar o orçamento.  
**Prioridade:** alta  
**Métrica que vamos acompanhar:** status de faturamento sem alerta e gasto diário efetivo versus orçamento.

### Termos expandidos estão mais caros que os termos identificados

**Natureza:** mídia  
**Problema encontrado:** uma parcela relevante da verba está indo para “outros termos de pesquisa”, com eficiência muito inferior aos termos revelados.  
**Evidência nos dados:** no relatório, “termos de pesquisa” soma R$ 273,40 para 15 conversões (CPA R$ 18,23), enquanto “outros termos de pesquisa” soma R$ 705,19 para 8 conversões (CPA R$ 88,15; 2,45% de conversão). Aparecem ainda buscas como `balaroti cascavel`, `construcal`, `bigolin tancredo`, `lajes em cascavel`, `compensado naval cascavel pr` e `piso laminado` em grupos que não correspondem claramente ao produto anunciado.  
**Hipótese:** a expansão de IA Max, variações aproximadas e correspondência ampla está misturando intenção de concorrente e de produtos fora do grupo.  
**Impacto:** no recorte do relatório, o CPA dos “outros termos” é cerca de 4,8 vezes maior e consome R$ 705,19.  
**Ação recomendada:** separar o relatório por campanha e origem de correspondência; negativar concorrentes e intenções sem aderência, e testar a campanha de promoções com IA Max isolada/pausada apenas após preservar os termos que geram lead qualificado.  
**Prioridade:** alta  
**Métrica que vamos acompanhar:** gasto e CPA por termo/IA Max, além da taxa de MQL por termo; reduzir o CPA de “outros termos” sem perder os leads qualificados.

### A promessa do anúncio termina numa home genérica

**Natureza:** página  
**Problema encontrado:** anúncios de produtos e preços específicos levam todos para a raiz do site.  
**Evidência nos dados:** os anúncios observados apontam para `deonmateriaisparaconstrucao.com/`, embora prometam Cimento Votoran a R$ 38,90, Argamassa a R$ 23,90, Porcelanato a R$ 43,20 e categorias específicas. A página carregada apresenta categorias gerais, lojas e botões de WhatsApp, sem repetir essas ofertas/preços no conteúdo visível.  
**Hipótese:** a pessoa clica esperando confirmar um produto/preço e precisa procurar ou iniciar outro caminho; isso quebra a cadeia busca → anúncio → oferta → destino.  
**Impacto:** queda potencial na conversão e dificuldade de saber qual oferta gerou o contato.  
**Ação recomendada:** criar destino por categoria/oferta-herói, com preço, condição, validade, estoque/loja e CTA de WhatsApp identificado por `product_category` e UTM.  
**Prioridade:** alta  
**Métrica que vamos acompanhar:** taxa de clique para WhatsApp/lead e taxa de MQL por categoria; comparar contra a home atual.

### A campanha de promoções está fragmentada para o volume disponível

**Natureza:** mídia  
**Problema encontrado:** há muitas variações de anúncio e grupos para pouco volume de pesquisa.  
**Evidência nos dados:** a campanha de promoções tem 4 grupos, 13 anúncios listados, 39 cliques e 5 conversões no período; o grupo `[G04] - Kit Incepa Thema completo` teve 0 impressões. A campanha principal também aparece como “Limitada pelo volume de pesquisas”.  
**Hipótese:** a divisão de dados entre muitas RSAs impede leitura rápida de vencedores e o mercado local não tem demanda suficiente para sustentar tantas variações simultâneas.  
**Impacto:** aprendizado lento e decisões baseadas em amostras pequenas; aumentar orçamento não resolve a falta de demanda.  
**Ação recomendada:** consolidar grupos por intenção real e manter 1–2 RSAs fortes por grupo, priorizando categorias com estoque e busca comprovados.  
**Prioridade:** média  
**Métrica que vamos acompanhar:** cliques por grupo, termos úteis por grupo, MQL por categoria e estabilidade de CPA.

### Os relatórios não estão reconciliando no nível de anúncio

**Natureza:** tracking  
**Problema encontrado:** o total da campanha principal não bate com o total exibido em grupos/anúncios no mesmo período.  
**Evidência nos dados:** no nível campanha, a principal mostra R$ 936,70, 473 cliques e 20 conversões; no nível de grupos/anúncios, a mesma campanha mostra R$ 280,58, 103 cliques e 17 conversões. A campanha de promoções, por outro lado, mostra 5 conversões e R$ 227,54 nos dois níveis observados.  
**Hipótese:** diferença de filtro, relatório segmentado, anúncios históricos/removidos ou atraso de processamento; não é seguro assumir que o desempenho dos anúncios representa todo o custo da campanha.  
**Impacto:** risco de pausar anúncio vencedor ou premiar anúncio com base em uma visão incompleta.  
**Ação recomendada:** exportar as duas visões com o mesmo período, status, campanha, ação de conversão e segmentação; reconciliar por dia, campanha, grupo e anúncio antes de qualquer corte.  
**Prioridade:** alta  
**Métrica que vamos acompanhar:** custo, cliques e conversões devem fechar entre os níveis; tolerância apenas para atraso documentado do relatório.

### Testes em andamento (aguardando validação)

- `generate_lead_ads` como conversão Principal — validar lead real no MegaZap e qualidade comercial.
- Limpeza de termos e negativação por intenção — acompanhar CPA e MQL por termo.
- Destino específico por categoria/oferta — ainda não publicado; validar antes de comparar.

### Descartado nesta rodada (não recomendar de novo sem novo motivo)

- Aumentar orçamento como primeira ação: a campanha principal está limitada por volume de pesquisas, não por indicação explícita de orçamento, e a conta possui alerta de cobrança.
- Trocar imediatamente a estratégia Maximizar conversões: ainda não há reconciliação confiável de MQL/venda para escolher outro sinal.
- Criar PMax ou Display para “buscar escala”: a mensuração de venda e a reconciliação de relatórios ainda não passaram o gate.
