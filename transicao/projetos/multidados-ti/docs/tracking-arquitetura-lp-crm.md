# Arquitetura de Tracking Completo — LP Multidados CRM

> **LP:** `lp.multidadosti.com.br/crm` (GreatPages/V4Pages)
> **GTM:** GTM-TSQJZG66
> **Data:** 11/08/2026 · **Status:** Proposta — nao implementada
> **Objetivo:** Rastrear 100% da jornada do usuario na LP, do clique no anuncio ate a conversao validada no CRM.

---

## 1. O que ja existe (nao mexer)

| Camada | O que esta rodando | Container/ID |
|---|---|---|
| GTM Base | Container ativo na LP | GTM-TSQJZG66 |
| GA4 | Tag base G-GVCB1HF70R (RD Station) + evento `generate_lead` no form submit | G-GVCB1HF70R |
| Meta Pixel | PageView + ViewContent (all pages) + Lead (form submit) | 2526379780883699 |
| Google Ads | Conversao `AW-11201948037/NanaCMzdu7ccEIXTwN0p` no form submit | AW-11201948037 |
| DataLayer | Evento `mdti_form_submit` disparado via MutationObserver + submit listener na tag `[MDTI] Conversoes` | — |
| n8n (gatilho 1) | LP webhook → Planilha backup + Google Chat + LeadLinks API | Workflow HalBoCF80TZltf5K |
| n8n (gatilho 2) | deal.stage_changed → Meta CAPI (LeadQualificado/Agendamento) + Google Ads Offline (Data Manager API) | Mesmo workflow |
| OpenAI Ads | Pixel base + lead_created (pendente Pixel ID) | docs/tracking-openai-ads/ |

**Regra: nenhuma das tags/triggers acima sera modificada. Tudo novo entra em paralelo.**

---

## 2. O que falta (gaps identificados)

| Gap | Impacto | Prioridade |
|---|---|---|
| Scroll depth tracking | Nao sabemos onde o usuario para de ler. LP longa (10+ secoes) sem dado de engajamento | Alta |
| CTA click tracking | 7+ CTAs apontando pra #demo/#diagnostico/#prova-social — nao sabemos qual converte | Alta |
| Elementos interativos | Diagnostico (6 checkboxes), tabs de modulos, accordion de problemas, simulacao, toggle antes/depois — tudo invisivel | Media |
| Form focus / abandon | Nao sabemos quantos comecam o formulario e desistem, nem em qual campo | Alta |
| Session ID / returning user | Sem identificacao de retorno. Lead que volta 3x parece 3 sessoes desconectadas | Media |
| Tempo ate conversao | Nao medimos quanto tempo o usuario leva do page_view ao form_submit | Media |
| Microsoft Clarity | Sem heatmap nem session replay | Media-baixa |
| Thank you page | Formulario nao redireciona pra pagina de obrigado — confirmacao e inline | Baixa (ja rastreada via mdti_form_submit) |
| Bot detection client-side | Sem honeypot nem tempo minimo de preenchimento | Baixa (n8n ja filtra server-side) |

---

## 3. Mapa de eventos customizados

Todos os eventos novos usam prefixo `mdti_` pra nao conflitar com nada existente. Todos vao pro dataLayer via tags Custom HTML no GTM.

### 3.1 Eventos de engajamento

| Evento dataLayer | Dispara quando | Variaveis | Prioridade |
|---|---|---|---|
| `mdti_scroll_25` | Scroll atinge 25% | `scroll_depth: 25, time_to_scroll: ms` | Alta |
| `mdti_scroll_50` | Scroll atinge 50% | `scroll_depth: 50, time_to_scroll: ms` | Alta |
| `mdti_scroll_75` | Scroll atinge 75% | `scroll_depth: 75, time_to_scroll: ms` | Alta |
| `mdti_scroll_90` | Scroll atinge 90% | `scroll_depth: 90, time_to_scroll: ms` | Alta |
| `mdti_cta_click` | Click em qualquer CTA/botao da LP | `cta_text, cta_href, cta_position` | Alta |
| `mdti_section_view` | Secao entra no viewport (IntersectionObserver) | `section_id, section_name, time_on_page` | Media |

### 3.2 Eventos interativos

