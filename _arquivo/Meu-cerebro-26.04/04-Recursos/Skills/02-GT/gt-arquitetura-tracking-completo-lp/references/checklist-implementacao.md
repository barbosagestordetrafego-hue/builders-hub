
> ← [[gt-arquitetura-tracking-completo-lp|Skill: gt-arquitetura-tracking-completo-lp]] · [[Skills/02-GT/README|02-GT]] · [[HOME]]

# Checklist de Implementação — Arquitetura Completa de Tracking

Guia passo-a-passo detalhado para implementar a arquitetura de tracking profissional em 9 fases.

---

## FASE 1: PLANEJAMENTO & DESCOBERTA (1-2 dias)

**Objetivo:** Entender o escopo completo e documentar requisitos do cliente.

### 1.1 Discovery Meeting
- [ ] Agendar reunião com stakeholders (marketing, vendas, TI, produto)
- [ ] Listar todas as landing pages (URLs, temas, objetivos)
- [ ] Entender fluxo completo do lead (entrada → conversão → CRM)
- [ ] Identificar quem é "lead válido" para o cliente
- [ ] Documentar todos os tipos de conversão (form, WhatsApp, agendamento, etc)
- [ ] Fotografar/documentar cada LP

**Documento:** Criar "Discovery Document.txt"
```
Cliente: [Nome]
Data: [Data]
Responsável: [Seu nome]

Landing Pages:
1. [URL] - Objetivo: [Desc] - Status: [Ativa/Inativa]
2. [URL] - Objetivo: [Desc] - Status: [Ativa/Inativa]

Tipos de Conversão:
1. [Tipo] - Destino: [CRM/Sheets/Email]
2. [Tipo] - Destino: [CRM/Sheets/Email]

Lead "Válido" = [Critério 1] + [Critério 2] + [Critério 3]

Integrações Existentes:
- CRM: [Tipo] - [Status]
- Sheets: [Sim/Não]
- Email: [Sim/Não]
- Analytics: [GA/GTM/Outro]
```

### 1.2 Eventos Customizados
- [ ] Listar eventos específicos do cliente
- [ ] Definir quais eventos são "críticos" (conversão)
- [ ] Definir quais eventos são "micro" (indicador de interesse)
- [ ] Definir dados customizados necessários
- [ ] Documentar em tabela (veja ETAPA 1 do SKILL.md)

### 1.3 Integração com CRM
- [ ] Qual CRM o cliente usa? (Kommo, Pipedrive, HubSpot, Salesforce)
- [ ] Existe integração já? (Sim/Não)
- [ ] Quais campos mapeados? (nome, email, telefone, custom fields)
- [ ] Qual é o SLA de sincronização? (tempo máximo para lead chegar no CRM)
- [ ] Qual o tratamento para "sem CRM"? (alerta?)
- [ ] Quem tem acesso às credenciais?

### 1.4 Levantamento de Requisitos Técnicos
- [ ] Frontend (tema WordPress, código customizado, builders tipo Unbounce?)
- [ ] Servidor/Hosting (próprio, WP-Engine, Vercel, outro?)
- [ ] Acesso FTP/GitHub/Admin painel?
- [ ] Quem faz deploy? (Você, cliente, agência?)
- [ ] Há restrições de segurança/firewall?
- [ ] Qual é o tempo de resposta SLA? (24h, 48h?)

### 1.5 Approvals & Budgets
- [ ] Apresentar arquitetura ao cliente (mostrar diagrama do SKILL.md)
- [ ] Explicar benefício de cada fase
- [ ] Obter aprovação de escopo
- [ ] Obter acesso necessário (Google Ads, Search Console, GTM, Sheets, n8n)
- [ ] Confirmar timeline esperada
- [ ] Documentar aprovação em email

**Entrega Final Fase 1:** "Plano de Implementação [Cliente].pdf"

---

## FASE 2: GTM SETUP (2-3 dias)

**Objetivo:** Criar conta GTM, instalar container em todas as LPs e validar firing.

### 2.1 Criar/Acessar GTM
- [ ] Se não houver: criar conta em tagmanager.google.com
- [ ] Se houver: auditar container existente
- [ ] Criar conta Google para GTM (se necessário)
- [ ] Adicionar usuários ao GTM (cliente, agência, você)
- [ ] Documentar GTM Container ID (ex: GTM-XXXXXX)

**Checklist de permissões:**
- [ ] Seu email: Admin
- [ ] Cliente/Marketing: Editor
- [ ] Desenvolvedor: Approver (não Publisher)

### 2.2 Instalar Container em Todas as LPs
Para cada LP:
- [ ] Localizar arquivo `<head>` da página (header.php, layout.html, etc)
- [ ] Adicionar GTM script **logo após `<head>`**:
  ```html
  <!-- Google Tag Manager -->
  <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
  new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
  j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
  'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
  })(window,document,'script','dataLayer','GTM-XXXXXX');</script>
  <!-- End Google Tag Manager -->
  ```
