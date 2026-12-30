> ← [[../../multidados-ti|Multidados TI]] · [[HOME]]

# Tracking ChatGPT Ads (OpenAI) — Multidados TI

Setup do pixel de medição do ChatGPT Ads na LP nova (`lp.multidadosti.com.br`, container **GTM-TSQJZG66**) + Conversions API server-side no n8n.

**Criado:** 10/08/2026 · **Atualizado:** 12/08/2026 · **Status:** Pixel client-side + CAPI server-side operacionais. Pendente apenas validar payload CAPI na proxima conversao real.

**Pixel ID:** `LSCoA4ojyd6mg3ZKks3LYM` (nome no painel: "Pixel LP Nova Multidados")
**OpenAI Ads ID:** `6a7a2e19ca0081a0921ae7cd7a527734`

---

## 1. O que é cada coisa (a correção importante)

O `curl` que veio do ChatGPT **não é o pixel** — é a **Conversions API** (server-to-server). São dois canais diferentes e complementares:

| Canal | Endpoint | Onde roda | Autenticação |
|---|---|---|---|
| **Measurement Pixel** | `bzrcdn.openai.com/sdk/oaiq.min.js` | Navegador (GTM) | Só o Pixel ID (público) |
| **Conversions API** | `bzr.openai.com/v1/events` | Servidor (n8n) | **Bearer API key (secreta)** |

**Aquele `curl` não pode ir pro GTM web.** Custom HTML no GTM roda no navegador do visitante — a API key ficaria visível em texto puro pra qualquer pessoa que abrir o DevTools, e daria pra qualquer um injetar conversões falsas na conta de anúncios. A API key vive no n8n, junto com as do Meta CAPI e Google Ads.

---

## 2. Arquitetura escolhida pra Multidados

Espelha exatamente o que já roda com Meta CAPI hoje — pixel no topo, server-side no fundo:

```
LP (lp.multidadosti.com.br)
  └─ GTM-TSQJZG66
       ├─ [OPENAI] Pixel Base ...... page_viewed ......... todas as páginas
       └─ [OPENAI] Conversão ....... lead_created ........ trigger mdti_form_submit

LeadLinks (deal.stage_changed)
  └─ n8n (workflow HalBoCF80TZltf5K, gatilho 2)
       └─ OpenAI CAPI ............. appointment_scheduled ... etapa "Agendamentos"
                                    custom lead_qualificado . etapa "Qualificados"
```

### Por que `lead_created` fica só no pixel

A deduplicação da OpenAI casa pela tupla `(pixelId, event_name, event_id)` — exige o **mesmo `event_id`** nos dois canais. Só que o formulário da LP é V4Pages, e já está documentado que **campo customizado não entra no payload do webhook** (foi o que bloqueou o `GA_Client_ID` em 14/07 — campo oculto não vai, campo visível preenchido via JS não atualiza o estado interno React/Vue). Ou seja: o `event_id` gerado no navegador não chega ao n8n.

Sem `event_id` compartilhado, mandar `lead_created` pelos dois canais **duplicaria a conversão**. Então: topo de funil só pelo pixel, fundo de funil só pela CAPI. Zero sobreposição, zero dedup necessária.

Se um dia a LP passar a ter código-fonte editável, dá pra fechar o loop: a tag já empurra `openai_event_id` no dataLayer e a variável `DLV - openai_event_id` já está no container, prontas pra uso.

---

## 3. Instalar no GTM (5 min)

**Pré-requisito:** pegar o **Pixel ID** na aba *Conversions* do ChatGPT Ads Manager.

1. Abra o arquivo [gtm-openai-pixel-multidados.json](gtm-openai-pixel-multidados.json) e substitua `SEU_PIXEL_ID_AQUI` pelo Pixel ID real (aparece 1x, dentro da tag base).
2. No GTM → container **GTM-TSQJZG66** → **Administrador → Importar contêiner**.
3. Selecione o JSON · Espaço de trabalho: **Novo**, nomeie `OpenAI ChatGPT Ads Pixel`.
4. Opção de importação: **MESCLAR → Renomear conflitos**. ⚠️ Nunca "Substituir" — apagaria as tags de Meta Pixel, GA4 e Google Ads que já estão lá.
5. Confira a prévia da importação: devem entrar **2 tags, 1 acionador, 1 variável**. Nada de existente deve aparecer como modificado.
6. **Visualizar** (Preview) antes de publicar.

### O que entra

| Item | Tipo | Dispara em |
|---|---|---|
| `[OPENAI] Pixel Base - init + page_viewed` | Custom HTML | All Pages |
| `[OPENAI] Conversao - lead_created` | Custom HTML | Custom Event `mdti_form_submit` |
| `[OPENAI] CE - mdti_form_submit` | Trigger | — |
| `DLV - openai_event_id` | Variável dataLayer | — |

A tag de conversão usa a tag base como **setup tag**, então o SDK sempre carrega antes — não tem race condition.

O trigger reaproveita o `mdti_form_submit` que a tag `[MDTI] Conversoes` já empurra no dataLayer desde 18/06. Nenhuma alteração na LP é necessária.

### Validar no Preview

Com o Preview aberto em `lp.multidadosti.com.br`:

1. **Container Loaded** → `[OPENAI] Pixel Base` em *Tags Fired*.
2. Aba Network do navegador → filtrar `oaiq` → o `oaiq.min.js` carrega de `bzrcdn.openai.com`.
3. Preencher e enviar o formulário → evento `mdti_form_submit` → `[OPENAI] Conversao` em *Tags Fired*.
4. Network → filtrar `bzr.openai.com` → request do `lead_created` saindo com status 200.
5. ChatGPT Ads Manager → aba Conversions → o evento aparece (pode levar alguns minutos).

