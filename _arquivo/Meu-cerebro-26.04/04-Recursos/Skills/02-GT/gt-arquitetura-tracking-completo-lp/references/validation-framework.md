
> ← [[gt-arquitetura-tracking-completo-lp|Skill: gt-arquitetura-tracking-completo-lp]] · [[Skills/02-GT/README|02-GT]] · [[HOME]]

# Validação de Conversão — Framework Completo

## Fluxo de Validação em n8n

```
Lead Recebido (webhook GTM)
    ↓
[1. Validação Básica]
    ├─ Email válido?
    ├─ Telefone válido?
    ├─ Campos obrigatórios preenchidos?
    └─ Tamanho de dados apropriado?
    ↓
[2. Deduplicação]
    ├─ Email já existe em Sheets?
    ├─ Telefone já existe em Sheets?
    └─ Combinação já existe?
    ↓
[3. Fake Lead Detection]
    ├─ É email temporário?
    ├─ Padrão de preenchimento suspeito?
    └─ Velocidade de submissão anormal?
    ↓
[4. Bot Detection]
    ├─ User agent suspeito?
    ├─ IP em lista de data center?
    └─ Múltiplos submits muito rápido?
    ↓
[5. CRM Validation]
    ├─ CRM existe para cliente?
    ├─ Lead foi recebido?
    └─ Houve erro na integração?
    ↓
[Status Final]
    ├─ VÁLIDO → marca como "validated"
    ├─ DUPLICADO → marca e não envia
    ├─ FAKE → marca e alerta
    ├─ BOT → descarta
    └─ CRM_ERROR → retry automático
```

---

## 1. Validação Básica

### Email Validation

```javascript
// Regex completo para email
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateEmail(email) {
  if (!email) return { valid: false, reason: 'empty' };
  if (email.length > 254) return { valid: false, reason: 'too_long' };
  if (!emailRegex.test(email)) return { valid: false, reason: 'invalid_format' };
  
  // Verificar domínio
  const domain = email.split('@')[1].toLowerCase();
  if (isTemporaryEmailDomain(domain)) return { valid: false, reason: 'temporary_email' };
  
  return { valid: true };
}

function isTemporaryEmailDomain(domain) {
  const tempDomains = [
    'guerrillamail.com',
    'tempmail.com',
    'throwaway.email',
    '10minutemail.com',
    'mailinator.com',
    'maildrop.cc',
    'trashmail.com',
    'yopmail.com',
    'sharklasers.com',
    'grr.la',
    'testing.com',
    'test.com'
  ];
  return tempDomains.includes(domain);
}
```

### Telefone Validation

```javascript
// Validar telefone por país
function validatePhone(phone, country = 'BR') {
  if (!phone) return { valid: false, reason: 'empty' };
  
  // Remover caracteres especiais
  const cleanPhone = phone.replace(/\D/g, '');
  
  const rules = {
    BR: {
      minLength: 10,
      maxLength: 11,
      pattern: /^(\d{10}|\d{11})$/,
      format: 'XX9XXXXXXXXX or XX99XXXXXXXX'
    },
    US: {
      minLength: 10,
      maxLength: 10,
      pattern: /^\d{10}$/,
      format: 'XXXXXXXXXX'
    },
    // Adicionar mais países conforme necessário
  };
  
  const rule = rules[country];
  if (!rule) return { valid: false, reason: 'unsupported_country' };
  
  if (cleanPhone.length < rule.minLength || cleanPhone.length > rule.maxLength) {
    return { valid: false, reason: 'invalid_length' };
  }
  
  if (!rule.pattern.test(cleanPhone)) {
    return { valid: false, reason: 'invalid_format' };
  }
  
  return { valid: true, formatted: cleanPhone };
}
```

---

## 2. Deduplicação

### Em Google Sheets (VLOOKUP)

```javascript
// Fórmula para detectar duplicação por email
=IF(COUNTIF($B$2:$B$1000, B2) > 1, "DUPLICATE", "NEW")

// Fórmula para detectar duplicação por telefone
=IF(COUNTIF($E$2:$E$1000, E2) > 1, "DUPLICATE", "NEW")

// Fórmula para detectar duplicação por combinação
=IF(COUNTIFS($B$2:$B$1000, B2, $E$2:$E$1000, E2) > 1, "DUPLICATE", "NEW")
```

### Em n8n

```json
{
  "nodes": [
    {
      "name": "Check Email Duplicate",
      "type": "google_sheets_lookup",
      "config": {
        "spreadsheetId": "{{$env.SHEETS_ID}}",
        "range": "Leads!B:B",
        "searchValue": "{{$json.leadEmail}}"
      }
    },
    {
      "name": "If Email Duplicate",
      "type": "if",
      "config": {
        "condition": "Email found in Sheets",
        "true_branch": "Mark as duplicate",
        "false_branch": "Continue validation"
      }
    }
  ]
}
```