- [ ] Adicionar noscript tag no `<body>` (logo após `<body>` opening):
  ```html
  <!-- Google Tag Manager (noscript) -->
  <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-XXXXXX"
  height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
  <!-- End Google Tag Manager (noscript) -->
  ```
- [ ] Fazer deploy/publicar página
- [ ] Testar com GTM Preview Mode (botão Preview no GTM)
- [ ] Confirmar que GTM tag dispara (console: "GTM loaded")

**Verificação por LP:**
| LP | URL | GTM Instalado | Testado | Deploy | Aprovado |
|----|-----|---------------|---------|--------|----------|
| LP 1 | | ✓ | ✓ | ✓ | ✓ |
| LP 2 | | ✓ | ✓ | ✓ | ✓ |

### 2.3 Criar Variáveis Customizadas no GTM
Vá para **Variáveis → Új variável customizada:**

Crie as seguintes variáveis (veja gtm-template.json para detalhes):
- [ ] `dataLayer - sessionId`
- [ ] `dataLayer - leadId`
- [ ] `dataLayer - eventCategory`
- [ ] `dataLayer - eventAction`
- [ ] `dataLayer - leadEmail`
- [ ] `dataLayer - leadPhone`
- [ ] `dataLayer - scrollDepth`
- [ ] `dataLayer - engagementScore`
- [ ] `dataLayer - heatScore`
- [ ] `Constant - GA4 Measurement ID` (se houver GA4)

Para cada uma:
- [ ] Digitar nome exato
- [ ] Tipo: `JavaScript Object` se for {{variável}}
- [ ] Tipo: `Constant` se for valor fixo
- [ ] Preencher campo correto
- [ ] Salvar

### 2.4 Criar Triggers Customizados
Vá para **Triggers → Novo trigger:**

- [ ] Trigger: `Event - page_view` (tipo: Page View)
- [ ] Trigger: `Event - form_submit` (tipo: Custom Event, equals form_submit)
- [ ] Trigger: `Event - scroll_depth` (tipo: Custom Event, equals scroll_depth)
- [ ] Trigger: `Event - cta_click` (tipo: Custom Event, equals cta_click)
- [ ] Trigger: `Event - lead_created` (tipo: Custom Event, equals lead_created)
- [ ] Trigger: `Event - form_abandon` (tipo: Custom Event, equals form_abandon)
- [ ] Trigger: `Event - thank_you_page` (tipo: Custom Event, equals thank_you_page)

Para cada um:
- [ ] Digitar nome
- [ ] Selecionar tipo
- [ ] Configurar condição (event = [nome])
- [ ] Salvar

### 2.5 Criar Tags Básicas (GA4 ou Facebook)
Se houver GA4:
- [ ] Criar tag `GA4 - Page View`
- [ ] Tipo: Google Analytics: GA4 Event
- [ ] Measurement ID: [seu ID]
- [ ] Event Name: page_view
- [ ] Firing Trigger: Event - page_view

Se houver Facebook Pixel:
- [ ] Criar tag `Facebook Pixel - Page View`
- [ ] Tipo: Facebook Pixel
- [ ] Pixel ID: [seu ID]
- [ ] Event Name: PageView
- [ ] Firing Trigger: Event - page_view

### 2.6 GTM Preview & Testing
- [ ] Clicar botão **Preview** no GTM (canto superior)
- [ ] Abrir uma LP em nova aba
- [ ] Deverá aparecer "Connected to Google Tag Manager" no canto inferior
- [ ] Fazer ações na página (scroll, clicar botão, preencher form)
- [ ] No Preview, verificar se eventos aparecem
- [ ] Confirmar que eventos têm dados corretos
- [ ] Documentar screenshot do Preview

### 2.7 Fazer Backup & Versionamento
- [ ] Clicar **Versões** no GTM
- [ ] Clicar **Criar Versão**
- [ ] Nome: "v0.1 - Initial Setup"
- [ ] Descrição: "Basic GTM setup with GA4 integration"
- [ ] Publicar versão
- [ ] Documentar URL da versão

**Entrega Final Fase 2:** "GTM Setup Confirmed.txt" com IDs e screenshots

---

## FASE 3: DATALAYER IMPLEMENTATION (2-3 dias)

**Objetivo:** Implementar código DataLayer em todas as LPs para padronizar dados.

### 3.1 Instalar Script de Inicialização
Em cada LP, adicionar este script **logo após GTM tag** (antes de outros scripts):

```html
<script>
// Initialize DataLayer
window.dataLayer = window.dataLayer || [];

// SessionId Management
(function() {
  const SESSION_STORAGE_KEY = 'ga_session_id';
  const SESSION_TIMEOUT = 30 * 60 * 1000; // 30 minutos
  
  function generateUUID() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
      var r = Math.random() * 16 | 0, v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  }
  
  let sessionId = sessionStorage.getItem(SESSION_STORAGE_KEY);
  let sessionStart = sessionStorage.getItem(SESSION_STORAGE_KEY + '_start');
  const now = Date.now();
  
  if (!sessionId || !sessionStart || (now - parseInt(sessionStart) > SESSION_TIMEOUT)) {
    sessionId = generateUUID();
    sessionStorage.setItem(SESSION_STORAGE_KEY, sessionId);
    sessionStorage.setItem(SESSION_STORAGE_KEY + '_start', now.toString());
  }
  
  window.GA_SESSION_ID = sessionId;
  
  // Initialize DataLayer with session
  dataLayer.push({
    event: 'page_view',
    eventCategory: 'page',
    eventAction: 'load',
    sessionId: sessionId,
    timestamp: new Date().toISOString(),
    pageUrl: window.location.href,
    pageTitle: document.title,
    pageHostname: window.location.hostname,
    pagePathname: window.location.pathname
  });
})();
</script>
```

