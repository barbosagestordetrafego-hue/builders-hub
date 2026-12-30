# Multidados TI — Implementacao GTM para Closed Loop de MQL

> **Data:** 28/08/2026  
> **Container:** `GTM-TSQJZG66`  
> **Dominio:** `lp.multidadosti.com.br`  
> **GA4 correto:** `G-FJ4FF73GK0`  
> **Status:** pronto para configurar no GTM e conectar com n8n

---

## 1. O que entra no GTM e o que nao entra

O GTM deve medir comportamento e capturar identificadores de atribuicao. Ele nao deve decidir se o lead e qualificado.

Dentro do GTM:

- page view;
- CTA click;
- scroll;
- inicio de formulario;
- lead bruto criado;
- captura/persistencia de UTMs, click IDs e IDs de analytics;
- envio de `generate_lead` para GA4;
- envio de `Lead` client-side para Meta, se mantido;
- envio de `lead_created` client-side para OpenAI Ads, se mantido.

Fora do GTM:

- decisao de MQL;
- evento interno `lead_qualified`;
- envio de `qualify_lead` para GA4 via Measurement Protocol;
- envio de `Lead Qualificado - Offline` para Google Ads;
- envio de MQL para Meta CAPI/OpenAI server-side;
- ledger `lead_events` e `event_deliveries`.

Regra: **a entrada na aba `Qualificados` e o gatilho oficial de MQL.**

---

## 2. Tags atuais observadas no print

O container ja tem uma boa base:

| Tag | Papel atual |
|---|---|
| `[MDTI] CTA Click Tracking` | rastreia cliques em CTA |
| `[MDTI] GA4 - CTA Click` | envia CTA para GA4 |
| `[MDTI] GA4 - Generate Lead` | envia lead bruto para GA4 |
| `[MDTI] GA4 - Scroll Depth` | envia scroll para GA4 |
| `[MDTI] Meta Pixel - Base Code` | inicia Meta Pixel |
| `[MDTI] Meta Pixel - Lead` | envia Lead bruto Meta |
| `[MDTI] Meta Pixel - ViewContent` | envia ViewContent Meta |
| `[MDTI] OpenAI Ads - Lead Created` | envia lead bruto OpenAI |
| `[MDTI] OpenAI Ads - Pixel Init` | inicia pixel OpenAI |
| `[MDTI] Scroll Depth Tracking` | gera eventos de scroll |
| `Microsoft Clarity - Official` | UX analytics |
| `Tag do Google G-FJ4FF73GK0` | tag base GA4 correta |

O ajuste nao e apagar essa estrutura. E complementar com captura de IDs e deixar claro que `Generate Lead`, `Meta Lead` e `OpenAI Lead Created` sao **lead bruto**, nao MQL.

---

## 3. Variaveis a criar no GTM

### Variaveis de URL

| Nome GTM | Tipo | Componente |
|---|---|---|
| `URL - utm_source` | URL | Query `utm_source` |
| `URL - utm_medium` | URL | Query `utm_medium` |
| `URL - utm_campaign` | URL | Query `utm_campaign` |
| `URL - utm_content` | URL | Query `utm_content` |
| `URL - utm_term` | URL | Query `utm_term` |
| `URL - gclid` | URL | Query `gclid` |
| `URL - gbraid` | URL | Query `gbraid` |
| `URL - wbraid` | URL | Query `wbraid` |
| `URL - fbclid` | URL | Query `fbclid` |
| `URL - oppref` | URL | Query `oppref` |

### Variaveis Data Layer

| Nome GTM | Data Layer Variable Name |
|---|---|
| `DLV - mdti_lead_id` | `mdti_lead_id` |
| `DLV - mdti_session_id` | `mdti_session_id` |
| `DLV - ga_client_id` | `ga_client_id` |
| `DLV - ga_session_id` | `ga_session_id` |
| `DLV - gclid` | `gclid` |
| `DLV - gbraid` | `gbraid` |
| `DLV - wbraid` | `wbraid` |
| `DLV - fbclid` | `fbclid` |
| `DLV - oppref` | `oppref` |
| `DLV - utm_source` | `utm_source` |
| `DLV - utm_medium` | `utm_medium` |
| `DLV - utm_campaign` | `utm_campaign` |
| `DLV - utm_content` | `utm_content` |
| `DLV - utm_term` | `utm_term` |
| `DLV - cta_name` | `cta_name` |
| `DLV - cta_location` | `cta_location` |
| `DLV - cta_destination` | `cta_destination` |
| `DLV - percent_scrolled` | `percent_scrolled` |
| `DLV - seconds_on_page` | `seconds_on_page` |