---

## 3. Fake Lead Detection

### Padrões de Fake Lead

```javascript
function detectFakeLead(lead, sessionData) {
  const reasons = [];
  const score = 0;
  
  // Padrão 1: Email genérico + nome genérico
  if (isGenericEmail(lead.email) && isGenericName(lead.name)) {
    reasons.push('generic_email_and_name');
    score += 25;
  }
  
  // Padrão 2: Preenchimento muito rápido
  if (sessionData.formSubmissionTime < 3000) {
    reasons.push('very_fast_submission');
    score += 20;
  }
  
  // Padrão 3: Sem scroll antes de form
  if (sessionData.scrollDepth === 0) {
    reasons.push('no_scroll_before_form');
    score += 15;
  }
  
  // Padrão 4: Múltiplos submits do mesmo IP
  if (sessionData.ipSubmitCount > 5) {
    reasons.push('multiple_submits_same_ip');
    score += 30;
  }
  
  // Padrão 5: User agent suspeito
  if (isSuspiciousUserAgent(sessionData.userAgent)) {
    reasons.push('suspicious_user_agent');
    score += 20;
  }
  
  // Padrão 6: Telefone genérico
  if (isGenericPhone(lead.phone)) {
    reasons.push('generic_phone');
    score += 25;
  }
  
  return {
    isFake: score >= 50,
    score,
    reasons
  };
}

function isGenericEmail(email) {
  const generics = ['test@', 'admin@', 'demo@', 'contact@contact', 'info@info', 'noreply@'];
  return generics.some(g => email.toLowerCase().startsWith(g));
}

function isGenericName(name) {
  const generics = ['test', 'admin', 'demo', 'usuario', 'cliente', 'joão silva', 'maria santos'];
  return generics.includes(name.toLowerCase());
}

function isGenericPhone(phone) {
  const generics = [
    '11999999999',
    '21999999999',
    '85999999999',
    '9999999999',
    '1111111111',
    '0000000000'
  ];
  return generics.includes(phone.replace(/\D/g, ''));
}

function isSuspiciousUserAgent(ua) {
  const suspicious = ['bot', 'scraper', 'curl', 'wget', 'python', 'java(?!script)'];
  return suspicious.some(s => ua.toLowerCase().includes(s));
}
```

---

## 4. Bot Detection

### Checklist de Bot

```javascript
function detectBot(sessionData) {
  const indicators = {
    isBot: false,
    score: 0,
    reasons: []
  };
  
  // Indicador 1: User agent suspeito
  if (isBotUserAgent(sessionData.userAgent)) {
    indicators.score += 25;
    indicators.reasons.push('bot_user_agent');
  }
  
  // Indicador 2: IP em data center
  if (isDataCenterIP(sessionData.ipAddress)) {
    indicators.score += 30;
    indicators.reasons.push('datacenter_ip');
  }
  
  // Indicador 3: Navegação muito rápida (não humana)
  if (sessionData.formSubmissionTime < 1000) {
    indicators.score += 20;
    indicators.reasons.push('superhuman_speed');
  }
  
  // Indicador 4: Sem JavaScript (bot não executa JS)
  if (!sessionData.jsEnabled) {
    indicators.score += 40;
    indicators.reasons.push('javascript_disabled');
  }
  
  // Indicador 5: Sem interação com elemento (direto submit)
  if (!sessionData.hasFormInteraction) {
    indicators.score += 15;
    indicators.reasons.push('no_form_interaction');
  }
  
  // Indicador 6: Headers suspeitos
  if (hasSuspiciousHeaders(sessionData.headers)) {
    indicators.score += 25;
    indicators.reasons.push('suspicious_headers');
  }
  
  indicators.isBot = indicators.score >= 50;
  return indicators;
}

function isBotUserAgent(ua) {
  const bots = ['bot', 'crawler', 'spider', 'scraper', 'curl', 'wget', 'selenium'];
  return bots.some(bot => ua.toLowerCase().includes(bot));
}

function isDataCenterIP(ip) {
  // Usar serviço como MaxMind, IPStack ou AWS IP ranges
  const dataCenterRanges = [
    // AWS ranges
    /^52\./,
    /^54\./,
    // Google Cloud ranges
    /^34\./,
    /^35\./,
    // Outros data centers...
  ];
  return dataCenterRanges.some(range => range.test(ip));
}

function hasSuspiciousHeaders(headers) {
  const suspicious = [
    headers['user-agent'] && headers['user-agent'].includes('bot'),
    headers['referer'] && headers['referer'].includes('localhost'),
    !headers['accept-language'],
    !headers['accept-encoding']
  ];
  return suspicious.filter(Boolean).length > 2;
}
```