- [ ] Adicionar em todas as LPs (pode ser arquivo comum de header)
- [ ] Testar em console: `console.log(window.GA_SESSION_ID)`
- [ ] Testar em GTM Preview: `sessionId` deve estar nos eventos

### 3.2 Implementar Scroll Tracking
Adicionar script para rastrear scroll em 25%, 50%, 75%, 90%:

```javascript
(function() {
  let scrollTracked = {};
  
  window.addEventListener('scroll', function() {
    const scrollPercent = Math.round((window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100);
    
    [25, 50, 75, 90].forEach(threshold => {
      if (scrollPercent >= threshold && !scrollTracked[threshold]) {
        scrollTracked[threshold] = true;
        dataLayer.push({
          event: 'scroll_depth',
          eventCategory: 'engagement',
          eventAction: 'scroll',
          eventLabel: threshold + '_percent',
          eventValue: threshold,
          scrollDepth: scrollPercent,
          timestamp: new Date().toISOString(),
          sessionId: window.GA_SESSION_ID
        });
      }
    });
  });
})();
```

- [ ] Adicionar em todas as LPs
- [ ] Testar: scroll até 25%, verificar no GTM Preview
- [ ] Testar: scroll até 50%, verificar se evento dispara
- [ ] Testar: scroll até 75%, verificar se evento dispara
- [ ] Testar: scroll até 90%, verificar se evento dispara

### 3.3 Implementar Click Tracking (CTAs)
Para cada botão/CTA na página, adicionar atributo `data-cta`:

```html
<button data-cta="main_cta" class="btn btn-primary">
  Agendar Demo
</button>

<a data-cta="whatsapp_link" href="https://wa.me/5511999999999">
  Fale conosco via WhatsApp
</a>
```

Depois adicionar script global:

```javascript
(function() {
  document.querySelectorAll('[data-cta]').forEach(el => {
    el.addEventListener('click', function(e) {
      dataLayer.push({
        event: 'cta_click',
        eventCategory: 'engagement',
        eventAction: 'click',
        eventLabel: this.getAttribute('data-cta'),
        eventValue: 1,
        ctaText: this.innerText,
        timestamp: new Date().toISOString(),
        sessionId: window.GA_SESSION_ID
      });
    });
  });
})();
```

- [ ] Marcar todos os CTAs com `data-cta="nome_descritivo"`
- [ ] Adicionar script de tracking
- [ ] Testar: clicar em CTA, verificar evento no GTM Preview
- [ ] Testar: múltiplos CTAs têm labels diferentes

### 3.4 Implementar Form Tracking
Para cada form na página:

```html
<form id="contact_form" data-form="contact_form">
  <input type="text" name="name" placeholder="Nome completo">
  <input type="email" name="email" placeholder="Email">
  <input type="tel" name="phone" placeholder="Telefone">
  <button type="submit">Enviar</button>
</form>
```

Script:

```javascript
(function() {
  document.querySelectorAll('form').forEach(form => {
    const formId = form.id || form.getAttribute('data-form') || 'unnamed_form';
    const formStart = Date.now();
    
    // Track form focus
    form.addEventListener('focus', function(e) {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
        dataLayer.push({
          event: 'form_focus',
          eventCategory: 'form',
          eventAction: 'focus',
          eventLabel: formId,
          fieldName: e.target.name,
          timestamp: new Date().toISOString(),
          sessionId: window.GA_SESSION_ID
        });
      }
    }, true);
    
    // Track form submit
    form.addEventListener('submit', function(e) {
      const submissionTime = Date.now() - formStart;
      const formData = new FormData(this);
      
      dataLayer.push({
        event: 'form_submit',
        eventCategory: 'form',
        eventAction: 'submit',
        eventLabel: formId,
        eventValue: 1,
        formFields: Array.from(formData.keys()),
        formFieldCount: formData.size,
        formSubmissionTime: submissionTime,
        leadFirstName: formData.get('name') || '',
        leadEmail: formData.get('email') || '',
        leadPhone: formData.get('phone') || '',
        timestamp: new Date().toISOString(),
        sessionId: window.GA_SESSION_ID
      });
    });
    
    // Track form abandon (page unload)
    window.addEventListener('beforeunload', function() {
      const formInputs = form.querySelectorAll('input[value], textarea[value]');
      if (formInputs.length > 0) {  // tem campos preenchidos
        dataLayer.push({
          event: 'form_abandon',
          eventCategory: 'form',
          eventAction: 'abandon',
          eventLabel: formId,
          timestamp: new Date().toISOString(),
          sessionId: window.GA_SESSION_ID
        });
      }
    });
  });
})();
```