| Evento dataLayer | Dispara quando | Variaveis | Prioridade |
|---|---|---|---|
| `mdti_diag_check` | Usuario marca checkbox no diagnostico | `diag_item_index, diag_item_text, diag_total_checked` | Media |
| `mdti_diag_complete` | Todas 6 checkboxes marcadas | `diag_score: 6` | Media |
| `mdti_tab_click` | Click em aba de modulo (CRM, Follow-up, etc) | `tab_name, tab_index` | Media |
| `mdti_problem_expand` | Accordion de problema expandido | `problem_name, problem_index` | Media |
| `mdti_toggle_click` | Toggle antes/depois clicado | `toggle_state: antes|depois` | Baixa |
| `mdti_simulation_complete` | Simulacao de oportunidade chega ao fim | `simulation_result` | Baixa |

### 3.3 Eventos de formulario

| Evento dataLayer | Dispara quando | Variaveis | Prioridade |
|---|---|---|---|
| `mdti_form_focus` | Primeiro campo do formulario recebe foco | `form_id, first_field, time_on_page` | Alta |
| `mdti_form_field` | Campo preenchido (blur com valor) | `field_name, field_index, fields_filled` | Media |
| `mdti_form_abandon` | Usuario focou no form + saiu da pagina sem submeter (beforeunload) | `last_field_filled, fields_filled_count, time_in_form` | Alta |
| `mdti_form_submit` | (JA EXISTE — nao criar de novo) | — | — |

### 3.4 Eventos de sessao

| Evento dataLayer | Dispara quando | Variaveis | Prioridade |
|---|---|---|---|
| `mdti_session_start` | Page load (gera session_id em cookie 1st-party) | `session_id, is_returning, session_count, device_type, referrer` | Media |
| `mdti_time_to_convert` | Form submit (calculado) | `seconds_on_page, scroll_max, ctas_clicked, diag_completed` | Media |

---

## 4. Implementacao no GTM — Tags Custom HTML

### Limitacao critica: V4Pages

A LP esta no GreatPages (V4Pages). Nao temos acesso ao codigo-fonte. Todo tracking extra precisa entrar via **Custom HTML no GTM**. Campos ocultos no formulario nao vao no webhook (ja confirmado em 14/07). Portanto: eventos client-side ficam no GTM/GA4, dados server-side ficam no n8n via webhook existente.

### Tag 1: [MDTI] Scroll Depth Tracking

**Tipo:** Custom HTML
**Disparo:** All Pages (uma vez por pagina)

```html
<script>
(function() {
  var thresholds = [25, 50, 75, 90];
  var fired = {};
  var startTime = Date.now();

  function getScrollPercent() {
    var h = document.documentElement;
    var b = document.body;
    var st = window.pageYOffset || h.scrollTop || b.scrollTop || 0;
    var sh = Math.max(h.scrollHeight, b.scrollHeight) - window.innerHeight;
    return sh > 0 ? Math.round((st / sh) * 100) : 0;
  }

  var debounceTimer;
  window.addEventListener('scroll', function() {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(function() {
      var pct = getScrollPercent();
      for (var i = 0; i < thresholds.length; i++) {
        var t = thresholds[i];
        if (pct >= t && !fired[t]) {
          fired[t] = true;
          window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({
            event: 'mdti_scroll_' + t,
            scroll_depth: t,
            time_to_scroll: Date.now() - startTime
          });
        }
      }
    }, 150);
  }, {passive: true});
})();
</script>
```

### Tag 2: [MDTI] CTA Click Tracking

**Tipo:** Custom HTML
**Disparo:** All Pages

```html
<script>
(function() {
  document.addEventListener('click', function(e) {
    var el = e.target.closest('a[href*="#"], button, [role="button"]');
    if (!el) return;

    var text = (el.textContent || '').trim().substring(0, 80);
    var href = el.getAttribute('href') || '';

    // So rastreia CTAs relevantes (anchors internas e botoes de acao)
    var isCTA = href.indexOf('#demo') > -1
             || href.indexOf('#diagnostico') > -1
             || href.indexOf('#prova-social') > -1
             || text.toLowerCase().indexOf('demonstra') > -1
             || text.toLowerCase().indexOf('solicitar') > -1
             || text.toLowerCase().indexOf('descobrir') > -1
             || text.toLowerCase().indexOf('analisar') > -1
             || text.toLowerCase().indexOf('transformar') > -1
             || text.toLowerCase().indexOf('conhecer') > -1
             || el.tagName === 'BUTTON';

    if (!isCTA) return;

    // Posicao relativa na pagina
    var rect = el.getBoundingClientRect();
    var scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    var absTop = rect.top + scrollTop;
    var pageHeight = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
    var position = absTop < pageHeight * 0.33 ? 'topo' : absTop < pageHeight * 0.66 ? 'meio' : 'fundo';

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'mdti_cta_click',
      cta_text: text,
      cta_href: href,
      cta_position: position
    });
  });
})();
</script>
```