---

## 4. Tag Custom HTML — `[MDTI] Attribution + Session Capture`

Disparo: `Initialization - All Pages`.

Objetivo: guardar UTMs, click IDs, `ga_client_id`, `ga_session_id` e `mdti_session_id` em first-party storage e empurrar um evento `mdti_attribution_ready` no dataLayer.

```html
<script>
(function () {
  window.dataLayer = window.dataLayer || [];

  var STORAGE_KEY = 'mdti_attribution_v1';
  var SESSION_KEY = 'mdti_session_id';
  var SESSION_TS_KEY = 'mdti_session_started_at';
  var THIRTY_MINUTES = 30 * 60 * 1000;

  function now() {
    return Date.now();
  }

  function readJson(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || '{}');
    } catch (e) {
      return {};
    }
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {}
  }

  function uuid(prefix) {
    var id;
    try {
      id = crypto.randomUUID();
    } catch (e) {
      id = now().toString(36) + '_' + Math.random().toString(36).slice(2, 10);
    }
    return prefix + '_' + id;
  }

  function query(name) {
    try {
      return new URLSearchParams(window.location.search).get(name) || '';
    } catch (e) {
      return '';
    }
  }

  function cookie(name) {
    var match = document.cookie.match(new RegExp('(?:^|; )' + name.replace(/([.$?*|{}()[\]\\/+^])/g, '\\$1') + '=([^;]*)'));
    return match ? decodeURIComponent(match[1]) : '';
  }

  function gaClientId() {
    var ga = cookie('_ga');
    var parts = ga.split('.');
    if (parts.length >= 4) return parts[2] + '.' + parts[3];
    return '';
  }

  function gaSessionId() {
    var cookies = document.cookie.split(';').map(function (c) { return c.trim(); });
    for (var i = 0; i < cookies.length; i++) {
      if (cookies[i].indexOf('_ga_') === 0) {
        var value = decodeURIComponent(cookies[i].split('=').slice(1).join('='));
        var match = value.match(/GS\\d\\.\\d\\.s(\\d+)/);
        if (match) return match[1];
      }
    }
    return '';
  }

  var startedAt = Number(sessionStorage.getItem(SESSION_TS_KEY) || 0);
  var sessionId = sessionStorage.getItem(SESSION_KEY);

  if (!sessionId || !startedAt || now() - startedAt > THIRTY_MINUTES) {
    sessionId = uuid('mdti_session');
    sessionStorage.setItem(SESSION_KEY, sessionId);
    sessionStorage.setItem(SESSION_TS_KEY, String(now()));
  }

  var saved = readJson(STORAGE_KEY);
  var incoming = {
    utm_source: query('utm_source'),
    utm_medium: query('utm_medium'),
    utm_campaign: query('utm_campaign'),
    utm_content: query('utm_content'),
    utm_term: query('utm_term'),
    gclid: query('gclid'),
    gbraid: query('gbraid'),
    wbraid: query('wbraid'),
    fbclid: query('fbclid'),
    oppref: query('oppref')
  };

  Object.keys(incoming).forEach(function (key) {
    if (incoming[key]) saved[key] = incoming[key];
  });

  saved.first_landing_page = saved.first_landing_page || window.location.href;
  saved.last_landing_page = window.location.href;
  saved.referrer = saved.referrer || document.referrer || '';
  saved.updated_at = new Date().toISOString();
  saved.ga_client_id = gaClientId() || saved.ga_client_id || '';
  saved.ga_session_id = gaSessionId() || saved.ga_session_id || '';
  saved.mdti_session_id = sessionId;

  writeJson(STORAGE_KEY, saved);

  window.dataLayer.push({
    event: 'mdti_attribution_ready',
    mdti_session_id: saved.mdti_session_id,
    ga_client_id: saved.ga_client_id,
    ga_session_id: saved.ga_session_id,
    utm_source: saved.utm_source || '',
    utm_medium: saved.utm_medium || '',
    utm_campaign: saved.utm_campaign || '',
    utm_content: saved.utm_content || '',
    utm_term: saved.utm_term || '',
    gclid: saved.gclid || '',
    gbraid: saved.gbraid || '',
    wbraid: saved.wbraid || '',
    fbclid: saved.fbclid || '',
    oppref: saved.oppref || '',
    landing_page: saved.first_landing_page,
    referrer: saved.referrer
  });
})();
</script>
```

