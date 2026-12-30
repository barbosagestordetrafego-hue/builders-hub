
> ← [[gt-arquitetura-tracking-completo-lp|Skill: gt-arquitetura-tracking-completo-lp]] · [[Skills/02-GT/README|02-GT]] · [[HOME]]

# DataLayer Padrão — Exemplos Completos

## Script de Inicialização (colocar no &lt;head&gt;)

```html
<script>
// Inicializar dataLayer (SEMPRE primeiro, antes de qualquer outro script)
window.dataLayer = window.dataLayer || [];
window.dataLayerDebug = true; // modo debug (remover em produção)

// Gerar Session ID único (persist em localStorage)
(function() {
  const sessionIdKey = 'ga_session_id';
  const existingSessionId = localStorage.getItem(sessionIdKey);
  
  let sessionId;
  if (existingSessionId && isSessionValid(existingSessionId)) {
    sessionId = existingSessionId;
  } else {
    sessionId = generateUUID();
    localStorage.setItem(sessionIdKey, sessionId);
  }
  
  // Push session start
  window.dataLayer.push({
    event: 'session_start',
    eventCategory: 'session',
    eventAction: 'start',
    sessionId: sessionId,
    isNewSession: !existingSessionId,
    timestamp: new Date().toISOString(),
    pageUrl: window.location.href,
    pageTitle: document.title,
    userAgent: navigator.userAgent
  });
  
  // Store globally para outros scripts acessarem
  window.GA_SESSION_ID = sessionId;
})();

// Função auxiliar: gerar UUID v4
function generateUUID() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

// Função auxiliar: validar se sessão ainda ativa (máx 30min)
function isSessionValid(sessionId) {
  const sessionTimeKey = 'ga_session_time';
  const lastTime = parseInt(localStorage.getItem(sessionTimeKey)) || 0;
  const now = Date.now();
  const maxSessionDuration = 30 * 60 * 1000; // 30 minutos
  
  if (now - lastTime > maxSessionDuration) {
    return false;
  }
  
  localStorage.setItem(sessionTimeKey, now.toString());
  return true;
}

// Page view completo
window.dataLayer.push({
  event: 'page_view',
  eventCategory: 'page',
  eventAction: 'load',
  eventValue: 1,
  
  sessionId: window.GA_SESSION_ID,
  timestamp: new Date().toISOString(),
  
  pageTitle: document.title,
  pageUrl: window.location.href,
  pageHostname: window.location.hostname,
  pagePathname: window.location.pathname,
  pageLanguage: document.documentElement.lang || 'pt-BR',
  
  // UTMs (capturado abaixo)
  utmSource: getUrlParam('utm_source') || 'direct',
  utmMedium: getUrlParam('utm_medium') || '(none)',
  utmCampaign: getUrlParam('utm_campaign') || '(not set)',
  utmContent: getUrlParam('utm_content') || '(not set)',
  utmTerm: getUrlParam('utm_term') || '(not set)',
  
  // Device
  deviceType: getDeviceType(),
  deviceOs: getOS(),
  browserName: getBrowserName(),
  browserVersion: getBrowserVersion(),
  screenResolution: window.screen.width + 'x' + window.screen.height,
  
  // Initial engagement
  scrollDepth: 0,
  timeOnPage: 0
});

// Função auxiliar: extrair parâmetro da URL
function getUrlParam(name) {
  const url = window.location.search;
  const regex = new RegExp('[?&]' + name + '=([^&]*)');
  const results = regex.exec(url);
  return results === null ? '' : decodeURIComponent(results[1]);
}

// Função auxiliar: detectar tipo de device
function getDeviceType() {
  const ua = navigator.userAgent;
  if (/mobile|android|iphone|ipad|ipod/i.test(ua)) {
    return /ipad/i.test(ua) ? 'tablet' : 'mobile';
  }
  return 'desktop';
}

// Função auxiliar: detectar SO
function getOS() {
  const ua = navigator.userAgent;
  if (ua.indexOf('Win') > -1) return 'windows';
  if (ua.indexOf('Mac') > -1) return 'macos';
  if (ua.indexOf('Linux') > -1) return 'linux';
  if (ua.indexOf('X11') > -1) return 'unix';
  if (ua.indexOf('Android') > -1) return 'android';
  if (ua.indexOf('like Mac') > -1) return 'ios';
  return 'unknown';
}

// Função auxiliar: detectar navegador
function getBrowserName() {
  const ua = navigator.userAgent;
  if (ua.indexOf('Firefox') > -1) return 'firefox';
  if (ua.indexOf('Chrome') > -1) return 'chrome';
  if (ua.indexOf('Safari') > -1 && ua.indexOf('Chrome') === -1) return 'safari';
  if (ua.indexOf('Edge') > -1) return 'edge';
  return 'other';
}

// Função auxiliar: versão do navegador
function getBrowserVersion() {
  const ua = navigator.userAgent;
  const match = ua.match(/(Firefox|Chrome|Safari|Edge)\/(\d+)/);
  return match ? match[2] : 'unknown';
}

console.log('dataLayer initialized', window.dataLayer);
</script>
```