- [ ] Adicionar script em todas as LPs com forms
- [ ] Testar: clicar em campo, verificar `form_focus` no GTM
- [ ] Testar: preencher fields, submeter, verificar `form_submit` com dados
- [ ] Testar: sair da página sem submeter, verificar `form_abandon`

### 3.5 Implementar UTM Capture
Adicionar script para capturar e armazenar UTM parameters:

```javascript
(function() {
  function getUrlParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param) || '';
  }
  
  const utmData = {
    utmSource: getUrlParam('utm_source') || 'direct',
    utmMedium: getUrlParam('utm_medium') || 'direct',
    utmCampaign: getUrlParam('utm_campaign') || '(not set)',
    utmContent: getUrlParam('utm_content') || '',
    utmTerm: getUrlParam('utm_term') || '',
    gclid: getUrlParam('gclid') || '',
    fbclid: getUrlParam('fbclid') || ''
  };
  
  // Store in sessionStorage para persistir
  sessionStorage.setItem('utm_data', JSON.stringify(utmData));
  
  // Push to dataLayer
  dataLayer.push({
    event: 'utm_capture',
    ...utmData,
    timestamp: new Date().toISOString(),
    sessionId: window.GA_SESSION_ID
  });
  
  window.UTM_DATA = utmData;
})();
```

- [ ] Adicionar em todas as LPs
- [ ] Testar com URL: `https://seusite.com?utm_source=google&utm_campaign=teste`
- [ ] Verificar no GTM Preview se UTM foi capturado

### 3.6 Implementar Device Detection
```javascript
(function() {
  function getDeviceType() {
    const ua = navigator.userAgent;
    if (/mobile|android|iphone|ipod|blackberry|iemobile|opera mini/i.test(ua)) {
      return 'mobile';
    } else if (/ipad|tablet|kindle|playbook|silk/i.test(ua)) {
      return 'tablet';
    }
    return 'desktop';
  }
  
  function getOS() {
    const ua = navigator.userAgent;
    if (/windows|win32/i.test(ua)) return 'windows';
    if (/macintosh|mac os x/i.test(ua)) return 'macos';
    if (/android/i.test(ua)) return 'android';
    if (/iphone|ios/i.test(ua)) return 'ios';
    if (/linux/i.test(ua)) return 'linux';
    return 'unknown';
  }
  
  function getBrowser() {
    const ua = navigator.userAgent;
    if (/edge|edg/i.test(ua)) return 'edge';
    if (/chrome|crios/i.test(ua)) return 'chrome';
    if (/safari/i.test(ua) && !/chrome/i.test(ua)) return 'safari';
    if (/firefox|fxios/i.test(ua)) return 'firefox';
    return 'other';
  }
  
  dataLayer.push({
    event: 'device_info',
    deviceType: getDeviceType(),
    deviceOs: getOS(),
    browserName: getBrowser(),
    screenResolution: window.innerWidth + 'x' + window.innerHeight,
    timestamp: new Date().toISOString(),
    sessionId: window.GA_SESSION_ID
  });
})();
```

- [ ] Adicionar em todas as LPs
- [ ] Testar em desktop: verificar device_type = 'desktop'
- [ ] Testar em mobile: verificar device_type = 'mobile'

### 3.7 Validação no GTM Preview
- [ ] Abrir GTM Preview Mode
- [ ] Abrir LP em nova aba
- [ ] No Preview, verificar que `sessionId` está em todos os eventos
- [ ] Fazer ações e verificar eventos correspondentes:
  - [ ] Page load → `page_view`
  - [ ] Scroll 25% → `scroll_depth` com label "25_percent"
  - [ ] Click CTA → `cta_click`
  - [ ] Form focus → `form_focus`
  - [ ] Form submit → `form_submit` com dados
  - [ ] Device info → `device_info`
- [ ] Screenshot do Preview
- [ ] Fechar Preview

**Entrega Final Fase 3:** "DataLayer Validation Report.txt"

---

## FASE 4: GOOGLE SHEETS SETUP (1-2 dias)

**Objetivo:** Criar planilha padronizada com validações e dashboards.

### 4.1 Criar Spreadsheet
- [ ] Ir para sheets.google.com
- [ ] Criar nova spreadsheet: "Leads [Cliente]"
- [ ] Compartilhar com cliente (Editor), você (Owner), n8n (Editor)
- [ ] Documentar Spreadsheet ID (URL contém)

### 4.2 Criar Abas
- [ ] Aba 1: `Leads` (raw log)
- [ ] Aba 2: `Dashboard` (KPIs consolidados)
- [ ] Aba 3: `Validation Log` (erros e alertas)
- [ ] Aba 4: `Settings` (configurações e listas)

**Veja estrutura completa em:** `references/sheets-schema.md`

### 4.3 Configurar Aba "Leads"
Criar headers (linha 1):