### Tag 3: [MDTI] Form Engagement (Focus + Abandon)

**Tipo:** Custom HTML
**Disparo:** All Pages

```html
<script>
(function() {
  var formFocused = false;
  var lastField = '';
  var fieldsCount = 0;
  var formStartTime = 0;
  var formSubmitted = false;

  // Detecta o formulario principal (campos conhecidos)
  function getFormFields() {
    return document.querySelectorAll('input[type="text"], input[type="email"], input[type="tel"], select, textarea');
  }

  // Form focus
  document.addEventListener('focusin', function(e) {
    var el = e.target;
    if (el.tagName !== 'INPUT' && el.tagName !== 'SELECT' && el.tagName !== 'TEXTAREA') return;
    if (formFocused) return;

    formFocused = true;
    formStartTime = Date.now();
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'mdti_form_focus',
      first_field: el.name || el.placeholder || el.type,
      time_on_page: Math.round((Date.now() - performance.timing.navigationStart) / 1000)
    });
  });

  // Field tracking (no blur)
  document.addEventListener('focusout', function(e) {
    var el = e.target;
    if (el.tagName !== 'INPUT' && el.tagName !== 'SELECT' && el.tagName !== 'TEXTAREA') return;
    if (el.value && el.value.trim() !== '') {
      fieldsCount++;
      lastField = el.name || el.placeholder || el.type || ('campo_' + fieldsCount);
    }
  });

  // Marca que o form foi submetido (escuta o evento existente)
  window.addEventListener('message', function() {}); // placeholder
  // Usa o dataLayer pra saber se submeteu
  var origPush = Array.prototype.push;
  window.dataLayer = window.dataLayer || [];
  var _origPush = window.dataLayer.push;
  window.dataLayer.push = function() {
    var result = _origPush.apply(this, arguments);
    for (var i = 0; i < arguments.length; i++) {
      if (arguments[i] && arguments[i].event === 'mdti_form_submit') {
        formSubmitted = true;
      }
    }
    return result;
  };

  // Form abandon (beforeunload)
  window.addEventListener('beforeunload', function() {
    if (formFocused && !formSubmitted && fieldsCount > 0) {
      // Usa sendBeacon pra garantir envio
      var data = {
        event: 'mdti_form_abandon',
        last_field_filled: lastField,
        fields_filled_count: fieldsCount,
        time_in_form: Math.round((Date.now() - formStartTime) / 1000)
      };
      window.dataLayer.push(data);

      // Beacon pro GA4 (sendBeacon nao espera resposta)
      if (navigator.sendBeacon) {
        navigator.sendBeacon(
          'https://www.google-analytics.com/g/collect?v=2&tid=G-GVCB1HF70R&en=form_abandon&_p=' + Math.random(),
          ''
        );
      }
    }
  });
})();
</script>
```

### Tag 4: [MDTI] Diagnostico Interativo

**Tipo:** Custom HTML
**Disparo:** All Pages

```html
<script>
(function() {
  // Observa mudancas na secao de diagnostico
  var diagSection = null;
  var checkInterval = setInterval(function() {
    // Procura pelo texto do diagnostico pra encontrar a secao
    var els = document.querySelectorAll('[class*="diagnos"], [id*="diagnos"]');
    if (els.length === 0) {
      // Fallback: procura pelo texto
      var allText = document.querySelectorAll('h2, h3');
      for (var i = 0; i < allText.length; i++) {
        if (allText[i].textContent.indexOf('qual cen') > -1) {
          diagSection = allText[i].closest('section') || allText[i].parentElement;
          break;
        }
      }
    } else {
      diagSection = els[0];
    }
    if (diagSection) {
      clearInterval(checkInterval);
      setupDiagTracking(diagSection);
    }
  }, 2000);

  // Timeout: para de procurar depois de 30s
  setTimeout(function() { clearInterval(checkInterval); }, 30000);

  function setupDiagTracking(section) {
    section.addEventListener('click', function(e) {
      var checkbox = e.target.closest('input[type="checkbox"], [role="checkbox"], label');
      if (!checkbox) return;

      setTimeout(function() {
        var checked = section.querySelectorAll('input:checked, [aria-checked="true"]');
        var total = checked.length;
        var text = (checkbox.textContent || checkbox.getAttribute('aria-label') || '').trim().substring(0, 60);

        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: total >= 6 ? 'mdti_diag_complete' : 'mdti_diag_check',
          diag_item_text: text,
          diag_total_checked: total
        });
      }, 100);
    });
  }
})();
</script>
```

