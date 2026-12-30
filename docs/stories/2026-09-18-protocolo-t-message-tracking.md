# Story — Tracking de leads por mensagens do Projeto 90 Dias

**Status**: Ready for Review  
**Story ID**: 2026-09-18-protocolo-t-message-tracking  
**Assignee**: @dev (Dex)  
**Created**: 2026-09-18

## Objetivo

Implementar o contrato local e o workflow importável para rastrear Meta Click-to-WhatsApp → DataCrazy → n8n → Meta CAPI, contando como lead a primeira mensagem respondida.

## Acceptance Criteria

- [x] Normaliza os eventos `conversation_started`, `lead_replied`, `mql_qualified`, `sql_scheduled`, `sale_won` e `lead_lost`.
- [x] Exige `lead_id`, data válida e `conversation_id` nos eventos de mensagem.
- [x] Preserva `ctwa_clid` e marca eventos sem atribuição como `unattributed`.
- [x] Não transporta PII para o payload analítico.
- [x] Gera `event_id` determinístico e deduplica reentregas.
- [x] Gera payload Meta CAPI com `business_messaging`, WhatsApp e `LeadSubmitted`.
- [x] Entrega workflow n8n importável sem segredos versionados.
- [x] Mantém `lead_replied` como único evento Meta habilitado por padrão.
- [x] Testes unitários passam com `node:test`.

## Limites externos

- [x] Importar e publicar o workflow na instância n8n autenticada da conta do Vitor Barbosa.
- [ ] Configurar no DataCrazy o gatilho de resposta e a URL de produção do webhook — bloqueado: a sessão autenticada não está vinculada a uma organização DataCrazy.
- [ ] Executar teste real controlado e conferir o evento no Meta Events Manager.

## File List

- `squads/ROI Wolves/clientes/michelle-barbosa-personal-t/tracking/message-tracking.mjs`
- `squads/ROI Wolves/clientes/michelle-barbosa-personal-t/tracking/message-tracking.test.mjs`
- `squads/ROI Wolves/clientes/michelle-barbosa-personal-t/tracking/n8n-workflow-message-tracking.json`
- `squads/ROI Wolves/clientes/michelle-barbosa-personal-t/tracking/README.md`

## Dev Agent Record

### Completion Notes

- Implementado normalizador, idempotência e conversão para Meta CAPI.
- Workflow n8n criado com feature gate por `PROTOCOL_T_ENABLED_EVENTS`.
- Workflow publicado no n8n: `Protocolo T | Mensagens → Meta CAPI`.
- URL de produção: `https://n8n-n8n.xoavmo.easypanel.host/webhook/protocolo-t-message-tracking`.
- Credencial de entrada: `DataCrazy Protocolo T — Webhook Auth`.
- Dataset Meta configurado: `619708919459800`.
- DataCrazy permanece pendente por ausência de organização acessível na conta autenticada.

### Validation

- `node --test squads/ROI Wolves/clientes/michelle-barbosa-personal-t/tracking/message-tracking.test.mjs` — 5/5 testes aprovados.
- JSON do workflow validado com `JSON.parse`.
