
> ← [[Skills/02-GT/README|Skills Gt]] · [[Skills/SKILLS-INDEX|Todas as Skills]] · [[HOME]]

---
name: gt-automacao-mql-kommo-meta
description: Configura automação completa de MQL via Kommo CRM → n8n → Meta CAPI. Quando o comercial move um lead para a etapa de qualificado no Kommo, o evento LeadQualificado é disparado automaticamente para o Meta Ads via Conversions API. Use sempre que o gestor de tráfego quiser filtrar leads qualificados para otimização de campanhas de mensagem ou qualquer campanha conectada ao Kommo.
area: gt
author: vitorbarbosa
version: 1.0.0
---

# /gt-automacao-mql-kommo-meta

Automação validada que conecta Kommo CRM → n8n → Meta CAPI. Cada vez que o comercial move um lead para a etapa de qualificado, o Meta recebe o evento `LeadQualificado` com o telefone do contato. Sem trabalho extra pro comercial — só mover o card como já faz.

## Pré-requisitos

Antes de começar, confirme com o cliente:

- [ ] n8n disponível (cloud ou self-hosted)
- [ ] Kommo CRM com acesso a Configurações → Integrações
- [ ] Meta Ads com Gerenciador de Eventos acessível
- [ ] Número do WhatsApp Business conectado ao Kommo

## Passo 1 — Coletar dados do cliente

Pergunte ao cliente:

1. **Funil no Kommo** — qual o nome exato do funil onde ficam os leads?
2. **Etapa de MQL** — qual etapa representa que o lead qualificou?
3. **Pixel ID do Meta** — disponível no Gerenciador de Eventos (número longo)
4. **Subdomínio do Kommo** — aparece na URL: `{subdominio}.kommo.com`

## Passo 2 — Descobrir os IDs do Kommo

O Kommo envia IDs numéricos no webhook, não nomes. Para descobrir o `pipeline_id` e `status_id` corretos:

1. Configure o webhook no Kommo apontando para a URL de teste do n8n (passo 3)
2. Mova qualquer lead para a etapa de MQL
3. Capture o output do Webhook node — vai aparecer assim:

```json
"leads[status][0][pipeline_id]": "XXXXXXX",
"leads[status][0][status_id]": "XXXXXXX"
```

Anote esses dois IDs — são usados no Code node para filtrar.

## Passo 3 — Gerar token CAPI no Meta

1. Acessa o Gerenciador de Eventos → seleciona o pixel do cliente
2. Clica em **Configurações** → **API de Conversões**
3. Clica em **Gerar token de acesso**
4. Copia o token gerado

## Passo 4 — Gerar token de API no Kommo

1. No Kommo: **Configurações** → **Integrações** → clica em **Criar integração**
2. Preenche nome e salva
3. Vai em **Chaves e tokens** → copia o **Token de longa duração** (JWT)

## Passo 5 — Montar o workflow no n8n

O fluxo completo tem 6 nodes em sequência:

```
Webhook → Code in JavaScript → HTTP Request (lead) → HTTP Request (contato) → Code in JavaScript1 → HTTP Request (Meta)
```

> **Atenção:** os nomes dos nodes importam. O segundo Code referencia o primeiro pelo nome `Code in JavaScript` — não renomeie.

---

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
