---
date: 2026-09-21
hora: 14:35
tipo: conversa
tags: [conversa, protocolo-t, datacrazy, credenciais]
---

# Conversa — 2026-09-21 Dados DataCrazy — Protocolo T

## Intenção do usuário

Obter `DATABASE_URL`, `DATACRAZY_API_TOKEN` e `DATACRAZY_API_BASE_URL` para o projeto Protocolo T.

## Resumo

A primeira sessão estava na conta errada (`barbosa.vitor@v4company.com`) e redirecionou para o cadastro/seleção de empresa. Após trocar para `clnzb1647@gmail.com`, a organização correta abriu e mostrou a chave existente `Central Protocolo T — Mensagens Comerciais`. O valor do token não é exibido novamente; a documentação informa que ele aparece apenas uma vez quando gerado.

O MVP em `/Users/vitorbarbosa/Documents/revenue-retention-os` está sem `DATABASE_URL` e `DATACRAZY_API_TOKEN` no `.env`. A base oficial da API foi confirmada como `https://api.g1.datacrazy.io/api/v1`.

## Decisões e aprendizados

- Não criar uma empresa nova só para destravar o acesso.
- Não gerar uma nova chave sem confirmação explícita, pois isso cria uma credencial persistente.
- Não registrar tokens ou URLs de banco em chat, memória ou nota.
- O próximo passo é obter convite/acesso à organização correta e definir o provedor do banco para obter o `DATABASE_URL`.

## Ações realizadas

- Consultado o contexto do Protocolo T e a documentação oficial da DataCrazy.
- Verificada a tela de chaves da DataCrazy; acesso bloqueado pela ausência de organização.
- Verificado o `.env` do MVP sem expor valores.
- Deixada a aba da DataCrazy na tela de seleção de empresa para continuidade.

## Arquivos e links relacionados

- [[squads/ROI Wolves/clientes/michelle-barbosa-personal-t/links]]
- [[2026-09-21-revenue-retention-os-mvp-implementado]]
- https://crm.datacrazy.io/config/api
- https://docs.datacrazy.io/essencials/get-token
- https://docs.datacrazy.io/api-reference/leads/buscar-leads
