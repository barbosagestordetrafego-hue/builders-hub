---
tags: [cliente, centro-sul, utm, rastreamento, kommo, n8n, automacao, google-ads]
date: 2026-06-10
status: ativo
---

# Centro Sul — Automação UTM + Bug Eduardo

## Decisão de rastreamento (reunião abr/26)

**Descartado:** UTM tracking via webhook/parâmetros (complexo, duplica cliques)
**Adotado:** Números de telefone exclusivos por anúncio

```
Google Ads
├─ Anúncio A → número +55 xx 9xxxx-0001
├─ Anúncio B → número +55 xx 9xxxx-0002
└─ Anúncio C → número +55 xx 9xxxx-0003
    ↓
Lead envia WhatsApp → origem identificada pelo número
    ↓
Kommo → Google Sheets
```

**Por que não Lead Stacker:** taxa de entrada de leads cairia significativamente.

## Documentação criada (pasta Obsidian)

Pasta: `03 - Marketing & Estratégia/`
1. `VISAO-GERAL-UTM-COMPLETO.md` — arquitetura completa, timeline 2-3h
2. `IMPLEMENTACAO-UTM-CENTRO-SUL-PASSO-A-PASSO.md` — 9 passos com código
3. `CHECKLIST-UTM-CENTRO-SUL.md` — 7 fases com checkboxes

## Bug de automação — Eduardo (PENDENTE)

**Problema:**
- Automação não está puxando leads novos para o pipe
- Não está capturando vendas fechadas (tag L4) no funil do Douglas e do Paulo

**Onde investigar:**
1. Webhook do Kommo — está ativo e apontando para o N8N correto?
2. Tag L4 — configurada como evento de saída no funil dos vendedores?

**Tarefa salva em TASKS.md:** "Corrigir automações do Eduardo — CentroSul"

## Fluxo de vendas

- Eduardo: SDR que distribui leads para Douglas e Paulo
- Douglas e Paulo: vendedores com números pessoais
- Problema original: número exclusivo complica distribuição existente

## Próximos passos

1. Implementar números exclusivos nos anúncios ativos
2. Atualizar planilha e automação (ação pendente do Vitor)
3. Resolver bug da automação do Eduardo (webhook + tag L4)
