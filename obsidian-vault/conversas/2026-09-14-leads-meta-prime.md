---
date: 2026-09-14
hora: 09:57
tipo: conversa
tags: [conversa, captura, prime, meta-ads, leads]
---

# Conversa — 2026-09-14 09:57

## Intenção do usuário

Listar os leads da Prime vindos de Meta Ads.

## Resumo

A execução mais recente do workflow `Facebook Leads Sheets para Superlogica CRM` confirmou 18 leads válidos com origem/mídia `Facebook Lead Ads`, na janela móvel de 24 horas consultada pela automação. Na validação posterior do CRM, o corte de setembro (01/09/2026 00:00 BRT até 14/09/2026) encontrou 10 leads com a mídia exata `Facebook Lead Ads`: 9 em Pré-atendimento e 1 em Em Atendimento.

## Decisões e aprendizados

- Leads de formulário foram separados de métricas agregadas do Meta Ads.
- A automação exclui o formulário de remarketing e não deve ser usada para afirmar histórico completo sem uma janela definida.
- O endpoint de leads da Superlógica retorna 30.691 registros gerais e não aplicou filtro de mídia no parâmetro `search`; a lista entregue foi baseada na execução do workflow e identificada como janela de 24 horas.

## Ações realizadas

- Consultado o workflow ativo e sua execução mais recente.
- Extraídos nome, telefone, código do imóvel, formulário e Facebook Lead ID dos 18 leads.
- Consultado o endpoint de leads da Superlógica e agrupados os 10 registros de setembro por status.
- Investigada a divergência em quatro execuções consecutivas do workflow: 18 leads válidos normalizados pela Meta, apenas 2 consultas de duplicidade, 2 duplicados registrados e nenhuma criação no CRM.
- Confirmado que o ramo de duplicidade não atualiza a mídia de contatos existentes; dois leads Meta encontrados por telefone permanecem como `Importação externa` no CRM.
- Nenhuma credencial foi exposta ou registrada nesta nota.

## Diagnóstico da divergência

- [CONFIRMADO] O workflow repete a coleta dos 18 leads a cada 10 minutos, mas trava no processamento após os dois primeiros itens (AP0793_PRIMOB); os demais não chegam à criação.
- [CONFIRMADO] A janela da Meta é móvel de 24 horas, então períodos anteriores ao último dia não são recuperados quando o fluxo falha ou fica parado.
- [CONFIRMADO] O fluxo exclui os formulários `FORM - V4_RMK01` e `FORM - Remarketing`, além de descartar leads sem telefone/e-mail.
- [INFERIDO] Para bater cadastro e CRM, será necessário corrigir o avanço do loop, atualizar a mídia quando o contato já existir e executar um backfill do período de setembro.

## Atualização — correção e backfill

- O fluxo foi reestruturado sem os loops que interrompiam o processamento; consultas e criações passaram a usar lote unitário, tentativas e intervalo entre chamadas.
- O backfill de 01/09/2026 00:00 BRT até 14/09/2026 encontrou 110 eventos válidos da Meta, correspondentes a 109 telefones únicos. Um telefone apareceu em dois eventos Meta.
- Antes do backfill havia 31 eventos já atribuídos a `Facebook Lead Ads`; os demais foram encaminhados ao CRM. O endpoint aceitou 79 chamadas na primeira recuperação e 23 chamadas na reaplicação após o teste de card.
- O parâmetro de mídia do card foi ajustado e validado com evento real: a Josiane passou a exibir `Facebook Lead Ads` na aba `Cards cliente`.
- A lógica de deduplicação foi corrigida para considerar a mídia do lead e a relação entre `facebook_created_time` e `updatedat`, evitando novos replays do mesmo evento.
- O fluxo voltou ao modo automático de 3 dias, está ativo e foi validado sem erros estruturais.
- Efeito colateral identificado: execuções automáticas anteriores à correção geraram cards Facebook repetidos em pelo menos um contato. A remoção dos extras exige confirmação destrutiva e identificação dos IDs internos dos cards.
- Status dos 109 contatos únicos no recorte, por combinação dos registros validados: 31 Aguardando Atendimento, 57 Pré-atendimento, 20 Em Atendimento e 1 Visita Agendada. A contagem final deve ser reconferida após a limpeza dos cards repetidos.

## Atualização — processamento serial contínuo

- Foi testado um `Loop Over Items` explícito, mas a execução real parou no primeiro item; a estrutura foi revertida para não deixar a automação travada.
- A configuração final mantém o workflow ativo a cada 10 minutos e usa batching nativo de `batchSize: 1` tanto na consulta de duplicidade quanto na criação no Superlógica, com intervalo de 1,2 s e retry individual.
- A execução controlada 118823 processou 29 leads separadamente: 29 normalizados, 29 consultas de duplicidade, 29 decisões e 29 logs de duplicado, sem criação indevida.
- O workflow ativo foi validado novamente com 14 nós, 13 conexões válidas, zero erros e zero avisos estruturais.
- A execução manual 118828 confirmou o estado final após o rollback: 28 leads normalizados, 28 consultas, 28 decisões e 28 logs de duplicado, sem erro e sem chamada de criação.
- Os nodes `Log Duplicado` e `Log Criado1` foram ajustados para retornar um item por lead, preservando o pareamento com a entrada; o alerta do Google Chat passa a acompanhar cada criação individual.