### Tag 5: [MDTI] Session & Tempo ate Conversao

**Tipo:** Custom HTML
**Disparo:** All Pages (prioridade alta — disparar antes das outras)

```html
<script>
(function() {
  // Session ID (cookie 1st-party, 30min inatividade)
  var SESSION_KEY = 'mdti_sid';
  var SESSION_COUNT_KEY = 'mdti_sc';
  var SESSION_TIMEOUT = 30 * 60 * 1000; // 30 min

  function generateId() {
    return 'mdti_' + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 8);
  }

  function getCookie(name) {
    var m = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
    return m ? decodeURIComponent(m[1]) : null;
  }

  function setCookie(name, value, days) {
    var d = new Date();
    d.setTime(d.getTime() + days * 24 * 60 * 60 * 1000);
    document.cookie = name + '=' + encodeURIComponent(value) + ';expires=' + d.toUTCString() + ';path=/;SameSite=Lax';
  }

  var existingSession = getCookie(SESSION_KEY);
  var sessionCount = parseInt(getCookie(SESSION_COUNT_KEY) || '0', 10);
  var isReturning = sessionCount > 0;
  var sessionId;

  if (existingSession) {
    sessionId = existingSession;
  } else {
    sessionId = generateId();
    sessionCount++;
    setCookie(SESSION_COUNT_KEY, sessionCount, 365);
  }
  // Renova o cookie de sessao (timeout de 30min por inatividade)
  setCookie(SESSION_KEY, sessionId, 0.02); // ~30 min

  // Device type
  var w = window.innerWidth;
  var deviceType = w < 768 ? 'mobile' : w < 1024 ? 'tablet' : 'desktop';

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'mdti_session_start',
    mdti_session_id: sessionId,
    mdti_is_returning: isReturning,
    mdti_session_count: sessionCount,
    mdti_device_type: deviceType,
    mdti_referrer: document.referrer || '(direct)',
    mdti_page_load_time: Date.now()
  });

  // Tempo ate conversao: escuta mdti_form_submit
  var pageLoadTime = Date.now();
  var _origPush2 = window.dataLayer.push;
  window.dataLayer.push = function() {
    var result = _origPush2.apply(this, arguments);
    for (var i = 0; i < arguments.length; i++) {
      if (arguments[i] && arguments[i].event === 'mdti_form_submit') {
        window.dataLayer.push({
          event: 'mdti_time_to_convert',
          seconds_on_page: Math.round((Date.now() - pageLoadTime) / 1000),
          mdti_session_id: sessionId,
          mdti_device_type: deviceType
        });
      }
    }
    return result;
  };
})();
</script>
```

---

## 5. Eventos GA4 correspondentes

Para cada evento do dataLayer, criar uma tag GA4 Event no GTM apontando pra G-GVCB1HF70R:

| Trigger (Custom Event) | GA4 Event Name | Parametros GA4 |
|---|---|---|
| `mdti_scroll_25` | `scroll_depth` | `depth: 25, time_ms: {{time_to_scroll}}` |
| `mdti_scroll_50` | `scroll_depth` | `depth: 50, time_ms: {{time_to_scroll}}` |
| `mdti_scroll_75` | `scroll_depth` | `depth: 75, time_ms: {{time_to_scroll}}` |
| `mdti_scroll_90` | `scroll_depth` | `depth: 90, time_ms: {{time_to_scroll}}` |
| `mdti_cta_click` | `cta_click` | `text: {{cta_text}}, href: {{cta_href}}, position: {{cta_position}}` |
| `mdti_form_focus` | `form_start` | `first_field: {{first_field}}` |
| `mdti_form_abandon` | `form_abandon` | `last_field: {{last_field_filled}}, fields: {{fields_filled_count}}, seconds: {{time_in_form}}` |
| `mdti_diag_check` | `diagnostic_check` | `item: {{diag_item_text}}, total: {{diag_total_checked}}` |
| `mdti_diag_complete` | `diagnostic_complete` | `score: 6` |
| `mdti_time_to_convert` | `time_to_convert` | `seconds: {{seconds_on_page}}` |

