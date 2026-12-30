# Otimização de campanhas — 06 a 12/09/2026

## Objetivo

Melhorar a eficiência das campanhas da Conectenvios sem aumentar a verba, priorizando qualidade do lead, confiabilidade da medição e receita por produto.

## Diagnóstico TOC

- **Meta real:** gerar usuários confirmados, primeiro envio e receita — não apenas conversões reportadas pelas plataformas.
- **Restrição dominante:** tracking/funil pós-clique ainda não diferencia cadastro, usuário confirmado e primeiro envio.
- **O que mudar:** retirar desperdício evidente e alinhar a leitura à qualidade real.
- **Para o que mudar:** menos gasto em tráfego irrelevante ou criativo sem resposta, mantendo os bolsões com sinal positivo.
- **Como causar a mudança:** pausar o anúncio sem lead, adicionar negativa de pesquisa e manter budget/escala congelados até validar o tracking.

## Dados da janela

### Meta Ads

| Frente | Investimento | Impressões | Cliques | CTR | CPC | Frequência | Resultado reportado |
|---|---:|---:|---:|---:|---:|---:|---|
| Pontos | R$ 48,94 | 3.954 | 171 | 4,32% | R$ 0,29 | 1,39 | 1 lead; 2 conversas iniciadas |
| Sistema | R$ 84,61 | 3.251 | 19 | 0,58% | R$ 4,45 | 3,23 | 3 leads, a confirmar no CRM |
| Topo | R$ 41,94 | 8.312 | 100 | 1,20% | R$ 0,42 | 1,21 | engajamento/tráfego, sem lead direto |

No Sistema, `AD08 - loggi` gerou 3 leads reportados com R$ 41,91. O `AD03 - quanto custaria seu ultimo envio?` consumiu R$ 41,94, teve 7 cliques e 4 visualizações de conteúdo, mas zero lead.

### Google Ads

| Frente | Investimento | Impressões | Cliques | CTR | Conversões reportadas | Custo por conversão |
|---|---:|---:|---:|---:|---:|---:|
| PMax Sistema | R$ 223,34 | 6.123 | 233 | 3,81% | 13 | R$ 17,18 |
| Search Pontos — envio de frete | R$ 85,51 | 274 | 26 | 9,49% | 0 | — |

As 13 conversões da PMax não foram tratadas como vendas ou usuários ativos, pois a conta ainda apresenta divergência entre conversão do Google e usuário confirmado no CRM/Pipefy.

## Comparação semana a semana — PMax Sistema

| Métrica | 30/08–05/09 | 06/09–12/09 | Variação |
|---|---:|---:|---:|
| Investimento | R$ 211,82 | R$ 223,34 | +5,4% |
| Impressões | 4.787 | 6.123 | +27,9% |
| Cliques | 224 | 233 | +4,0% |
| CTR | 4,68% | 3,81% | -0,87 p.p. |
| CPC médio | R$ 0,95 | R$ 0,96 | +1,4% |
| Conversões reportadas | 12 | 13 | +8,3% |
| CPA reportado | R$ 17,65 | R$ 17,18 | -2,7% |

Leitura: houve ganho marginal de eficiência, mas o aumento de impressões veio acompanhado de queda de CTR. É melhora de entrega, não evidência suficiente para escalar.

## Alterações executadas

1. **Meta:** anúncio `AD03 - quanto custaria seu ultimo envio?` (`120251329146700070`) pausado.
2. **Google Search Pontos:** negativa de frase `coleta de lixo` adicionada ao grupo `01- Águas Claras - Brasília` (`201510803714`).
3. **Google Search Sistema:** adicionadas as negativas de frase `ponto de coleta`, `frete grátis`, `trabalhe conosco`, `Mercado Livre`, `Shopee` e `Amazon` aos grupos `Comparação de Transportadoras` (`197473995286`) e `Sistema — Cotação de Frete (Alto Volume)` (`198821245437`).

As alterações foram verificadas após a execução.

## Decisões de preservação

- Não aumentar budget — congelamento de verba continua vigente.
- Não escalar a PMax até validar conversão → usuário confirmado → primeiro envio → receita.
- Não ativar a Search Sistema apenas com base em conversões de plataforma sem tracking validado.
- Não alterar lance da PMax enquanto o asset group estiver com força “Média” e o evento de primeiro envio não estiver disponível.
- Não negativar Shopee, Mercado Livre, Jadlog ou Loggi na frente Pontos: esses termos podem representar demanda válida para pontos de coleta.

## Próximo ciclo de leitura

Em 7 dias, comparar por origem/campanha: cadastro, confirmação, login, primeiro envio, faturamento e receita. Critério para qualquer escala: conversão validada no CRM e melhora do funil, não apenas CPL/CPA reportado pela plataforma.

**Dados ainda faltantes:** margem de contribuição, origem/UTM por lead, usuários confirmados no período e primeiro envio por campanha.
