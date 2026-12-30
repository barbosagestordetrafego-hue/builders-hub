---
date: 2026-09-17
hora: 10:02
tipo: conversa
tags: [conversa, captura, multidados, linkedin, tracking]
---

# Conversa — 2026-09-17 10:02

## Intenção do usuário

Dar prioridade ao tracking do projeto Multidados e realizar a configuração do LinkedIn para apoiar a atração de leads qualificados.

## Resumo

Foi selecionada a arquitetura mínima segura: Insight Tag site-wide via GTM para atribuição e audiência; conversão de lead qualificado permanece server-side, originada no CRM/n8n após a qualificação.

## Decisões e aprendizados

- Não disparar conversão de lead qualificado em `mdti_form_submit`, `/obrigado`, `generate_lead`, Meta Lead ou OpenAI `lead_created`.
- Partner ID confirmado no Campaign Manager da conta Multidados `514728832`: `8249233`.
- GBrain permaneceu indisponível por lock ativo do PGlite; o contexto local e a validação dos agentes foram usados, sem inventar IDs ausentes.

## Ações realizadas

- No container `GTM-TSQJZG66`, workspace 19, criada a tag `MDTI LinkedIn Base` como HTML personalizado.
- Código configurado com Partner ID `8249233` e acionador `Initialization - All Pages`.
- Publicada a versão 19, ativa em 17/09/2026 por `barbosa.vitor@v4company.com`.
- Validada a LP `https://lp.multidadosti.com.br/crm`: exatamente um script `licdn.com` e o Partner ID `8249233` presentes.
- Não foi conectada a conta do LinkedIn ao Google Tag Manager nem criada conversão CAPI, pois isso exige concessão de acesso e credencial/token do LinkedIn.

## Arquivos e links relacionados

- [[squads/ROI Wolves/clientes/multidados-ti/docs/tracking-arquitetura-lp-crm]]
- [[squads/ROI Wolves/clientes/multidados-ti/docs/gtm-implementacao-mql-multidados-2026-08-28]]
- [[obsidian-vault/conversas/2026-09-16-validacao-multidados-meta-leads]]
- [[obsidian-vault/conversas/2026-09-17-arquitetura-campanha-multidados]]
