---
tags: [cliente, galli, meta-ads, rastreamento, lp]
date: 2026-06-10
status: ativo
---

# Galli — Rastreamento Meta Ads

## Situação atual

O sistema de rastreamento LP → Kommo está **100% funcional** (testado e confirmado em 10/06).

**Dois fluxos paralelos rodando:**

**Fluxo A — rastreado (LP):**
Ad → `usegalli.com.br` → clique no botão → API cria lead no Kommo com tag `ANUNCIOS` + fbclid + UTMs ✓

**Fluxo B — sem rastreamento (WhatsApp direto):**
Ad ou link orgânico → WhatsApp direto → mensagem chega → Robô cria lead no Kommo sem tag, sem fbclid, sem origem ✗

## Diagnóstico do problema

Os leads reais (ex: Thalles Kaique, Jun 8) chegaram **pelo Robô via WhatsApp Business** — zero atribuição.
A LP tem visitas mas conversão baixíssima: as pessoas chegam mas não clicam no botão.

## Campanha ativa

- Ad set: `CJ01 - Dracena [24-55] [M]`
- Anúncios ativos: AD05, AD07, AD09, AD10

## Próximos passos obrigatórios

1. **Confirmar URL dos anúncios ativos** no Meta Ads Manager — verificar se o destino é `usegalli.com.br` ou WhatsApp direto
2. **Se destino = WhatsApp direto** → mudar para `https://usegalli.com.br` em todos os 4 anúncios
3. Apagar lead de teste #64273977 ("Lead Galli | Anúncio Meta") do Kommo

## Links úteis

- LP: https://usegalli.com.br
- Kommo: pipeline F1/VENDEDOR1, etapa "Primeiro Contato"
- Tag usada: `ANUNCIOS`

## Contexto da conversa

Lead de teste criado em 10/06 às 15:37 — confirmou sistema ok. Problema real é o destino dos anúncios ativos.