| Col | Header | Type | Validação |
|-----|--------|------|-----------|
| A | leadId | TEXT | unique |
| B | leadFirstName | TEXT | - |
| C | leadEmail | EMAIL | valid email + unique |
| D | leadPhone | TEXT | valid phone + unique |
| E | company | TEXT | - |
| F | utmSource | TEXT | enum |
| G | utmCampaign | TEXT | - |
| H | engagementScore | NUMBER | 0-100 |
| I | heatScore | NUMBER | 0-100 |
| J | isDuplicate | CHECKBOX | formula |
| K | isFakeLead | CHECKBOX | formula |
| L | isBot | CHECKBOX | formula |
| M | crmType | TEXT | kommo/pipedrive/hubspot |
| N | crmSyncStatus | TEXT | pending/received/error |
| O | crmLeadId | TEXT | - |
| P | scrollDepth | NUMBER | 0-100 |
| Q | timeOnPage | NUMBER | segundos |
| R | formSubmissionTime | NUMBER | millisegundos |
| S | sessionId | TEXT | unique |
| T | pageUrl | URL | - |
| U | pageTitle | TEXT | - |
| V | deviceType | TEXT | desktop/mobile/tablet |
| W | deviceOs | TEXT | - |
| X | browserName | TEXT | - |
| Y | screenResolution | TEXT | - |
| Z | ipAddress | TEXT | - |
| AA | geoCountry | TEXT | - |
| AB | geoCity | TEXT | - |
| AC | createdAt | DATETIME | auto GTM |
| AD | syncedAt | DATETIME | auto n8n |
| AE | notes | TEXT | - |

- [ ] Criar header row
- [ ] Formatar header (negrito, background cor)
- [ ] Data Validation para colunas enum (F, M, N, V)

### 4.4 Implementar Fórmulas de Validação
Em colunas J, K, L, adicionar fórmulas:

**Coluna J (isDuplicate):**
```
=OR(
  COUNTIF($C$2:C1, C2) > 0,
  COUNTIF($D$2:D1, D2) > 0
)
```

**Coluna K (isFakeLead):**
```
=IF(OR(
  ISNUMBER(SEARCH("test", C2)),
  ISNUMBER(SEARCH("admin", C2)),
  AND(R2 < 3000, P2 = 0)
), TRUE, FALSE)
```

**Coluna L (isBot):**
```
=IF(OR(
  ISNUMBER(SEARCH("bot", X2)),
  AND(R2 < 1000, Y2 <> "")
), TRUE, FALSE)
```

- [ ] Implementar cada fórmula
- [ ] Testar com dados de exemplo
- [ ] Verificar que fórmulas funcionam

### 4.5 Criar Dashboard (Aba "Dashboard")
Criar KPIs consolidados:

**Seção 1: Métricas de Volume**
- [ ] Total de Leads: `=COUNTA(Leads!A2:A1000)`
- [ ] Leads Últimos 7 dias: `=COUNTIFS(Leads!AC2:AC1000, ">="&TODAY()-7)`
- [ ] Taxa de Conversão: `=[leads com form_submit] / [total]`

**Seção 2: Qualidade**
- [ ] Duplicados: `=COUNTIF(Leads!J2:J1000, TRUE)`
- [ ] Fake Leads: `=COUNTIF(Leads!K2:K1000, TRUE)`
- [ ] Bots: `=COUNTIF(Leads!L2:L1000, TRUE)`

**Seção 3: Engagement**
- [ ] Engagement Score Médio: `=AVERAGEIF(Leads!H2:H1000, ">0", Leads!H2:H1000)`
- [ ] Heat Score Médio: `=AVERAGEIF(Leads!I2:I1000, ">0", Leads!I2:I1000)`

**Seção 4: CRM Sync**
- [ ] Sincronizados: `=COUNTIF(Leads!N2:N1000, "received")`
- [ ] Taxa de Sync: `=[sincronizados] / [total]`
- [ ] Erros: `=COUNTIF(Leads!N2:N1000, "error")`

**Seção 5: Attribution**
- [ ] Top Sources: `=QUERY(Leads!A:G, "SELECT F, COUNT(A) WHERE A <> '' GROUP BY F ORDER BY COUNT(A) DESC LIMIT 10")`
- [ ] Top Campaigns: `=QUERY(Leads!A:G, "SELECT G, COUNT(A) WHERE A <> '' GROUP BY G ORDER BY COUNT(A) DESC LIMIT 10")`

- [ ] Criar layout de dashboard
- [ ] Adicionar títulos e seções
- [ ] Formatar com cores e ícones
- [ ] Testar com dados de exemplo

### 4.6 Criar Aba "Validation Log"
Headers:
| validationId | leadId | validationType | reason | severity | status | createdAt |

- [ ] Criar headers
- [ ] Data Validation para severity (low/medium/high/critical)
- [ ] Data Validation para status (flagged/blocked/allowed)
- [ ] Conditional Formatting: critical = vermelho

### 4.7 Criar Aba "Settings"
Adicionar listas de referência:

**Temporary Email Domains:**
```
guerrillamail.com
tempmail.com
10minutemail.com
mailinator.com
```

**Generic Patterns:**
```
test@
admin@
demo@
noreply@
```

- [ ] Criar listas
- [ ] Documentar
- [ ] Usar em fórmulas (referência Settings!A:A)

**Entrega Final Fase 4:** Spreadsheet link + screenshot do Dashboard

---

## FASE 5: N8N AUTOMATION (2-3 dias)

**Objetivo:** Criar workflow de automação para validação, deduplicação e integração com CRM.

### 5.1 Setup N8N
- [ ] Ir para n8n.io e criar conta (ou usar instância existente)
- [ ] Criar novo workflow
- [ ] Nome: "[Cliente] - Lead Validation & CRM Sync"
- [ ] Documentar URL do workflow

### 5.2 Criar Webhook de Entrada
- [ ] Adicionar node: **Webhook**
- [ ] Método: POST
- [ ] Path: `/lead-validation-[cliente]`
- [ ] Auth: Basic (username/password)
- [ ] Copiar URL completa do webhook (será usado no GTM)

### 5.3 Validação de Lead
- [ ] Adicionar node: **Code** (validação básica)
- [ ] Implementar:
  - Email regex validation
  - Phone validation
  - Detectar fake leads (test@, admin@, etc)
- [ ] Output: { valid: true/false, reason: "..." }

### 5.4 Verificar Duplicação
- [ ] Adicionar node: **Google Sheets** (query check duplicates)
- [ ] Query: SELECT email, phone FROM Leads WHERE email = {leadEmail}
- [ ] Verificar se existe
- [ ] Output: isDuplicate: true/false

### 5.5 Integração com CRM
Criar branches para cada CRM:

**Se Kommo:**
- [ ] Node: **HTTP Request**
- [ ] Method: POST
- [ ] URL: `https://[kommo-api].kommo.com/api/v4/leads`
- [ ] Headers: Authorization, Content-Type
- [ ] Body: Mapear campos (name, email, phone, customFields)

**Se Pipedrive:**
- [ ] Node: **HTTP Request**
- [ ] Method: POST
- [ ] URL: `https://api.pipedrive.com/v1/persons`
- [ ] Headers: Authorization
- [ ] Body: Mapear campos

**Se HubSpot:**
- [ ] Node: **HTTP Request**
- [ ] Method: POST
- [ ] URL: `https://api.hubapi.com/crm/v3/objects/contacts`
- [ ] Headers: Authorization
- [ ] Body: Mapear fields

- [ ] Implementar para cada CRM
- [ ] Testar com webhook payload de exemplo

### 5.6 Armazenar em Google Sheets
- [ ] Adicionar node: **Google Sheets**
- [ ] Operation: Append
- [ ] Range: `Leads!A:AE`
- [ ] Mapear colunas:
  - A ← leadId
  - B ← leadFirstName
  - C ← leadEmail
  - D ← leadPhone
  - ... (veja sheets-schema.md para mapping completo)

### 5.7 Alertas de Erro
- [ ] Se validação falha → **Send Email** com motivo
- [ ] Se CRM API error → **Send Email** alert
- [ ] Se duplicado → **Send Email** notificação
- [ ] Email para: gestor@cliente.com

### 5.8 Response Nodes
- [ ] Se sucesso → HTTP Response 200 OK
- [ ] Se erro → HTTP Response 400 Bad Request

**Veja workflow completo em:** `references/n8n-workflow.json`

- [ ] Implement todos os nodes
- [ ] Testar com payload de exemplo (curl ou Postman)
- [ ] Verificar que lead aparece em Sheets
- [ ] Verificar que lead chega no CRM (se integrado)
- [ ] Documentar webhook URL (usará no GTM)

**Entrega Final Fase 5:** n8n Workflow URL + webhook URL + test payload

---

## FASE 6: CRM INTEGRATION (1-2 dias)

**Objetivo:** Integrar com CRM do cliente e validar sincronização.

### 6.1 Mapear Campos do CRM
Para o CRM específico (Kommo, Pipedrive, HubSpot):
- [ ] Listar campos disponíveis no CRM
- [ ] Criar mapa de campos GTM → CRM:

| GTM Field | CRM Field | Type | Required |
|-----------|-----------|------|----------|
| leadFirstName | first_name | text | yes |
| leadEmail | email | email | yes |
| leadPhone | phone | phone | yes |
| leadScore | custom_field_1 | number | no |
| ... | ... | ... | ... |

### 6.2 Criar API Integration no CRM
**Para Kommo:**
- [ ] Settings → Integrations → New API
- [ ] Gerar access token
- [ ] Documentar API URL, token
- [ ] Testar API com curl

**Para Pipedrive:**
- [ ] Settings → Custom Fields → note fields para custom data
- [ ] API → Settings → Get API token
- [ ] Documentar token

**Para HubSpot:**
- [ ] Settings → Integrations → Create private app
- [ ] Gerar API key
- [ ] Documentar key

- [ ] Testar integração com curl/Postman
- [ ] Criar lead de teste no CRM
- [ ] Verificar que campos foram preenchidos corretamente

