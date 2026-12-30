---
date: 2026-10-27
tipo: conversa
tags: [conversa, protocolo-t, datacrazy, telegram]
---

# Transferências pós-venda Protocolo T

## Intenção do usuário

A equipe confirma o plano pelo Telegram; o Apps Script aplica a etapa correta em Alunos após a espera mínima de 60 minutos.

## Resumo

O Apps Script reconhece PLAN_CONFIRMED autenticado, correlaciona pelo businessId e valida plano explícito sem deduzir pelo valor. O mapa de etapas está em propriedade do Script. Fila mantém idempotência, tentativas limitadas e LockService.

## Decisões e aprendizados

A API confirmou as etapas atuais por plano. O fluxo Telegram reporta vendas, mas a integração não foi encontrada nos arquivos acessíveis. A mensagem/resposta precisa ser conectada ao callback PLAN_CONFIRMED e validar o remetente da equipe. O movimento continua usando o negócio de Vendas, conforme o pedido inicial; isso altera contagem de conversão na etapa Fechou plano. Teste real e publicação não ocorreram.

## Ações realizadas

83 testes simulados passaram. Nenhuma escrita no CRM, publicação ou gatilho instalado. Configuração de produção segue desligada.

## Arquivos e links relacionados

[[michelle-barbosa-personal-t]]
- squads/ROI Wolves/clientes/michelle-barbosa-personal-t/lp/TRANSFERENCIAS.md
- https://api.datacrazy.io/v1/api/openapi/v1/json
