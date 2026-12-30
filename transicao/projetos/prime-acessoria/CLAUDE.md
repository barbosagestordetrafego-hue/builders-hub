# Contexto operacional — Prime Assessoria

## Escopo e objetivo

A Prime é uma consultoria imobiliária familiar de Niterói/RJ, com atuação no litoral fluminense e portfólio informado entre R$200 mil e R$45 milhões. O objetivo de negócio declarado em 06/07/2026 é chegar a R$200 mil de comissão líquida por mês, aproximadamente R$4 milhões em vendas.

O trabalho do squad envolve tráfego pago, criativos, rastreabilidade de origem e conexão com o CRM Superlógica (Arbo). Não presumir que quantidade de leads equivale a vendas: a qualidade, o atendimento e a atribuição até a venda precisam ser acompanhados.

## Pessoas e papéis

- Lucas: operação, campanhas, CRM e grupos de WhatsApp; interlocutor principal para validações.
- Luma: criativos, vídeos, roteiros e visitas aos imóveis.
- Eloá: autoridade jurídica e participação financeira; qualquer conteúdo profissional deve respeitar as regras aplicáveis da OAB.
- Pai/diretor: participa das decisões; nome e papel operacional não confirmados.
- Bianca e Vitor: condução do projeto pelo squad.

## Fontes e aquisição

- Meta Ads é a fonte ativa documentada, usando Facebook/Instagram e formulários instantâneos.
- A conta documentada é “CA - 1 - Principal Prime Imobiliária”, ID 1162659504755395.
- O site documentado é https://www.primeconsultoriaimobiliaria.com/.
- Google Ads foi planejado, mas o histórico registra bloqueio por falta de tracking no site; status atual precisa ser confirmado.
- TikTok e captação de imóveis (supply-side) aparecem como oportunidades, não como operações confirmadas.

## Fluxo Meta → CRM

O n8n recebe leads de formulários da Meta, normaliza os campos, verifica duplicidade, cria o lead na Superlógica e envia aviso ao Google Chat. O workflow documentado é “Facebook Leads Sheets para Superlogica CRM”, ID `olaz0yvZkIYOb4Y4`.

Estado operacional observado em 11/09/2026:

- workflow ativo/publicado;
- recorrência automática a cada 10 minutos;
- payload do CRM com `midia` derivada de `origem`, cuja origem esperada é “Facebook Lead Ads”;
- identificação preservada por `facebook_lead_id`, formulário e origem;
- execução recente sem novos leads, mas com processamento automático bem-sucedido;
- seis leads de formulário foram processados em 10/09; a interface do Meta Ads mostrou três resultados no mesmo período. Esses números são métricas diferentes e não devem ser comparados sem definir o evento e a janela.

O Google Chat recebeu mensagens de criação no CRM no teste documentado. Há um aviso de notificações do dispositivo desativadas; isso afeta o alerta local, não prova falha de criação no CRM.

## Regras de análise

- Distinguir lead de formulário, conversa, MQL, SQL, visita e venda.
- Para afirmar origem, usar os campos do formulário/Meta e o `facebook_lead_id`; não etiquetar leads de outras fontes como Facebook.
- Usar “Facebook Lead Ads” como valor padronizado da mídia; preservar campanha, anúncio, formulário e identificadores quando disponíveis.
- Validar sempre no n8n: execução, quantidade de itens, resposta da Superlógica e resposta do Google Chat.
- Não expor, copiar ou registrar tokens e credenciais. O `.env` existe e é segredo; consultar somente o `.env.example` quando necessário.
- Quando houver divergência Meta x CRM, registrar janela, fuso, evento, IDs e duplicidades antes de concluir que houve perda.

## Histórico essencial

- 20–25/05/2026: transição do projeto e recriação da automação após queda de planilha; origem histórica aparecia como Facebook Lead Ads.
- 17/06/2026: funil Meta reposicionado em topo/meio/fundo; conversão para público frio foi identificada como problema.
- 23/06/2026: campanhas de alcance e videoview lançadas; campanha de fundo ficou pendente.
- Q2 documentado: 592 leads, 431 conversas, R$4.237,49 investidos e CPL médio de R$1,98.
- 06/07/2026: meta financeira declarada e ausência de atribuição das três vendas recentes registrada.
- 23/07/2026: 133 leads Meta entre 01–22/07, CPL R$1,54; CRM mostrava apenas três visitas agendadas de anúncios, exigindo alinhamento comercial.

## Prioridades atuais

1. Monitorar automaticamente a cadeia Meta → n8n → Superlógica → Google Chat.
2. Confirmar no CRM a mídia “Facebook Lead Ads” e não alterar a origem de outras fontes.
3. Auditar leads antigos apenas com evidência de formulário/ID Meta; evitar tagging por suposição.
4. Fechar definição de MQL/SQL e atribuição de vendas com Lucas.
5. Resolver tracking do site/Google Ads e registrar a cadência de criativos.

## Convenções

Marcar fatos não confirmados com `[A CONFIRMAR]` e hipóteses com `[INFERIDO]`. Atualizar este contexto e o Mission Control quando uma call, auditoria ou alteração operacional trouxer informação nova. Não apagar histórico sem registrar a mudança.