### 6.3 Configurar n8n para CRM
- [ ] Editar workflow n8n
- [ ] Atualizar credenciais (API key, token)
- [ ] Atualizar body payload com mapa de campos
- [ ] Teste end-to-end

### 6.4 Validar Sincronização
- [ ] Submeter form em LP de teste
- [ ] Verificar que lead apareceu no CRM dentro de 30s
- [ ] Verificar que status está correto
- [ ] Verificar que campos foram mapeados corretamente

**Test Cases:**
- [ ] Lead válido → sincroniza
- [ ] Lead duplicado → não sincroniza
- [ ] Fake lead → não sincroniza
- [ ] Lead sem CRM → alerta gestor
- [ ] API error → retry + alerta

- [ ] Executar todos test cases
- [ ] Documentar resultados

**Entrega Final Fase 6:** "CRM Integration Validation Report.txt"

---

## FASE 7: QA & TESTING (2-3 dias)

**Objetivo:** Testar sistema end-to-end e documentar qualidade.

### 7.1 Smoke Tests
Executar em cada LP:

| Test Case | Steps | Expected | Pass/Fail |
|-----------|-------|----------|-----------|
| Load LP | Abrir URL | Sem erros JS | ✓ |
| GTM Loaded | Ver console | GTM connected | ✓ |
| Session ID | sessionStorage.getItem('ga_session_id') | UUID | ✓ |
| Scroll tracking | Scroll para 50% | Evento dispara | ✓ |
| CTA click | Clicar botão principal | Evento dispara | ✓ |
| Form submit | Preencher + enviar | Dados em Sheets + CRM | ✓ |
| Fake lead | test@test.com + form | Não envia para CRM | ✓ |
| Duplicate | 2º submit mesmo email | Marca isDuplicate | ✓ |

- [ ] Executar todos testes
- [ ] Documentar pass/fail

### 7.2 Cross-Browser Testing
- [ ] Chrome (desktop)
- [ ] Safari (desktop)
- [ ] Firefox (desktop)
- [ ] Chrome (mobile)
- [ ] Safari (mobile)

Para cada:
- [ ] Verificar que eventos disparam
- [ ] Verificar que dados são corretos
- [ ] Verificar que form submit funciona

### 7.3 Mobile Testing
- [ ] Testar em iPhone 12
- [ ] Testar em Android (Samsung S20)
- [ ] Verificar responsividade
- [ ] Verificar que eventos registram device_type = 'mobile'
- [ ] Verificar que form é usável

### 7.4 Performance Testing
- [ ] Page Load Time (deve ser < 3s)
- [ ] GTM Overhead (deve ser < 500ms)
- [ ] Core Web Vitals (LCP, FID, CLS)
- [ ] Lighthouse score

Usar: PageSpeed Insights, GTmetrix, Lighthouse

- [ ] Medir metrics
- [ ] Documentar
- [ ] Se > 3s, otimizar (defer scripts, lazy load images, etc)

### 7.5 Error Handling
**Test Cases:**
- [ ] CRM API down → retry logic + alerta
- [ ] Sheets API error → queue local + retry
- [ ] Offline → queue local + send quando online
- [ ] Network timeout → comportamento gracioso

- [ ] Simular cada cenário
- [ ] Verificar comportamento

### 7.6 Data Accuracy
- [ ] Submeter 10 leads válidos
- [ ] Verificar todos aparecem em Sheets
- [ ] Verificar todos em CRM
- [ ] Verificar que campos estão corretos
- [ ] Verificar que validações funcionam

- [ ] Executar testes
- [ ] Documentar accuracy %

**Entrega Final Fase 7:** "QA Testing Report.xlsx" com resultados detalhados

---

## FASE 8: DOCUMENTAÇÃO (1 dia)

**Objetivo:** Documentar sistema para futuras manutenções.

### 8.1 Documentos Obrigatórios
- [ ] **GTM Setup Guide** (como usar GTM para este cliente)
  - GTM Container ID
  - Como criar novo evento
  - Como criar novo trigger
  - Como adicionar nova tag
  - Troubleshooting comum

- [ ] **Event Mapping Dictionary**
  - Cada evento + quando dispara + variáveis
  - Formato: tabela ou JSON

- [ ] **DataLayer Reference**
  - Estrutura completa do dataLayer
  - Exemplos de cada tipo de evento
  - Campos obrigatórios vs opcionais

- [ ] **Sheets Documentation**
  - Estrutura da planilha
  - Significado de cada coluna
  - Como ler dashboard
  - Como adicionar nova métrica

- [ ] **n8n Workflow Guide**
  - Nodes principais
  - Como adicionar validação
  - Como integrar novo CRM
  - Troubleshooting

- [ ] **CRM Integration Map**
  - Campos GTM → CRM mapping
  - API endpoints
  - Autenticação
  - Rate limits

- [ ] **Troubleshooting Guide**
  - Problema: dados não chegam em Sheets
  - Problema: lead duplicado aparece
  - Problema: CRM recebe erro
  - Problema: evento não dispara
  - (veja ETAPA 10 do SKILL.md para mais)