---

## Scroll Depth Tracking

```javascript
<script>
(function() {
  let scrollPercentages = [];
  let scrollTimeTracker = {};
  
  const scrollTracker = {
    25: false,
    50: false,
    75: false,
    90: false
  };
  
  // Detectar scroll depth
  window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    
    // Registrar scroll em intervalos
    [25, 50, 75, 90].forEach(percent => {
      if (scrollPercent >= percent && !scrollTracker[percent]) {
        scrollTracker[percent] = true;
        
        const timeToScroll = Date.now() - window.pageStartTime;
        
        window.dataLayer.push({
          event: 'scroll_depth',
          eventCategory: 'engagement',
          eventAction: 'scroll',
          eventLabel: percent + '_percent',
          eventValue: percent,
          
          sessionId: window.GA_SESSION_ID,
          timestamp: new Date().toISOString(),
          
          scrollDepth: Math.round(scrollPercent),
          scrollTime: timeToScroll,
          timeOnPage: timeToScroll,
          
          pageUrl: window.location.href,
          pageTitle: document.title
        });
        
        if (window.dataLayerDebug) {
          console.log('Scroll depth: ' + percent + '%', timeToScroll + 'ms');
        }
      }
    });
  }, { passive: true });
  
  // Registrar quando página carregou
  window.pageStartTime = Date.now();
})();
</script>
```

---

## Form Tracking

```javascript
<script>
(function() {
  // Rastrear todos os forms na página
  const forms = document.querySelectorAll('form');
  
  forms.forEach(form => {
    const formId = form.id || form.name || 'form_' + Math.random().toString(36).substr(2, 9);
    
    // Track quando usuário foca no form
    form.addEventListener('focus', function() {
      window.dataLayer.push({
        event: 'form_focus',
        eventCategory: 'form',
        eventAction: 'focus',
        eventLabel: formId,
        
        sessionId: window.GA_SESSION_ID,
        timestamp: new Date().toISOString(),
        
        formId: formId,
        formFieldCount: form.querySelectorAll('input, textarea, select').length,
        timeOnPage: Date.now() - window.pageStartTime
      });
    }, true);
    
    // Track mudanças em campos
    form.addEventListener('change', function(e) {
      if (e.target.tagName !== 'FORM') {
        const fieldName = e.target.name || e.target.id || 'unknown';
        const fieldType = e.target.type || 'unknown';
        
        window.dataLayer.push({
          event: 'form_field_change',
          eventCategory: 'form',
          eventAction: 'field_change',
          eventLabel: fieldName,
          
          sessionId: window.GA_SESSION_ID,
          timestamp: new Date().toISOString(),
          
          formId: formId,
          fieldName: fieldName,
          fieldType: fieldType,
          fieldValue: e.target.value ? 'filled' : 'empty'
        });
      }
    }, true);
    
    // Track quando abandona form
    form.addEventListener('blur', function() {
      window.dataLayer.push({
        event: 'form_abandon',
        eventCategory: 'form',
        eventAction: 'abandon',
        eventLabel: formId,
        
        sessionId: window.GA_SESSION_ID,
        timestamp: new Date().toISOString(),
        
        formId: formId,
        formFieldCount: form.querySelectorAll('input, textarea, select').length,
        lastFieldFilled: getLastFilledField(form)
      });
    }, true);
    
    // Track submit
    form.addEventListener('submit', function(e) {
      const formData = new FormData(form);
      const fields = [];
      const leadData = {};
      
      formData.forEach((value, key) => {
        fields.push(key);
        
        // Mapear campos padrão
        if (['name', 'full_name', 'nome', 'fullname'].includes(key.toLowerCase())) {
          leadData.leadFirstName = value;
        }
        if (['email', 'e-mail', 'email_address'].includes(key.toLowerCase())) {
          leadData.leadEmail = value;
        }
        if (['phone', 'telefone', 'tel', 'whatsapp'].includes(key.toLowerCase())) {
          leadData.leadPhone = value;
        }
        if (['company', 'empresa', 'company_name'].includes(key.toLowerCase())) {
          leadData.company = value;
        }
      });
      
      // Gerar lead ID único
      const leadId = generateUUID();
      
      window.dataLayer.push({
        event: 'form_submit',
        eventCategory: 'form',
        eventAction: 'submit',
        eventLabel: formId,
        eventValue: 1,
        
        sessionId: window.GA_SESSION_ID,
        leadId: leadId,
        timestamp: new Date().toISOString(),
        
        formId: formId,
        formFields: fields,
        formFieldCount: fields.length,
        formSubmissionTime: Date.now() - window.pageStartTime,
        
        ...leadData,
        
        conversionType: 'form',
        timeOnPage: Date.now() - window.pageStartTime,
        scrollDepth: getScrollDepth(),
        
        pageUrl: window.location.href,
        pageTitle: document.title,
        
        crmConnected: true,  // será validado em n8n
        crmSyncStatus: 'pending'
      });
      
      if (window.dataLayerDebug) {
        console.log('Form submitted', {formId, leadData, fields});
      }
    });
  });
  
  function getLastFilledField(form) {
    const fields = form.querySelectorAll('input, textarea, select');
    let lastField = '';
    fields.forEach(field => {
      if (field.value) {
        lastField = field.name || field.id || 'unknown';
      }
    });
    return lastField;
  }
  
  function getScrollDepth() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    return Math.round((scrollTop / docHeight) * 100);
  }
})();
</script>
```

