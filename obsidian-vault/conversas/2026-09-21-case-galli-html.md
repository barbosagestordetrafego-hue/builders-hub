---
date: 2026-09-21
hora: 09:30
tipo: conversa
tags: [conversa, galli, case, html, apresentacao]
---

# Conversa — 2026-09-21 — Case Galli em HTML

## Intenção do usuário

Criar um case em HTML para apresentar a uma loja, usando os dados do Growth Pack e o histórico de reuniões da Galli.

## Resumo

Foi criada uma apresentação navegável de arquivo único. A narrativa posiciona o case como integração entre mídia, operação comercial e mensuração: a restrição não era apenas gerar demanda, mas transformar intenção em venda com mensuração confiável.

Por solicitação do usuário, setembro foi desconsiderado. O recorte usado é maio contra os 11 primeiros dias de junho: investimento de R$ 1.854,06 para R$ 816,27 (-56%), conversas/leads de 16 para 23, vendas de 3 para 7 e custo por venda calculado de aproximadamente R$ 618,02 para R$ 116,61. Junho é parcial, então a apresentação deixa essa diferença de janela explícita.

## Decisões e aprendizados

- Manter “conversas/leads reportados” e “custo por venda” na apresentação; não chamar os valores de faturamento total da loja.
- Excluir setembro, julho, agosto e o acumulado de três meses da narrativa principal.
- Comparar maio com os 11 primeiros dias de junho apenas como evolução de eficiência, deixando a diferença de janela visível.
- Mostrar a mensuração como parte do valor do trabalho: LP, UTMs, CRM/Tintim e rotina comercial.
- Manter a ressalva de que junho é parcial e que os dados ainda precisam de reconciliação com Tintim, Kommo e PDV.

## Ações realizadas

- Criado o HTML `outputs/galli-case/galli-case-loja.html`.
- Incluída narrativa em seções: ponto de partida, três frentes de atuação, resultados mensais, restrição dominante e aprendizados para outra loja.
- Validado estruturalmente com Node e visualmente em 375 px no navegador após a revisão.
- Case deixado aberto no navegador para apresentação.
- Aplicada a paleta do brandbook: Creamy Latte, Caramel Roast, Mocha Bean, Warm Cappuccino e Espresso Shot, com tipografia editorial serifada.
- Copys revisadas com o copy-chief, reforçando contraste, especificidade dos números e urgência apenas onde há evidência.
- Refinamento UX com `aiox-ux-design-expert`: tokens semânticos do brandbook, remoção dos resíduos verde/vermelho do tema anterior, âncora “Ver o impacto no recorte” e validação de acessibilidade/estrutura no Chrome.
- Título principal simplificado para “Case lojas de roupa Galli” e chamada de resultado ajustada para “Mais vendas, com menos investimento.”, seguindo a referência visual enviada.
- A skill “Fable Design” não foi localizada no workspace; aplicado o fallback `designer-criar-lp` com direção editorial baseada no print enviado.

## Revisão de copy — 2026-09-21

- Headline ajustada para enfatizar eficiência sem apagar a diferença de janela.
- Texto passou a dizer explicitamente “maio vs. 1–11 de junho de 2026” e “junho parcial”.
- “Conversas/leads” foi qualificado como recorte reportado; custo por venda foi qualificado como calculado.
- Incluídos faturamento reportado de R$ 2.058 para R$ 2.867 e ROAS informado de 1,11x para 3,51x.
- Removidos “CAC” e “vendas atribuídas”, além de qualquer menção a julho, agosto ou setembro na copy do HTML.
- QC factual e estrutural aprovado com Node; sem depoimentos, percentuais ou resultados adicionais.

## Arquivos e links relacionados

- [[squads/ROI Wolves/clientes/galli/CLAUDE]]
- [[squads/ROI Wolves/clientes/galli/checkins/2026-09-14-growth-pack]]
- [[conversas/2026-09-15-galli-report-churn]]
- [[conversas/2026-09-13-galli-numeros-tintim]]
- [[squads/ROI Wolves/clientes/galli/calls/BrandStorm gALLI 11.05]]
- [[squads/ROI Wolves/clientes/galli/checkins/Replanejamento de Quarter 15.07]]
- [Case Galli em HTML](../../outputs/galli-case/galli-case-loja.html)