## Verificação automática mais recente

- A execução automática 118831 terminou com sucesso em 14/09/2026 às 13:51 BRT.
- No recorte móvel de 3 dias, foram encontrados 28 leads válidos; os 28 passaram por consulta individual de duplicidade, decisão e log, sem erro.
- O workflow continua ativo a cada 10 minutos. Os dois formulários de remarketing e a exceção de um lead específico permanecem fora do fluxo até autorização explícita para incluí-los.
- Na mesma execução, a Meta retornou 10 leads no formulário `FORM - Remarketing` (`1598748862036285`) e nenhum no `FORM - V4_RMK01` (`1380352037535244`); esses 10 não entraram na normalização por causa dos filtros.

## Atualização — remarketing autorizado e bloqueio da API

- O escopo foi ajustado para processar somente `FORM - Remarketing` (`1598748862036285`); o lead `1766039094531356` continua ignorado e `FORM - V4_RMK01` continua excluído.
- A normalização atual identificou 9 leads de remarketing na execução 118870; 2 já estavam no CRM com a mídia `Facebook Lead Ads` e 7 foram encaminhados para criação individual.
- A Superlógica rejeitou a criação dos 7 restantes porque o formulário não fornece código de imóvel: `400 — Está faltando código do imóvel`.
- O workflow está temporariamente desativado enquanto não houver uma referência de imóvel válida ou uma rota da API que permita criar o contato apenas com a mídia Facebook. Nenhum imóvel foi atribuído por suposição.

## Atualização — planilha como fonte de formulários

- A planilha `FORMS prime` foi confirmada como a lista de formulários autorizados: 67 linhas, 65 IDs únicos, na aba `Página1`, coluna `A` (`ID`).
- O fluxo foi ajustado para ler essa planilha a cada execução e consultar somente os formulários listados nela; deixou de depender da listagem ampla de formulários retornada diretamente pela Meta.
- A validação estrutural após a troca confirmou 14 nós, 13 conexões válidas, 9 expressões avaliadas, zero erros e zero avisos.
- O fluxo permanece desativado até resolver o requisito da API da Superlógica para código de imóvel nos leads sem referência.

## Atualização — automação contínua a cada 5 minutos

- Por decisão do usuário, o workflow `Facebook Leads Sheets para Superlogica CRM` foi deixado ativo em modo contínuo.
- O gatilho publicado está configurado para executar a cada 5 minutos.
- A rotina lê a planilha `FORMS prime`, consulta os formulários autorizados e processa os leads individualmente, com consulta de duplicidade e envio para o CRM usando a mídia/tag `Facebook Lead Ads`.
- A execução manual de confirmação `119012` terminou com sucesso após a ativação; leu 67 linhas da planilha, normalizou 65 IDs únicos e não apresentou erro de execução.
- A validação estrutural final confirmou 16 nós, 15 conexões válidas, zero erros e zero avisos.
- Nenhum imóvel foi inventado: quando a Superlógica não consegue identificar o código exigido, o item é registrado como pendente para não interromper o loop.

## Teste de validação

- Foi validado um lead real retornado pelo Meta: Bruna, telefone `21990394323`, formulário associado ao imóvel `CA1612_PRIMOB`.
- O CRM exibiu `Origem: Facebook Lead Ads`, imóvel `CA1612_PRIMOB` e etapa `Pré-atendimento`.
- A execução de confirmação terminou com sucesso, validando a captura, a consulta e a identificação da mídia no CRM.

## Validação contínua — 15/09/2026

- O workflow está ativo e executando em intervalos observados de 5 minutos; as execuções 119997, 120002, 120007, 120016, 120021, 120027 e 120033 terminaram com sucesso.
- A execução mais recente (120033, 09:10 BRT) leu 67 linhas da planilha, normalizou 65 formulários únicos e percorreu 87 itens no loop de leads.
- Nessa execução, 12 leads foram reconhecidos na memória com status `criado_superlogica`, evitando duplicação. Não houve erro nem nova criação necessária no ciclo.
- O CRM exibiu múltiplos cards com `Origem: Facebook Lead Ads`, incluindo leads nas etapas `Pré-atendimento` e `Em Atendimento`.
- A validação estrutural permanece válida. Há apenas um aviso informativo sobre a conexão do nó final à saída `done`; o fluxo está concluindo as execuções com sucesso e não há falha operacional observada.

## Arquivos e links relacionados

- [[squads/ROI Wolves/clientes/prime-acessoria/AGENTS]]
- [[squads/ROI Wolves/clientes/prime-acessoria/CLAUDE]]
- [[squads/ROI Wolves/clientes/prime-acessoria/campanhas/meta-ads-relatorio-2026-06-23]]