---

## 5. CRM Validation

### Endpoint para Validação de Recebimento

```javascript
// n8n node para validar CRM
async function validateCRMReceipt(leadId, crmType) {
  const crms = {
    kommo: validateKommoCRM,
    pipedrive: validatePipedriveCRM,
    hubspot: validateHubSpotCRM
  };
  
  const validator = crms[crmType];
  if (!validator) {
    return {
      received: false,
      error: 'unsupported_crm',
      leadId
    };
  }
  
  try {
    const result = await validator(leadId);
    return {
      received: true,
      status: result.status,
      leadId: result.leadId,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    return {
      received: false,
      error: error.message,
      leadId,
      shouldRetry: error.retryable
    };
  }
}

async function validateKommoCRM(leadId) {
  // Chamar API do Kommo
  const response = await fetch(`https://api.kommo.com/leads/${leadId}`, {
    headers: {
      'Authorization': `Bearer ${process.env.KOMMO_TOKEN}`
    }
  });
  
  if (!response.ok) throw new Error('CRM API error');
  
  const data = await response.json();
  return {
    status: data.status_id ? 'received' : 'pending',
    leadId: data.id,
    statusId: data.status_id
  };
}

async function validatePipedriveCRM(leadId) {
  // Similar para Pipedrive
  const response = await fetch(`https://api.pipedrive.com/v1/persons/${leadId}`, {
    headers: {
      'Authorization': `Bearer ${process.env.PIPEDRIVE_TOKEN}`
    }
  });
  
  if (!response.ok) throw new Error('CRM API error');
  
  const data = await response.json();
  return {
    status: data.success ? 'received' : 'pending',
    leadId: data.data.id
  };
}
```

---

## Checklist de Implementação

- [ ] Implementar validação de email com regex completo
- [ ] Implementar validação de telefone por país
- [ ] Integrar lista de emails temporários (atualizar regularmente)
- [ ] Implementar contador de submits por IP
- [ ] Implementar detecção de bot por user agent
- [ ] Integrar com serviço de IP geolocalização (MaxMind, IPStack)
- [ ] Implementar rate limiting por IP
- [ ] Criar webhook em n8n para receber e validar
- [ ] Integrar com Google Sheets para deduplicação
- [ ] Implementar retry automático com exponential backoff
- [ ] Criar alertas de fake leads para gestor
- [ ] Criar alertas de erros de CRM
- [ ] Criar dashboard de validação em Sheets
- [ ] Documentar SLA de validação (máximo X minutos)
- [ ] Teste end-to-end com fake leads
- [ ] Teste end-to-end com bot
- [ ] Teste end-to-end com lead real

---

## Fórmulas Recomendadas em Google Sheets

### Coluna: é_duplicado
```
=IF(OR(
  COUNTIF($B$2:B1, B2) > 0,
  COUNTIF($E$2:E1, E2) > 0
), "SIM", "NÃO")
```

### Coluna: é_fake_lead
```
=IF(OR(
  ISNUMBER(SEARCH("test", B2)),
  ISNUMBER(SEARCH("admin", B2)),
  AND(H2 < 3, G2 = 0)  // form < 3s E sem scroll
), "SUSPEITO", "OK")
```

### Coluna: conversão_validada
```
=IF(AND(
  C2 <> "",      // email preenchido
  E2 <> "",      // telefone preenchido
  L2 = "NÃO",    // não é duplicado
  M2 = "OK",     // não é fake
  N2 = "SYNCED"  // recebido no CRM
), "VALIDADA", "PENDENTE")
```

---

## Monitoramento de Falhas

### Alertas Automáticos (em n8n)

- **Sem eventos por 10+ minutos:** Dispara alerta (possível down do tracking)
- **Taxa de duplicação > 10%:** Alerta de padrão anormal
- **Taxa de fake > 15%:** Alerta de possível ataque bot
- **CRM sync error > 5%:** Alerta de problema de integração
- **Latência de validação > 30s:** Alerta de slowdown

### Email de Alerta

```
Assunto: ⚠️ ALERTA DE TRACKING - {{clientName}}

Tipo de Alerta: {{alertType}}
Hora: {{timestamp}}
Métrica: {{metric}}
Valor: {{value}}
Threshold: {{threshold}}

Ação Recomendada:
{{recommendation}}

Dashboard: {{dashboardUrl}}
```
