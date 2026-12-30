
### Node 1 — Webhook

- **HTTP Method:** `POST`
- **Path:** `{cliente}-mql` (ex: `galli-mql`)

URL gerada (teste): `https://{seu-n8n}/webhook-test/{cliente}-mql`
URL gerada (produção): `https://{seu-n8n}/webhook/{cliente}-mql`

---

### Node 2 — Code in JavaScript

> Filtra pelo funil e etapa certos. Se não bater, retorna vazio e o fluxo para sem disparar nada.

```javascript
const crypto = require('crypto');

const body = $input.first().json.body;

const statusId = body['leads[status][0][status_id]'];
const pipelineId = body['leads[status][0][pipeline_id]'];
const leadId = body['leads[status][0][id]'];

// Substitua pelos IDs descobertos no Passo 2
if (pipelineId !== 'SEU_PIPELINE_ID' || statusId !== 'SEU_STATUS_ID') {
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

---

### Node 3 — HTTP Request (buscar lead no Kommo)

- **Method:** `GET`
- **URL:** `https://{SUBDOMAIN}.kommo.com/api/v4/leads/{{ $json.leadId }}?with=contacts`
- **Headers:**
  - `Authorization`: `Bearer {TOKEN_KOMMO}`

> Retorna o lead com os IDs dos contatos vinculados.

---

### Node 4 — HTTP Request (buscar contato no Kommo)

- **Method:** `GET`
- **URL:** `https://{SUBDOMAIN}.kommo.com/api/v4/contacts/{{ JSON.parse($json.data)._embedded.contacts[0].id }}`
- **Headers:**
  - `Authorization`: `Bearer {TOKEN_KOMMO}`

> **Atenção:** o Kommo retorna dados como string dentro do campo `data`. Por isso o `JSON.parse($json.data)` é obrigatório na URL — sem ele o node falha com "resource not found".

---

### Node 5 — Code in JavaScript1

> Extrai o telefone do contato, aplica hash SHA-256 (exigido pelo Meta) e mescla com os dados do node anterior.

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

### Node 6 — HTTP Request (Meta CAPI)

- **Method:** `POST`
- **URL:** `https://graph.facebook.com/v19.0/{PIXEL_ID}/events`
- **Body (JSON):**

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
  "access_token": "SEU_TOKEN_CAPI"
}
```

---

## Passo 6 — Configurar webhook no Kommo

1. Kommo → **Configurações** → **Integrações** → **Webhooks**
2. Clica em **Adicionar webhook**
3. **URL:** cole a URL de produção do n8n (`/webhook/` sem o `-test`)
4. **Evento:** marca **"Status do lead alterado"**
5. Salva

## Passo 7 — Ativar o workflow

No n8n, liga o toggle **Activate** no canto superior direito. A partir daí cada movimento de card no Kommo dispara automaticamente.

## Passo 8 — Verificar no Meta

Após mover um lead de teste:

1. Gerenciador de Eventos → pixel do cliente → aba **Visão geral**
2. Procura o evento `LeadQualificado`
3. Confirma que a **Integração** mostra `API de Conversões`

**Para testar em tempo real** (antes de ir pra produção):
- Adiciona `"test_event_code": "TESTxxxxx"` no body do Node 6
- O código aparece em: Gerenciador de Eventos → **Eventos de teste** → **Servidores**
- Remove esse campo antes de ativar em produção

## Passo 9 — Mudar otimização da campanha

Após acumular **50 eventos** de `LeadQualificado`:

1. Meta Ads → conjunto de anúncios da campanha
2. **Otimização** → troca de `Mensagens` para `LeadQualificado`
3. O algoritmo passa a buscar perfis parecidos com quem virou MQL

## Erros comuns e soluções

| Erro | Causa | Solução |
|------|-------|---------|
| Node 3 não dispara | Webhook no Kommo aponta pra URL de teste | Atualiza URL no Kommo para `/webhook/` sem o `-test` |
| Node 4 falha com "resource not found" | Falta o `JSON.parse($json.data)` na URL | Usa exatamente: `{{ JSON.parse($json.data)._embedded.contacts[0].id }}` |
| Node 5 falha com "Referenced node doesn't exist" | Nome do primeiro Code node está diferente | Renomeia o Node 2 para exatamente `Code in JavaScript` |
| `events_received: 0` no Meta | Token CAPI inválido ou Pixel ID errado | Regenera o token no Gerenciador de Eventos |
| Evento não aparece na aba de teste | Falta o `test_event_code` no body | Adiciona o campo com o código da aba Servidores |
| Evento não aparece na Visão geral | Delay normal do Meta | Aguarda até 24h — `events_received: 1` já confirma o recebimento |

## Observações técnicas importantes

- **Kommo envia dados em formato flat**, não JSON aninhado. As chaves chegam como `leads[status][0][status_id]` — não como `leads.statuses[0].status_id`
- **A API do Kommo retorna o campo `data` como string**, não objeto. Sempre use `JSON.parse($json.data)` ao acessar a resposta dos nodes 3 e 4
- **O filtro por ID é mais confiável que por nome** — o Kommo não envia o nome da etapa no webhook, só o ID numérico
- **`external_id` + telefone** é a combinação recomendada. Só `external_id` tem match rate baixo no Meta
