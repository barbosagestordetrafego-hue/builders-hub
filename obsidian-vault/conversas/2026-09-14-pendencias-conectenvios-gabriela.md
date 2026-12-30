---
date: 2026-09-14
hora: 08:58
tipo: conversa
tags: [conversa, captura, conectenvios, tracking, leads]
---

# Conversa — 2026-09-14 08:58

## Intenção do usuário

Levantar as pendências do lado da Conectenvios para cobrar Gabriela com prioridade, especialmente tracking e a lista de leads cadastrados desde fevereiro.

## Resumo

A restrição dominante continua sendo a ausência de dados confiáveis de origem e ativação. O tracking de Pontos apresentou quebra entre landing page, n8n/V4 e Pipefy; em Sistema, o Google reportou cadastros, mas ainda não conseguimos acompanhar de forma confiável login, primeiro envio e receita.

## Decisões e aprendizados

- Prioridade P0: corrigir o incidente de tracking de Pontos e validar um lead de teste ponta a ponta.
- Prioridade P0: receber a base histórica de leads desde fevereiro com cadastro, origem e comportamento de envio.
- Não escalar mídia enquanto origem, ativação e receita não estiverem conciliadas.
- Separar o que depende da Conectenvios/TI do que será executado pela V4 após o recebimento dos dados.
- Não cobrar acesso direto ao CRM próprio: a V4 não consegue obter esse acesso; pedir exportação estruturada ou relatório equivalente.
- Não cobrar um webhook da V4 para WhatsApp/MTIC: essa integração é responsabilidade da operação/tecnologia da Conect, se existir.
- Acesso à Página do Meta foi concluído; remover da lista de bloqueios.
- A margem de contribuição depende da lista histórica de leads e envios.
- MQL/SQL ainda não têm critérios oficiais; o próximo passo é definir os critérios em conjunto.
- O incidente de tracking de Pontos foi refinado: leads falham quando o identificador do estabelecimento contém letras no campo de número, por exemplo, `455 Loja 2`; a API retorna `Número deve conter apenas dígitos` e o lead não é criado no CRM.
- Gabriela esclareceu que a base histórica não guarda origem, confirmação/login ou atribuição por campanha; não é possível recuperar esses campos desde fevereiro.
- A Conect já envia semanalmente quantidade de envios e receita; o ajuste viável imediato é acrescentar a data do primeiro envio. A atribuição por campanha será enviada quando o novo tracking começar a registrar essa origem.
- A integração de Pontos aparenta estar normal na semana atual/anterior; o erro de validação alfanumérica deve ser tratado como caso específico a confirmar, não como prova de quebra geral do fluxo.

## Ações realizadas

- Organizada uma cobrança para Gabriela com os bloqueios client-side, responsáveis esperados e dados mínimos necessários.
- Registrada a necessidade de pedir a lista desde fevereiro com data de cadastro, identificação do lead, origem/UTM, confirmação/login, primeiro envio, quantidade/valor de envios e status atual.
- Corrigidos os status das pendências conforme validação do usuário em 14/09/2026.
- Usuário informou que a mensagem técnica já foi enviada à equipe/Conect e segue sem resposta; próxima cobrança deve pedir confirmação de recebimento, responsável e prazo de correção/teste.
- Gabriela respondeu às pendências em 14/09/2026; cobrança deve ser ajustada para não pedir dados históricos que não existem.

## Arquivos e links relacionados

- [[2026-09-13-otimizacao-conectenvios]]
- [[2026-09-13-metricas-google-sistemas-conectenvios]]
- [[squads/ROI Wolves/clientes/conectenvios/docs/mensagem-ti-tracking-2026-09-09]]
- [[squads/ROI Wolves/clientes/conectenvios/mission-control/combinados]]
