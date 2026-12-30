
> ← [[HOME]] · [[ROI-Wolves/INDEX|ROI Wolves]] — **motors2mg**

# Workflow n8n: Kommo MQL → Meta CAPI

**Cliente:** Motors2mg  
**Criado:** 2026-05-13  
**Status:** Configuração em progresso

---

## IDs Coletados

```
pipeline_id: 13688871
status_id: 105643363
subdominio: motors2mg
pixel_id: 1258952279159413
```

---

## Node 2 — Code in JavaScript

Substitua no código abaixo os IDs pelos coletados acima:

```javascript
const crypto = require('crypto');

const body = $input.first().json.body;

const statusId = body['leads[status][0][status_id]'];
const pipelineId = body['leads[status][0][pipeline_id]'];
const leadId = body['leads[status][0][id]'];

// Substitua pelos IDs descobertos
if (pipelineId !== '13688871' || statusId !== '105643363') {
  return [];
}

return [{
  json: {
    externalId: crypto.createHash('sha256').update(String(leadId)).digest('hex'),
    eventTime: Math.floor(Date.now() / 1000),
    leadId: leadId
  }
}];
```

**Configuração no n8n:**
- Tipo: Code
- Linguagem: JavaScript
- Cole o código acima

---

## Node 3 — HTTP Request (buscar lead no Kommo)

**Method:** GET  
**URL:** `https://motors2mg.kommo.com/api/v4/leads/{{ $json.leadId }}?with=contacts`

**Headers:**
- Key: `Authorization`
- Value: `Bearer m7gSlLgYrqZswss3ibNANo30hSpTtQSZ5QMUg2UxEyM0bqvqdSUrey0gBd3fCcvM`

**Authentication:** None

---

## Node 4 — HTTP Request (buscar contato no Kommo)

**Method:** GET  
**URL:** `https://motors2mg.kommo.com/api/v4/contacts/{{ JSON.parse($json.data)._embedded.contacts[0].id }}`

**Headers:**
- Key: `Authorization`
- Value: `Bearer m7gSlLgYrqZswss3ibNANo30hSpTtQSZ5QMUg2UxEyM0bqvqdSUrey0gBd3fCcvM`

**Authentication:** None

⚠️ **IMPORTANTE:** O `JSON.parse($json.data)` é obrigatório — sem ele o node falha.

---

## Node 5 — Code in JavaScript1

```javascript
const crypto = require('crypto');

const contactData = JSON.parse($input.first().json.data);
const prevData = $('Code in JavaScript').first().json;

const phoneField = contactData.custom_fields_values?.find(
  f => f.field_code === 'PHONE'
);
const phone = phoneField?.values?.[0]?.value || '';
const phoneClean = phone.replace(/\D/g, '');
const phoneHash = phoneClean
  ? crypto.createHash('sha256').update(phoneClean).digest('hex')
  : null;

return [{
  json: {
    phoneHash,
    externalId: prevData.externalId,
    eventTime: prevData.eventTime,
    leadId: prevData.leadId
  }
}];
```

---

## Node 6 — HTTP Request (Meta CAPI)

**Method:** POST  
**URL:** `https://graph.facebook.com/v19.0/1258952279159413/events`

**Body (Raw - JSON):**

```json
{
  "data": [{
    "event_name": "LeadQualificado",
    "event_time": {{ $json.eventTime }},
    "action_source": "crm",
    "user_data": {
      "ph": ["{{ $json.phoneHash }}"],
      "external_id": ["{{ $json.externalId }}"]
    }
  }],
  "access_token": "EAAGo0uphrc0BRTC3xjRxKy5ZCbZBZCuPYbjcFvSXTnmhZBZBlvBMtCENitZCMftvZAV72e4SOF2RApp3plKYnyexR40ZAOINamSpWMZA8WqmLb8kYwbvOmGwoWRNqPr9shReyprC5PZBL8xitzjxkoSLJzKNzIVs8yd5mBuOJlPjZBEeZCQqgrtYd3nRpNLVXsO0pSdu5wZDZD"
}
```

**Authentication:** None

---

## Próximos passos:

1. Adiciona os 5 nodes no n8n nessa sequência
2. Conecta cada um no anterior (setas de fluxo)
3. Clica em **Test Workflow** pra validar
4. Volta no Kommo → Integrações → Webhooks
5. **Atualiza a URL** do webhook pra apontasr pro `/webhook/` (produção) em vez de `/webhook-test/`
6. Liga o toggle **Activate** no n8n
7. Move um lead pra MQL pra testar

Quer que eu gere um arquivo JSON pra importar direto no n8n, ou quer colar node por node?