- [ ] **SOP - Standard Operating Procedure**
  - Checklist semanal
  - Checklist mensal
  - Monitoramento diário
  - Contatos de suporte

- [ ] **Arquitetura Diagram**
  - Diagrama visual: LP → GTM → Sheets → n8n → CRM
  - Componentes principais
  - Fluxo de dados

### 8.2 Criar Knowledge Base
- [ ] Criar pasta no Drive: "[Cliente] - Tracking Documentation"
- [ ] Organizar documentos:
  - Setup/
  - Guides/
  - Troubleshooting/
  - References/
- [ ] Compartilhar com cliente (read-only)

### 8.3 Vídeos Opcionais
- [ ] Screencast: Como ler dashboard
- [ ] Screencast: Como debug de evento no GTM
- [ ] Screencast: Como adicionar novo CTA
- [ ] Screencast: Como resolver erro comum

- [ ] Gravar vídeos (Loom)
- [ ] Adicionar à Knowledge Base

**Entrega Final Fase 8:** Pasta de documentação completa + link compartilhado

---

## FASE 9: TREINAMENTO & LAUNCH (1 dia)

**Objetivo:** Treinar cliente e fazer go-live.

### 9.1 Agendas de Reunião
- [ ] **Reunião 1: Dashboard Deep Dive** (1h)
  - Como ler as métricas
  - O que significam engagementScore e heatScore
  - Como identificar problemas
  - Próximos passos

- [ ] **Reunião 2: Troubleshooting 101** (1h)
  - Principais erros e soluções
  - Como abrir GTM Preview
  - Como verificar eventos no console
  - Quando escalar para você

- [ ] **Reunião 3: Go-Live Checklist** (30min)
  - Última validação
  - Monitoramento nas primeiras 24h
  - Processos de alerta
  - SLA de suporte

### 9.2 Go-Live Checklist
- [ ] ✅ GTM instalado em todas as LPs
- [ ] ✅ Eventos funcionando (validado em Preview)
- [ ] ✅ Sheets recebendo dados
- [ ] ✅ CRM sincronizando leads
- [ ] ✅ Validações funcionando (fake, duplicado)
- [ ] ✅ Dashboard atualizado
- [ ] ✅ Documentação pronta
- [ ] ✅ Gestor treinado
- [ ] ✅ Suporte ativo (Slack, email, whatsapp)

### 9.3 Monitoramento das Primeiras 24h
- [ ] Manter-se disponível
- [ ] Monitorar dashboard a cada 2 horas
- [ ] Responder rapidamente a erros
- [ ] Otimizar se houver problemas
- [ ] Log de todas as ações

### 9.4 Handoff
- [ ] Entregar tudo documentado
- [ ] Confirmar que cliente consegue usar
- [ ] Oferecer suporte 1-2 semanas após launch
- [ ] Agendar check-in semanal (primeiro mês)

**Entrega Final Fase 9:** "Go-Live Confirmed" + contatos de suporte + próximas datas

---

## PRÓXIMAS FASES (Após Launch)

### Fase 10: Monitoramento Contínuo
- [ ] Dashboard diário
- [ ] Alertas automáticos
- [ ] Relatório semanal
- [ ] Otimizações baseadas em dados

### Fase 11: Evolução
- [ ] ML para lead scoring
- [ ] Anomaly detection
- [ ] Attribution modeling
- [ ] Integração com Google Ads

---

## RECURSOS ÚTEIS

### Links
- [Google Tag Manager](https://tagmanager.google.com)
- [n8n](https://n8n.io)
- [Google Sheets](https://sheets.google.com)
- [Google Analytics 4](https://analytics.google.com)
- [GTM Preview Mode](https://support.google.com/tagmanager/answer/6107056)

### Ferramentas de Teste
- Postman (testar APIs)
- curl (webhook testing)
- Chrome DevTools (debug)
- GTM Preview (validar eventos)
- Lighthouse (performance)

### Checklists Rápidas
Use este checklist resumido durante implementação:

```
FASE 2: [ ] GTM OK [ ] Variables OK [ ] Triggers OK [ ] Testing OK
FASE 3: [ ] SessionID OK [ ] Scroll OK [ ] Clicks OK [ ] Forms OK [ ] UTMs OK
FASE 4: [ ] Sheets OK [ ] Headers OK [ ] Validations OK [ ] Dashboard OK
FASE 5: [ ] n8n OK [ ] Webhook OK [ ] CRM OK [ ] Testing OK
FASE 6: [ ] CRM Integration OK [ ] Sync OK [ ] Fields OK
FASE 7: [ ] Smoke Tests OK [ ] Mobile OK [ ] Performance OK [ ] Data OK
FASE 8: [ ] Docs OK [ ] Guides OK [ ] Training OK
FASE 9: [ ] Go-Live OK [ ] 24h Monitoring OK [ ] Handoff OK
```

---

**Última atualização:** 2024-01-15
**Responsável:** Equipe de Tracking
**Versão:** 1.0.0
