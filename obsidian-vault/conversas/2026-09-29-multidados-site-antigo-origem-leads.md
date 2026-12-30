---
date: 2026-09-29
hora: 14:00
tipo: conversa
tags: [conversa, captura, multidados, tracking]
---

# Conversa — 2026-09-29 14:00

## Intenção do usuário

Identificar quem montou a integração de leads do site institucional `multidadosti.com.br` e distinguir a primeira aba da planilha de backup da aba da LP nova.

## Resumo

A planilha `Bakcup - Multidados` tem primeira aba `Leads - https://multidadosti.com.br/` (gid 0) e segunda aba `[V4] Nova LP` (gid 755742761). A primeira contém 87 linhas com dados, incluindo origem `google`, metadados de campanha e caminhos do site como `/contato/`; há erros na coluna Data, de modo que não foi possível provar quando entrou o último lead. O site institucional atual usa WordPress/Kadence Forms.

## Decisões e aprendizados

No n8n acessível, os workflows de captação Multidados `HalBoCF80TZltf5K`, `JwQNJeSOs6T7JLhp` e `PZ5xSZhiPqqr6XJN` estão ativos, mas todos escrevem na segunda aba (gid 755742761). Nenhum deles escreve na primeira. A ata de 21/05/2026 registra Adair explicando que Rafael configurava o webhook no sistema dele e encaminhava os leads ao Exact/ExactSales e à V4. A ata de 03/06/2026 registra a dependência do sistema do Rafael para leads do site institucional. Isto identifica Rafael como responsável pela integração legada segundo o relato do cliente, mas não prova qual ferramenta/instância executa hoje o fluxo, nem autoria técnica de cada componente. O n8n da V4 está sob projeto pessoal de Nathan (ferramentas.dittert), criado em 29/05 para a cópia antiga e 15/06 para o fluxo atual.

## Ações realizadas

- Abri site e planilha no Aside com conta `barbosa.vitor@v4company.com`.
- Li metadados e linhas das abas por consulta estruturada e os grafos publicados do n8n.
- Enviei no formulário institucional um registro sintético de auditoria. O site confirmou envio, mas a busca do e-mail sintético na primeira aba não retornou linha. Isso prova que o submit é aceito, mas não chega à primeira aba no fluxo observado após o teste.
- Não alterei formulários, planilha ou workflows.

## Arquivos e links relacionados

- [[Multidados TI]]
- [Planilha de backup](https://docs.google.com/spreadsheets/d/18lz1YbQflBIIU4MgyAm7PFDy7ZsFFySDZ17NUb9wKfk/edit)
- [Ata 21/05](../../squads/ROI%20Wolves/clientes/multidados-ti/checkins/Checkim%2021.05.2026.md)
- [Ata 03/06](../../squads/ROI%20Wolves/clientes/multidados-ti/checkins/Checkim%20Multidados%20-%2003.06.md)