---

## CTA & Click Tracking

```javascript
<script>
(function() {
  // Rastrear cliques em CTAs
  const ctaSelectors = [
    'a[href*="whatsapp"]',
    'button[data-cta]',
    'a.cta',
    'button.cta',
    '.call-to-action',
    'a[data-event="cta"]'
  ];
  
  ctaSelectors.forEach(selector => {
    document.querySelectorAll(selector).forEach(element => {
      element.addEventListener('click', function(e) {
        const text = this.textContent || this.value || this.getAttribute('href') || 'unknown';
        const href = this.href || this.getAttribute('href') || '';
        
        // Detectar tipo de CTA
        let ctaType = 'link';
        if (href.includes('whatsapp')) ctaType = 'whatsapp';
        if (href.includes('calendly') || href.includes('schedule')) ctaType = 'schedule';
        if (this.classList.contains('button')) ctaType = 'button';
        
        window.dataLayer.push({
          event: 'cta_click',
          eventCategory: 'cta',
          eventAction: 'click',
          eventLabel: text.substring(0, 50),
          eventValue: 1,
          
          sessionId: window.GA_SESSION_ID,
          timestamp: new Date().toISOString(),
          
          ctaType: ctaType,
          ctaText: text,
          ctaHref: href,
          ctaPosition: getElementPosition(this),
          timeToClick: Date.now() - window.pageStartTime,
          
          pageUrl: window.location.href,
          scrollDepth: getScrollDepth()
        });
        
        if (window.dataLayerDebug) {
          console.log('CTA clicked', {ctaType, text, timeToClick: Date.now() - window.pageStartTime});
        }
      });
    });
  });
  
  function getElementPosition(element) {
    const rect = element.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    
    if (rect.top < windowHeight / 2) return 'above_fold';
    if (rect.top < windowHeight) return 'mid';
    return 'below_fold';
  }
  
  function getScrollDepth() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    return Math.round((scrollTop / docHeight) * 100);
  }
})();
</script>
```

---

## Session End & Cleanup

```javascript
<script>
(function() {
  // Rastrear quando usuário sai da página
  window.addEventListener('beforeunload', function() {
    window.dataLayer.push({
      event: 'session_end',
      eventCategory: 'session',
      eventAction: 'end',
      
      sessionId: window.GA_SESSION_ID,
      timestamp: new Date().toISOString(),
      
      timeOnPage: Date.now() - window.pageStartTime,
      scrollDepth: getScrollDepth(),
      
      pageUrl: window.location.href,
      pageTitle: document.title
    });
  });
  
  function getScrollDepth() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    return Math.round((scrollTop / docHeight) * 100);
  }
})();
</script>
```

---

## Utilidade: UUID Generator

```javascript
function generateUUID() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}
```

---

## Como Integrar no HTML

Colocar NESTA ORDEM no `<head>`:

```html
<head>
  <!-- 1. GTM container (obrigatório) -->
  <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
  new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
  j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
  'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
  })(window,document,'script','dataLayer','GTM-XXXXX');</script>
  
  <!-- 2. DataLayer Initialization (ANTES de qualquer outro script) -->
  <script src="/path/to/datalayer-init.js"></script>
  
  <!-- 3. Scroll Tracking -->
  <script src="/path/to/scroll-tracking.js"></script>
  
  <!-- 4. Form Tracking -->
  <script src="/path/to/form-tracking.js"></script>
  
  <!-- 5. CTA Tracking -->
  <script src="/path/to/cta-tracking.js"></script>
  
  <!-- 6. Session End -->
  <script src="/path/to/session-end.js"></script>
  
  <!-- Outros scripts... -->
</head>
```
