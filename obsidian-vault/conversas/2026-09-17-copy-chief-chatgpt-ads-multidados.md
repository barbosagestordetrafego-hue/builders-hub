---
date: 2026-09-17
tipo: conversa
tags: [conversa, multidados, chatgpt-ads, copy, leads-qualificados]
---

# Otimização de copy — ChatGPT Ads Multidados TI

## Intenção do usuário

Acionar o agente `copy-chief` para otimizar as campanhas do ChatGPT Ads da Multidados TI com base no contexto do cliente.

## Resumo

O diagnóstico TOC apontou como restrição dominante o desalinhamento entre context hints, anúncios, LP `/crm` e evento de otimização. A campanha deve validar demanda qualificada, não apenas `lead_created`.

## Decisões e aprendizados

- Manter o teste nos conjuntos 1 (incorporadoras) e 4 (construtoras que vendem diretamente).
- Manter os conjuntos 2 e 3 como rascunho até a LP sustentar claramente pós-venda e cobrança.
- Não escalar antes de validar `lead_qualified`/`qualify_lead`, deduplicação e CAPI.
- Copies finais devem respeitar título de 16–24 caracteres e copy de 32–48 caracteres.
- Auditoria operacional do copy-chief: Hopkins 87/100; cobertura funcional de triggers 26/30 (87%).
- Revisar CTR em 3 dias, copy/CPL em 7 dias e MQL/SQL/agendamento em 14 dias.

## Ações realizadas

- Subagente `copy-chief` acionado com missão `ads`.
- Nenhum arquivo de campanha foi alterado.
- Nenhuma campanha, orçamento ou anúncio foi operado no Ads Manager.
- Consulta ao GBrain tentada, mas bloqueada pelo servidor PGlite já aberto; análise baseada na KB local e nas notas recentes do projeto.

## Arquivos e links relacionados

- [[squads/ROI Wolves/clientes/multidados-ti/CLAUDE]]
- [[squads/ROI Wolves/clientes/multidados-ti/campanhas/chatgpt-ads-campanha-completa-13ago2026]]
- [[squads/ROI Wolves/clientes/multidados-ti/docs/tracking-openai-ads/README]]
- [[squads/ROI Wolves/clientes/multidados-ti/mission-control/apostas-vivas]]
- [[squads/ROI Wolves/clientes/multidados-ti/checkins/2026-09-08-review]]