---

## 5. Ajuste do evento de lead bruto

Tag atual: `[MDTI] GA4 - Generate Lead`.

Manter como lead bruto, mas garantir que envie estes parametros ao GA4:

| Parametro GA4 | Valor GTM |
|---|---|
| `mdti_session_id` | `{{DLV - mdti_session_id}}` |
| `ga_session_id` | `{{DLV - ga_session_id}}` |
| `utm_source` | `{{DLV - utm_source}}` |
| `utm_medium` | `{{DLV - utm_medium}}` |
| `utm_campaign` | `{{DLV - utm_campaign}}` |
| `utm_content` | `{{DLV - utm_content}}` |
| `utm_term` | `{{DLV - utm_term}}` |
| `gclid_present` | criar via lookup/custom JS |
| `gbraid_present` | criar via lookup/custom JS |
| `wbraid_present` | criar via lookup/custom JS |
| `oppref_present` | criar via lookup/custom JS |

Nao enviar email, telefone, nome, CNPJ, WhatsApp ou identificadores de CRM para GA4.

---

## 6. Tag Custom HTML — `[MDTI] Lead Created Enrichment Push`

Disparo: mesmo trigger atual de lead bruto (`[MDTI] Thank You Page` ou evento `mdti_form_submit`, conforme o container estiver usando de fato).

Objetivo: gerar/preservar `mdti_lead_id` e empurrar um evento completo para o dataLayer. Esse evento serve para n8n/webhook ou tags que dependam dos identificadores.

```html
<script>
(function () {
  window.dataLayer = window.dataLayer || [];

  var STORAGE_KEY = 'mdti_attribution_v1';

  function readJson(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || '{}');
    } catch (e) {
      return {};
    }
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {}
  }

  function uuid(prefix) {
    var id;
    try {
      id = crypto.randomUUID();
    } catch (e) {
      id = Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 10);
    }
    return prefix + '_' + id;
  }

  var saved = readJson(STORAGE_KEY);
  saved.mdti_lead_id = saved.mdti_lead_id || uuid('mdti_lead');
  saved.lead_created_at = saved.lead_created_at || new Date().toISOString();
  writeJson(STORAGE_KEY, saved);

  window.dataLayer.push({
    event: 'mdti_lead_created_enriched',
    mdti_lead_id: saved.mdti_lead_id,
    mdti_session_id: saved.mdti_session_id || '',
    ga_client_id: saved.ga_client_id || '',
    ga_session_id: saved.ga_session_id || '',
    utm_source: saved.utm_source || '',
    utm_medium: saved.utm_medium || '',
    utm_campaign: saved.utm_campaign || '',
    utm_content: saved.utm_content || '',
    utm_term: saved.utm_term || '',
    gclid: saved.gclid || '',
    gbraid: saved.gbraid || '',
    wbraid: saved.wbraid || '',
    fbclid: saved.fbclid || '',
    oppref: saved.oppref || '',
    landing_page: saved.first_landing_page || window.location.href,
    event_time: saved.lead_created_at
  });
})();
</script>
```

Observacao importante: se o formulario/GreatPages nao envia esses campos ao webhook, esse evento ainda ajuda no GA4 e debug, mas nao fecha sozinho o loop server-side. Para fechar 100%, o ideal e a LP ou webhook receber `lead_id` e IDs de atribuicao.

---

## 7. Triggers a criar ou validar

| Nome | Tipo | Condicao |
|---|---|---|
| `CE - mdti_attribution_ready` | Custom Event | `mdti_attribution_ready` |
| `CE - mdti_lead_created_enriched` | Custom Event | `mdti_lead_created_enriched` |
| `CE - mdti_form_submit` | Custom Event | `mdti_form_submit` |
| `CE - mdti_cta_click` | Custom Event | `mdti_cta_click` |
| `CE - scroll_depth` | Custom Event | `scroll_depth` |

