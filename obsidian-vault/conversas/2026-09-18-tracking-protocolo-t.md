---
date: 2026-09-18
hora: 20:30
tipo: conversa
tags: [conversa, tracking, protocolo-t, datacrazy, n8n]
---

# Conversa — 2026-09-18 Tracking Protocolo T

## Intenção do usuário

Aplicar o tracking de leads por mensagens do Projeto 90 Dias pela conta do Vitor Barbosa e remover a automação antiga associada a `barbosa.vitor@v4company.com`.

## Resumo

O workflow antigo foi arquivado. O novo workflow foi importado e publicado no n8n da conta do Vitor Barbosa, com entrada protegida pelo DataCrazy e envio inicial de `lead_replied` para a Meta CAPI.

## Decisões e aprendizados

- Lead é contado quando responde à primeira mensagem.
- `ctwa_clid` permanece como chave principal de atribuição.
- Não criar uma organização DataCrazy nova só para destravar a configuração.
- A restrição atual é acesso à organização correta do DataCrazy.

## Ações realizadas

- Publicado `Protocolo T | Mensagens → Meta CAPI`.
- URL: `https://n8n-n8n.xoavmo.easypanel.host/webhook/protocolo-t-message-tracking`.
- Dataset Meta: `619708919459800`.
- Verificado bloqueio no DataCrazy: conta autenticada sem organização vinculada.

## Arquivos e links relacionados

- [[squads/ROI Wolves/clientes/michelle-barbosa-personal-t/docs/tracking-arquitetura-2026-09-07|Arquitetura de tracking]]
- [[docs/stories/2026-09-18-protocolo-t-message-tracking|Story do tracking]]