**Variaveis DataLayer necessarias no GTM:**

| Nome no GTM | Variavel DataLayer | Tipo |
|---|---|---|
| DLV - scroll_depth | scroll_depth | Data Layer Variable |
| DLV - time_to_scroll | time_to_scroll | Data Layer Variable |
| DLV - cta_text | cta_text | Data Layer Variable |
| DLV - cta_href | cta_href | Data Layer Variable |
| DLV - cta_position | cta_position | Data Layer Variable |
| DLV - first_field | first_field | Data Layer Variable |
| DLV - last_field_filled | last_field_filled | Data Layer Variable |
| DLV - fields_filled_count | fields_filled_count | Data Layer Variable |
| DLV - time_in_form | time_in_form | Data Layer Variable |
| DLV - diag_item_text | diag_item_text | Data Layer Variable |
| DLV - diag_total_checked | diag_total_checked | Data Layer Variable |
| DLV - seconds_on_page | seconds_on_page | Data Layer Variable |
| DLV - mdti_session_id | mdti_session_id | Data Layer Variable |

---

## 6. Mapa completo da jornada rastreada

```
Usuario clica no anuncio (Google/Meta/OpenAI)
       |
       v
[PAGE LOAD] ──── mdti_session_start (session_id, device, referrer)
       |          page_view (GA4 automatico)
       |          Meta PageView + ViewContent (ja existe)
       |
       v
[SCROLL] ──────── mdti_scroll_25 / 50 / 75 / 90
       |
       v
[CTA CLICK] ───── mdti_cta_click (qual botao, posicao na pagina)
       |
       v
[DIAGNOSTICO] ─── mdti_diag_check (cada checkbox)
       |           mdti_diag_complete (todas 6)
       |
       v
[FORM FOCUS] ──── mdti_form_focus (comecou a preencher)
       |
       v
[FORM FIELDS] ─── campo a campo (blur tracking)
       |
       |──── SAIU? ──── mdti_form_abandon (campo, contagem, tempo)
       |
       v
[FORM SUBMIT] ─── mdti_form_submit (JA EXISTE)
       |           GA4 generate_lead
       |           Meta fbq Lead
       |           Google Ads conversion
       |           OpenAI lead_created (quando ativo)
       |           mdti_time_to_convert (segundos na pagina)
       |
       v
[n8n WEBHOOK] ─── Planilha backup + Google Chat + LeadLinks
       |
       v
[CRM LeadLinks] ── deal.stage_changed
       |
       v
[n8n GATILHO 2] ── Meta CAPI (LeadQualificado / Agendamento)
                    Google Ads Offline (Data Manager API)
                    OpenAI CAPI (quando ativo)
```

---

## 7. Fluxo de dados completo

```
                    CLIENT-SIDE (GTM)                     SERVER-SIDE (n8n)
                    ================                      ==================

Navegador ──> dataLayer ──> GTM ──> GA4 (G-GVCB1HF70R)
                              |──> Meta Pixel (Lead)
                              |──> Google Ads (Conversao)
                              |──> OpenAI Pixel (lead_created)
                              |
                              v
                        V4Pages Webhook
                              |
                              v
                    n8n (HalBoCF80TZltf5K)
                              |
                    +---------+---------+
                    |         |         |
                    v         v         v
              Planilha   Google Chat  LeadLinks API
              Backup     (alerta)    (cria contato+
                                     empresa+deal)
                                         |
                                    deal.stage_changed
                                         |
                                         v
                              n8n (gatilho 2)
                              |
                    +---------+---------+---------+
                    |         |         |         |
                    v         v         v         v
               Meta CAPI  Google Ads  OpenAI   Planilha
               (Qualif./  Offline     CAPI     Etapas
               Agend.)    (Data Mgr)  (pend.)  (Opcao C)
```

---

## 8. Ordem de implementacao

### Fase 1 — Scroll + CTA (30 min no GTM)

**O que:** Tags 1 e 2 + variaveis DataLayer + triggers + tags GA4 correspondentes.

**Por que primeiro:** Scroll depth e CTA clicks sao os dados mais basicos que faltam. Sem eles, nao sabemos se o usuario le a pagina ou so bate e volta. Com 10+ secoes na LP e 7+ CTAs, esse dado muda decisao de layout/copy.