Se o container ja tem `CE - mdti_scroll_25/50/75/90`, pode manter por enquanto. A migracao para `scroll_depth` unico e melhoria, nao bloqueador.

---

## 8. Eventos GA4 recomendados no GTM

### Lead bruto

| Campo | Valor |
|---|---|
| Tag | `[MDTI] GA4 - Generate Lead` |
| Evento GA4 | `generate_lead` |
| Trigger | submit real ou thank-you/confirmacao atual |
| Conversao? | pode ser key event secundaria, mas nao deve ser a principal de otimizacao |

### CTA

| Campo | Valor |
|---|---|
| Tag | `[MDTI] GA4 - CTA Click` |
| Evento GA4 | `cta_click` |
| Trigger | `CE - mdti_cta_click` |
| Parametros | `cta_name`, `cta_location`, `cta_destination` |

### Scroll

| Campo | Valor |
|---|---|
| Tag | `[MDTI] GA4 - Scroll Depth` |
| Evento GA4 | `scroll_depth` |
| Trigger | scroll atual |
| Parametros | `percent_scrolled`, `seconds_on_page` |

### MQL

Nao criar tag web no GTM para MQL.

O MQL deve ser enviado pelo n8n:

| Destino | Evento |
|---|---|
| GA4 Measurement Protocol | `qualify_lead` |
| Google Ads Offline | `Lead Qualificado - Offline` (`7685015922`) |
| Meta CAPI | evento server-side de qualidade, se aplicavel |
| OpenAI API | evento server-side de qualidade, se aplicavel |

---

## 9. Variaveis Custom JavaScript uteis

### `JS - gclid_present`

```javascript
function () {
  return {{DLV - gclid}} ? 'true' : 'false';
}
```

### `JS - has_google_click_id`

```javascript
function () {
  return ({{DLV - gclid}} || {{DLV - gbraid}} || {{DLV - wbraid}}) ? 'true' : 'false';
}
```

### `JS - attribution_payload`

```javascript
function () {
  try {
    return localStorage.getItem('mdti_attribution_v1') || '{}';
  } catch (e) {
    return '{}';
  }
}
```

---

## 10. QA no GTM Preview

### Teste A — entrada na LP

1. Abrir Preview do GTM.
2. Acessar URL com UTMs e click ids de teste:

```text
https://lp.multidadosti.com.br/crm?utm_source=google&utm_medium=cpc&utm_campaign=teste_mql&gtm_debug=x&gclid=test_gclid_123
```

3. Confirmar evento `mdti_attribution_ready`.
4. Confirmar variaveis:
   - `gclid = test_gclid_123`;
   - `utm_source = google`;
   - `ga_client_id` preenchido, se cookie GA existir;
   - `mdti_session_id` preenchido.

### Teste B — lead bruto

1. Enviar formulario de teste.
2. Confirmar evento atual `mdti_form_submit` ou confirmacao/thank-you.
3. Confirmar tag `[MDTI] GA4 - Generate Lead`.
4. Confirmar evento `mdti_lead_created_enriched`.
5. Confirmar que `mdti_lead_id` foi criado.

### Teste C — MQL

1. Mover o lead para a aba `Qualificados`.
2. Confirmar no n8n a criacao do evento interno `lead_qualified`.
3. Confirmar no GA4 DebugView/Realtime o evento `qualify_lead`.
4. Confirmar no Google Ads upload para `Lead Qualificado - Offline`.
5. Reprocessar o mesmo lead e confirmar que nao duplicou.

---

## 11. Publicacao segura

Antes de publicar:

- exportar backup do container;
- testar em Preview;
- testar lead real controlado;
- validar GA4 Realtime;
- validar que `generate_lead` continua funcionando;
- validar que Meta/OpenAI continuam disparando lead bruto;
- publicar com nome de versao:

```text
Multidados - Attribution Capture + MQL Closed Loop Prep - 2026-08-28
```

Descricao sugerida:

```text
Adiciona captura persistente de UTMs, click IDs, ga_client_id, ga_session_id e lead_id para preparar closed loop de MQL. Mantem lead bruto no GTM e define que lead qualificado sera enviado server-side pelo n8n quando entrar na aba Qualificados.
```
