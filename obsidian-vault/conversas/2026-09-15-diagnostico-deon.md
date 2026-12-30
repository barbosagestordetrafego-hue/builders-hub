---
date: 2026-09-15
hora: 00:00
tipo: conversa
tags: [conversa, deon, diagnostico, toc]
---

# Conversa — Diagnóstico Deon

## Intenção do usuário

Operar e diagnosticar o projeto da Deon Home Center.

## Resumo

O diagnóstico atual aponta como restrição dominante a cegueira de mensuração do funil: não existe ligação confiável entre investimento, origem do lead, MQL, SQL, venda, receita e margem, separando Meta, Google, GND, permuta e vendas não mapeadas.

O alvo de R$ 130 mil/mês ainda é herdado e não foi validado com o cliente. Também há metas conflitantes nos materiais de setembro, portanto não devem ser tratadas como uma única meta oficial.

## Decisões e aprendizados

- Não escalar verba nem usar CPL/CPA de evento como CAC de venda antes da conciliação.
- Manter Meta e Google separados; separar receita, GND, permuta e não mapeado.
- Priorizar uma conversão real de lead e a reconciliação com o MegaZap; usar exportação manual até a API estar validada.
- Tratar Google `generate_lead_ads` como evento provisório, não como venda.
- Hipótese ainda não provada: depois da mensuração, a próxima restrição pode ser oferta/destino ou capacidade comercial.

## Ações realizadas

- Revisados contexto, transição, check-ins, Growth Pack, auditorias do Google Ads, integração MegaZap, campanhas e painel de restrições.
- Nenhuma credencial, campanha, orçamento, site ou integração externa foi alterada.
- A consulta CLI ao GBrain foi bloqueada pelo lock `live_serve` do PGLite; o banco continua aberto pelo servidor MCP.

## Arquivos e links relacionados

- [[../../squads/ROI Wolves/clientes/deon/AGENTS|Contexto do cliente]]
- [[../../squads/ROI Wolves/clientes/deon/docs/transicao-deon|Transição Deon]]
- [[../../squads/ROI Wolves/clientes/deon/mission-control/auditorias-google-ads|Auditorias Google Ads]]
- [[../../squads/ROI Wolves/clientes/deon/mission-control/integracao-megazap|Integração MegaZap]]
- [[../../bases/estrategia/diagnosticos/deon-2026-09-13|Diagnóstico TOC anterior]]