**Como testar:**
1. GTM Preview → abrir LP → scrollar → conferir eventos no painel
2. Clicar nos CTAs → conferir `mdti_cta_click` com texto e posicao corretos
3. GA4 Real-Time → verificar `scroll_depth` e `cta_click`

### Fase 2 — Form Engagement (30 min no GTM)

**O que:** Tag 3 + variaveis + triggers + tags GA4.

**Por que:** O formulario tem 7 campos (incluindo 3 selects). Saber onde o usuario desiste e um dado que muda copy e layout do form. Taxa de abandono de formulario B2B costuma ser 60-80%.

**Como testar:**
1. GTM Preview → clicar no primeiro campo → conferir `mdti_form_focus`
2. Preencher 2-3 campos → fechar a aba → conferir `mdti_form_abandon` (com sendBeacon)
3. Preencher tudo e submeter → conferir que `mdti_form_abandon` NAO dispara

### Fase 3 — Session + Tempo (20 min no GTM)

**O que:** Tag 5 + variaveis.

**Por que:** Session ID permite cruzar "usuario que voltou 3x antes de converter" no GA4. Tempo ate conversao e metrica direta de CRO.

### Fase 4 — Diagnostico Interativo (20 min no GTM)

**O que:** Tag 4.

**Por que:** O diagnostico e a secao mais interativa da LP. Medir uso real vs. investimento de dev naquele componente. Se ninguem usa, simplificar. Se todo mundo usa ate o fim, e argumento pra expandir.

### Fase 5 — Microsoft Clarity (10 min)

**O que:** Tag Custom HTML com o script do Clarity + configuracao de recording.

**Por que:** Heatmaps e session replay de graca. Gravar sessoes de:
- Scroll < 25% (bounce visual)
- Form abandon (ver onde trava)
- Leads qualificados (ver padrao de quem converte)

```html
<script>
(function(c,l,a,r,i,t,y){
  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window,document,"clarity","script","SEU_PROJECT_ID_CLARITY");
</script>
```

---

## 9. Metricas que passam a ser respondiveis

Apos implementacao completa, essas perguntas passam a ter resposta com dados:

| Pergunta | Evento(s) | Onde ver |
|---|---|---|
| Quantos % dos visitantes leem alem do hero? | mdti_scroll_25/50/75/90 | GA4 → Eventos → scroll_depth |
| Qual CTA gera mais cliques? | mdti_cta_click | GA4 → Eventos → cta_click (por cta_text) |
| Quantos comecam o form vs. quantos terminam? | mdti_form_focus vs mdti_form_submit | GA4 → Funil personalizado |
| Em qual campo as pessoas desistem? | mdti_form_abandon (last_field) | GA4 → Eventos → form_abandon |
| Quanto tempo leva do page view ao submit? | mdti_time_to_convert | GA4 → Eventos → time_to_convert |
| Usuarios voltam antes de converter? | mdti_session_start (is_returning) | GA4 → Eventos → session (por session_count) |
| O diagnostico interativo e usado? | mdti_diag_check / mdti_diag_complete | GA4 → Eventos → diagnostic_check |
| Onde o usuario clica na pagina? | — | Clarity → Heatmaps |
| Como e a sessao de quem abandona o form? | — | Clarity → Session Replay (filtro form_abandon) |

---

## 10. O que NAO esta neste escopo (e por que)

| Item | Motivo |
|---|---|
| Editar tags existentes | Risco desnecessario. Tudo entra em paralelo |
| Capturar GA Client ID no form | Bloqueado por limitacao V4Pages (investigado 14/07, confirmado impossivel) |
| Thank you page tracking | Form nao redireciona, confirmacao e inline. O mdti_form_submit ja cobre |
| Geo-location via Geolocation API | GA4 ja faz por IP. Pedir permissao do usuario e friccao desnecessaria |
| Lead scoring client-side | Melhor no n8n (server-side), onde ja existe logica de qualificacao |
| Funil de etapas CRM | E a Opcao C da arquitetura n8n (docs/arquitetura-automacao-n8n-multidados.md). Escopo diferente |

---

## 11. Checklist de implementacao

### Pre-implementacao
- [ ] Criar Project ID no Microsoft Clarity
- [ ] Backup do container GTM (Administrador → Exportar Container)