Só depois disso: **Enviar → Publicar**.

> ⚠️ Checar antes de publicar se a pendência de 18/06 (publicar as tags de Meta/GA4) já foi resolvida — se não foi, publicar agora sobe as duas coisas de uma vez. Testar as duas no Preview.

---

## 4. Conversions API no n8n (fundo de funil)

Adicionar ao workflow `HalBoCF80TZltf5K`, **gatilho 2** (`multidados-lead-qualificado` / `deal.stage_changed`), em paralelo aos nodes de Meta CAPI e Google Ads. O Code node `Preparar Dados Evento` já entrega o email hasheado em SHA-256 — é só reusar.

**Node:** HTTP Request
**Method:** POST
**URL:** `https://bzr.openai.com/v1/events?pid={{$env.OPENAI_ADS_PIXEL_ID}}`
**Headers:** `Authorization: Bearer {{$env.OPENAI_ADS_API_KEY}}` · `Content-Type: application/json`

**Body (Agendamentos):**

```json
{
  "validate_only": false,
  "integration_source": "n8n-multidados",
  "events": [
    {
      "id": "mdti-oai-{{ $json.deal_id_hash }}-agendamento",
      "type": "appointment_scheduled",
      "timestamp_ms": {{ Date.now() }},
      "action_source": "offline",
      "data": { "type": "customer_action" },
      "user": { "email_sha256": "{{ $json.email_hash }}", "country": "BR" }
    }
  ]
}
```

Pra etapa **Qualificados**, trocar por evento customizado: `"type": "custom"` + `"custom_event_name": "lead_qualificado"`, mantendo `"data": { "type": "customer_action" }`.

### Regras da API que quebram o envio se ignoradas

- `timestamp_ms` precisa estar **dentro dos últimos 7 dias** — evento mais velho é rejeitado.
- `source_url` é obrigatório **só** quando `action_source` é `web`. Como o gatilho vem do CRM, use `offline` e omita.
- Hashes: SHA-256, **minúsculo**, hexadecimal de 64 caracteres. O Code node atual já produz nesse formato.
- Máximo 1.000 eventos por request.
- **Rode primeiro com `"validate_only": true`** — a API valida o payload e devolve os erros sem gravar nada. Use isso pra confirmar o formato do evento customizado antes de mandar pra valer.

### Credenciais

Adicionar ao `.env` do cliente (mesmo arquivo do Meta CAPI e Google Ads):

```
OPENAI_ADS_PIXEL_ID=
OPENAI_ADS_API_KEY=
```

Ambas saem da aba *Conversions* do ChatGPT Ads Manager. A API key é secreta — nunca em tag do GTM, nunca commitada.

---

## 5. Limitação conhecida de atribuição

Os eventos server-side vão sem `obref` (o cookie de clique que a OpenAI usa pra atribuir) — o mesmo motivo pelo qual o `GA_Client_ID` está bloqueado. O match vai depender só do `email_sha256`, então a taxa de atribuição de fundo de funil será menor que a do pixel. É o mesmo trade-off que o Meta CAPI já tem hoje nessa conta, e não impede o evento de alimentar a otimização.

---

## Pendências

### Pixel client-side (GTM) — CONCLUIDO 12/08/2026
- [x] Pegar Pixel ID no ChatGPT Ads Manager (aba Conversions) — `LSCoA4ojyd6mg3ZKks3LYM`
- [x] Instalar tags no GTM-TSQJZG66 (`[MDTI] OpenAI Ads - Pixel Init` + `[MDTI] OpenAI Ads - Lead Created`)
- [x] Corrigir sintaxe do `oaiq("measure")` — faltava `page_viewed` no init e `lead_created` estava com formato errado
- [x] Validar no DevTools: `page_viewed` (all pages) e `lead_created` (thank you page) disparando com status 202
- [x] Publicar container GTM

### CAPI server-side (n8n) — CONCLUIDO 12/08/2026
- [x] Pegar API key no ChatGPT Ads Manager — `sk-svcacct-...meYA` (salva no `.env`)
- [x] Atualizar `stageMap` no Code node `Preparar Dados Evento` com `openaiEventType` e `openaiCustomName`
- [x] Criar node `OpenAI CAPI — Etapa Deal` (HTTP Request) no workflow `HalBoCF80TZltf5K`, saindo de `Etapa Relevante?` em paralelo com Meta CAPI, GA4 MP e Google Ads Offline
- [ ] Validar payload com `validate_only: true` na proxima conversao real (mudar `validate_only` pra `true` temporariamente, testar, depois voltar pra `false`)

### Historico de problemas resolvidos
- **19 eventos rejeitados "Nome de evento nao suportado" (12/08):** a tag Pixel Init so chamava `oaiq("init")` sem `oaiq("measure", "page_viewed")`, e a tag Lead Created usava `oaiq("measure", {event: "lead_created"})` em vez de `oaiq("measure", "lead_created", {type: "customer_action"})`. SDK enviava apenas eventos internos (`openai::sdk_init`, `oai::diagnostic`) que a OpenAI nao reconhece. Corrigido e validado no DevTools.

## Fontes

- [Measurement Pixel — OpenAI](https://developers.openai.com/ads/measurement-pixel)
- [Conversions API — OpenAI](https://developers.openai.com/ads/conversions-api)
- [Template GTM open-source (Stape)](https://github.com/stape-io/openai-pixel-tag)
- [Template GTM open-source (TensorOps)](https://github.com/TensorOpsAI/openai-gtm-pixel)
