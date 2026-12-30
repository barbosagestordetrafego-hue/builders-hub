---
date: 2026-09-13
hora: 11:50
tipo: conversa
tags: [conversa, produto, saas, personal-trainer, retencao, toc]
---

# Conversa — Sistema de receita e retenção para personal trainers

## Intenção do usuário

Planejar, antes de implementar, um sistema que ajude personal trainers a ler os números do negócio, reduzir perda de alunos e aumentar faturamento. O usuário quer uma sabatina progressiva para revelar gaps, pesquisa da história e das fragilidades da MFIT e recomendação de modelo do Codex para planejamento e execução.

## Resumo

A descoberta foi classificada como arquitetural. A hipótese inicial é posicionar o produto como sistema operacional de receita e retenção do personal, usando o aplicativo do aluno como superfície secundária. O caso [[squads/ROI Wolves/clientes/michelle-barbosa-personal-t/CLAUDE|Protocolo T]] funciona como laboratório real: já há volume de aquisição e base, mas o ciclo lead → venda → ativação → renovação → churn não está reconciliado.

O usuário concordou com uma tese de público de maior ticket, mas questionou o corte inicial de 80–500 alunos por parecer restritivo. A hipótese foi revisada para segmentar pelo momento de complexidade operacional, não apenas por headcount: personal ou pequena consultoria online com aproximadamente 25–100 alunos, receita suficiente para pagar por recuperação de receita e pelo menos um gargalo mensurável de retenção ou atendimento.

O usuário aprovou começar por esse beachhead: personal trainer em crescimento, com operação enxuta e aproximadamente 25–100 alunos. O produto maior poderá subir para consultorias mais estruturadas após a validação.

O usuário decidiu aplicar a tese primeiro no próprio Protocolo T para recuperar renovações. A restrição operacional foi refinada: o problema imediato é falta de uma fila confiável de renovação com contexto e próxima ação, não escolha de canal. O piloto recomendado começa pelos 35 sinais de parcela final sem pagamento posterior, com WhatsApp como canal primário e e-mail como apoio, excluindo cancelamentos confirmados, casos sensíveis e contatos sem permissão.

O usuário pediu primeiro o relatório de setembro do CRM para otimizar campanhas. Foi criado um relatório com dados disponíveis até 10/09 e um snapshot de pipeline, deixando explícito que MQL, SQL, vendas e receita por origem/campanha ainda estão `SEM DADO` e não devem orientar redistribuição de verba até a cadeia CRM → n8n → Meta ser validada.

Após o usuário mover um negócio para validação, o workflow ativo `Protocolo T | CRM → Meta CAPI (MQL/SQL)` permaneceu com zero execuções: o evento não chegou ao n8n. A tentativa de puxar campanhas na conta Meta `act_4959138934191165` retornou HTTP 403 por falta de `ads_read`, e a conta não apareceu na lista acessível pelo token atual. Otimização de verba fica aguardando correção desses dois acessos/instrumentações.

O usuário pediu o mapeamento completo para rodar a operação a 100%. Foi criado um mapa com fases de correção CRM → n8n, liberação Meta, validação de eventos, relatório por campanha, regras de otimização e régua de renovação.

A MFIT surgiu como ideia de TCC em 2014, tornou-se startup em 2018 e declara mais de 200 mil personais e cerca de 5 milhões de alunos. Sua escala, preço baixo e amplitude tornam fraca uma disputa centrada apenas em funcionalidades ou aparência. A diferenciação candidata é comprovar receita recuperada, renovação antecipada e tempo operacional liberado.

## Decisões e aprendizados

- Usar TOC para identificar uma restrição dominante antes de definir backlog.
- Conduzir a descoberta com uma pergunta estratégica por vez e resposta recomendada.
- Não iniciar frontend nem backend antes de validar público inicial, promessa, mecanismo econômico e MVP.
- Tratar os números do Protocolo T como evidência de um caso, não como verdade de todo o mercado.
- Evitar usar 80 alunos como corte rígido; validar primeiro o segmento de crescimento com operação enxuta.
- Usar o Protocolo T como laboratório operacional e medir receita recuperada antes de transformar o fluxo em produto.
- Não fazer disparo massivo; iniciar com lote segmentado, revisão humana e rastreabilidade de respostas, opt-outs e receita recuperada.
- Recomendação preliminar de modelo: Astra para decisões arquiteturais e consolidação; Luna High para exploração rotineira; Sol ou Terra para implementação e revisão conforme complexidade.

## Ações realizadas

- Leitura do HOME, mapa do vault, base de estratégia/TOC e contexto do Protocolo T.
- Leitura do diagnóstico de retenção/MRR, tracking e restrição viva do Protocolo T.
- Pesquisa inicial da história, escala, preços e reclamações públicas da MFIT.
- Consulta da documentação oficial da OpenAI sobre seleção e capacidade dos modelos atuais.
- Criação do [[squads/ROI Wolves/clientes/michelle-barbosa-personal-t/docs/relatorio-crm-setembro-2026-09-13|Relatório CRM — Setembro/2026]].
- Criação do [[squads/ROI Wolves/clientes/michelle-barbosa-personal-t/docs/mapa-operacional-crm-campanhas-2026-09-13|Mapa operacional — CRM, mídia e otimização]].
- Orientação operacional para liberar a conta Meta `act_4959138934191165`: começar com `ads_read`, reautorizar a integração/token e só conceder `ads_management` se houver autorização para executar alterações de campanha via API.

## Arquivos e links relacionados

- [[HOME]]
- [[bases/estrategia/CLAUDE|Estratégia]]
- [[squads/ROI Wolves/clientes/michelle-barbosa-personal-t/mission-control/restricao-viva-2026-08-28|Restrição viva — Protocolo T]]
- [[squads/ROI Wolves/clientes/michelle-barbosa-personal-t/docs/diagnostico-retencao-mrr-crm-2026-09-10|Diagnóstico de retenção — Protocolo T]]
- [MFIT — Sobre nós](https://pages.mfitpersonal.com.br/pages/mfit.html)
- [OpenAI — Model guidance](https://developers.openai.com/api/docs/guides/latest-model)
- [Meta — Marketing API authorization](https://developers.facebook.com/docs/marketing-api/get-started/authorization/)