### Fase 1 — Scroll + CTA
- [ ] Criar tag `[MDTI] Scroll Depth Tracking` (Custom HTML)
- [ ] Criar tag `[MDTI] CTA Click Tracking` (Custom HTML)
- [ ] Criar 6 triggers (Custom Event: mdti_scroll_25, 50, 75, 90, mdti_cta_click)
- [ ] Criar 5 variaveis DataLayer (scroll_depth, time_to_scroll, cta_text, cta_href, cta_position)
- [ ] Criar 2 tags GA4 Event (scroll_depth, cta_click) apontando pra G-GVCB1HF70R
- [ ] Testar no GTM Preview
- [ ] Publicar

### Fase 2 — Form Engagement
- [ ] Criar tag `[MDTI] Form Engagement` (Custom HTML)
- [ ] Criar 2 triggers (Custom Event: mdti_form_focus, mdti_form_abandon)
- [ ] Criar 3 variaveis DataLayer (first_field, last_field_filled, fields_filled_count, time_in_form)
- [ ] Criar 2 tags GA4 Event (form_start, form_abandon) apontando pra G-GVCB1HF70R
- [ ] Testar no GTM Preview (focus + abandon + submit sem abandon)
- [ ] Publicar

### Fase 3 — Session + Tempo
- [ ] Criar tag `[MDTI] Session & Tempo` (Custom HTML, prioridade Tag Firing alta)
- [ ] Criar 1 trigger (Custom Event: mdti_time_to_convert)
- [ ] Criar 3 variaveis DataLayer (mdti_session_id, seconds_on_page, mdti_device_type)
- [ ] Criar 1 tag GA4 Event (time_to_convert) apontando pra G-GVCB1HF70R
- [ ] Testar no GTM Preview
- [ ] Publicar

### Fase 4 — Diagnostico
- [ ] Criar tag `[MDTI] Diagnostico Interativo` (Custom HTML)
- [ ] Criar 2 triggers (Custom Event: mdti_diag_check, mdti_diag_complete)
- [ ] Criar 2 variaveis DataLayer (diag_item_text, diag_total_checked)
- [ ] Criar 2 tags GA4 Event (diagnostic_check, diagnostic_complete) apontando pra G-GVCB1HF70R
- [ ] Testar no GTM Preview (clicar checkboxes)
- [ ] Publicar

### Fase 5 — Clarity
- [ ] Criar tag `[MDTI] Microsoft Clarity` (Custom HTML) com Project ID
- [ ] Trigger: All Pages
- [ ] Publicar
- [ ] Configurar filtros de gravacao no painel do Clarity

### Pos-implementacao
- [ ] Esperar 48h de dados
- [ ] Verificar GA4 → Eventos → todos os novos eventos aparecendo
- [ ] Verificar Clarity → sessoes gravando
- [ ] Marcar eventos de conversao no GA4 (form_start + form_abandon como nao-conversao, scroll_depth_90 como micro-conversao)
- [ ] Criar exploracoes customizadas no GA4 (funil form_start → form_submit, scroll por device)

---

## 12. Riscos e mitigacoes

| Risco | Probabilidade | Impacto | Mitigacao |
|---|---|---|---|
| Tags novas atrasam carregamento da LP | Baixa | Medio | Todas as tags usam event listeners passivos e debounce. Scroll com 150ms debounce. Sem polling pesado |
| dataLayer.push override conflita com tag existente [MDTI] Conversoes | Media | Alto | Tag de Session sobrescreve push DEPOIS da tag existente (prioridade de tag no GTM). Testar especificamente o fluxo form_submit no Preview |
| V4Pages muda estrutura do DOM e quebra seletores | Media | Medio | Tags usam seletores genericos (tag names, roles) em vez de classes especificas do builder. Diagnostico usa fallback por texto |
| Clarity coleta dados pessoais (LGPD) | Baixa | Medio | Clarity anonimiza por padrao. Masking automatico de inputs. Verificar cookie banner da LP |

---

## Fontes

- Container GTM existente: GTM-TSQJZG66 (tags documentadas no CLAUDE.md, 18/06/2026)
- Arquitetura n8n: `docs/arquitetura-automacao-n8n-multidados.md` (28/07/2026)
- Tracking OpenAI Ads: `docs/tracking-openai-ads/README.md` (10/08/2026)
- Limitacao V4Pages (campos ocultos): investigada 14/07/2026, CLAUDE.md secao "GA4 -- BLOQUEADO"
