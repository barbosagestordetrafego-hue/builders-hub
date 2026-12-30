
> ← [[designer-criar-lp|Skill: designer-criar-lp]] · [[Skills/03-Designer/README|03-Designer]] · [[HOME]]

# Tracking Checklist — Snippets Prontos

## 1. Meta Pixel (PRIMEIRO no `<head>`)

```html
<script>
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', 'PIXEL_ID_AQUI');
fbq('track', 'PageView');
</script>
<noscript><img height="1" width="1" style="display:none"
  src="https://www.facebook.com/tr?id=PIXEL_ID_AQUI&ev=PageView&noscript=1"/></noscript>
```

## 2. GA4 + Google Ads

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-XXXXXXXXXX');
gtag('config', 'AW-XXXXXXXXX');
</script>
```

## 3. Microsoft Clarity

```html
<script>
(function(c,l,a,r,i,t,y){
  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "CLARITY_ID");
</script>
```

## 4. Meta CAPI Serverless (`api/track.js`)

```javascript
export default async function handler(req, res) {
  const allowedOrigins = ['https://lp.cliente.com.br', 'https://lp-cliente.vercel.app'];
  const origin = req.headers.origin;
  if (allowedOrigins.includes(origin)) res.setHeader('Access-Control-Allow-Origin', origin);
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const PIXEL_ID = 'PIXEL_ID_AQUI';
  const TOKEN = process.env.META_API_TOKEN;
  if (!TOKEN) return res.status(500).json({ error: 'Token not configured' });

  const { event_name, event_id, event_time, event_source_url, user_agent, fbc, fbp, custom_data } = req.body;
  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim();

  const payload = {
    data: [{
      event_name,
      event_id,
      event_time: event_time || Math.floor(Date.now() / 1000),
      event_source_url,
      action_source: 'website',
      user_data: {
        client_ip_address: ip,
        client_user_agent: user_agent,
        ...(fbc && { fbc }),
        ...(fbp && { fbp })
      },
      ...(custom_data && { custom_data })
    }]
  };

  try {
    const response = await fetch(
      `https://graph.facebook.com/v18.0/${PIXEL_ID}/events?access_token=${TOKEN}`,
      { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }
    );
    const result = await response.json();
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
```

## 5. Eventos no `app.js`

```javascript
// Helper para Event ID compartilhado
function generateEventId() {
  return 'eid_' + Date.now() + '_' + Math.random().toString(36).substring(2, 10);
}

// Helper CAPI
function sendServerEvent(eventName, eventId, customData = {}) {
  fetch('/api/track', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      event_name: eventName,
      event_id: eventId,
      event_source_url: window.location.href,
      user_agent: navigator.userAgent,
      fbc: getCookie('_fbc'),
      fbp: getCookie('_fbp'),
      custom_data: customData
    })
  }).catch(() => {});
}

// ViewContent em 50% do scroll
let viewContentFired = false;
window.addEventListener('scroll', () => {
  const pct = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
  if (pct >= 50 && !viewContentFired) {
    viewContentFired = true;
    const eid = generateEventId();
    fbq('track', 'ViewContent', { content_name: 'NomeProduto' }, { eventID: eid });
    sendServerEvent('ViewContent', eid, { content_name: 'NomeProduto' });
    gtag('event', 'view_content', { content_name: 'NomeProduto' });
  }
});

// Lead quando seção #oferta entra no viewport
const ofertaEl = document.getElementById('oferta');
let leadFired = false;
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting && !leadFired) {
      leadFired = true;
      const eid = generateEventId();
      fbq('track', 'Lead', {}, { eventID: eid });
      sendServerEvent('Lead', eid);
      gtag('event', 'generate_lead');
    }
  });
}, { threshold: 0.5 });
if (ofertaEl) observer.observe(ofertaEl);

// AddToCart em todo botão de checkout
document.querySelectorAll('[data-cta]').forEach(btn => {
  btn.addEventListener('click', () => {
    const section = btn.dataset.cta;
    const eid = generateEventId();
    fbq('track', 'AddToCart', {
      content_name: 'NomeProduto',
      value: 497,
      currency: 'BRL'
    }, { eventID: eid });
    sendServerEvent('AddToCart', eid, {
      content_name: 'NomeProduto',
      value: 497,
      currency: 'BRL'
    });
    gtag('event', 'add_to_cart', {
      currency: 'BRL',
      value: 497,
      cta_section: section
    });
    if (window.clarity) clarity('event', 'cta_clicked', { section });
  });
});

// Scroll depth 25/50/75/90
const scrollMarks = [25, 50, 75, 90];
const firedMarks = new Set();
window.addEventListener('scroll', () => {
  const pct = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
  scrollMarks.forEach(m => {
    if (pct >= m && !firedMarks.has(m)) {
      firedMarks.add(m);
      gtag('event', 'scroll_depth', { percent: m });
    }
  });
});

// Time on page 30/60/120
[30, 60, 120].forEach(s => {
  setTimeout(() => gtag('event', 'time_on_page', { seconds: s }), s * 1000);
});

// Helper cookie
function getCookie(name) {
  const v = document.cookie.match('(^|;)\\s*' + name + '\\s*=\\s*([^;]+)');
  return v ? v.pop() : '';
}
```

## 6. UTM Passthrough (Hotmart format)

```javascript
(function() {
  const STORAGE_KEY = 'lp_utms';
  const params = new URLSearchParams(window.location.search);
  const utmKeys = ['utm_source','utm_medium','utm_campaign','utm_content','utm_term'];

  // Captura UTMs e persiste
  const utms = {};
  utmKeys.forEach(k => { if (params.get(k)) utms[k] = params.get(k); });
  if (Object.keys(utms).length) sessionStorage.setItem(STORAGE_KEY, JSON.stringify(utms));

  // Captura fbclid → cookie _fbc no formato Meta
  const fbclid = params.get('fbclid');
  if (fbclid) {
    const fbc = `fb.1.${Date.now()}.${fbclid}`;
    document.cookie = `_fbc=${fbc}; path=/; max-age=${60*60*24*90}; SameSite=Lax`;
  }

  // Injeta UTMs em links de checkout
  function applyToLinks() {
    const stored = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '{}');
    const fbcCookie = document.cookie.match(/_fbc=([^;]+)/);
    const sck = utmKeys.map(k => stored[k] || '').join('|');

    document.querySelectorAll('a[href*="hotmart.com"], a[href*="kiwify"], a[href*="eduzz"]').forEach(a => {
      const url = new URL(a.href);
      if (sck && sck !== '||||') url.searchParams.set('sck', sck);
      if (fbcCookie) url.searchParams.set('xcod', fbcCookie[1]);
      a.href = url.toString();
    });
  }
  applyToLinks();
  document.addEventListener('DOMContentLoaded', applyToLinks);
})();
```

## Validação Final

- [ ] Pixel Helper mostra PageView + ViewContent + Lead + AddToCart
- [ ] Events Manager mostra eventos browser E server (deduplicação ativa)
- [ ] GA4 DebugView mostra todos os eventos
- [ ] Clarity tem gravação em <5min
- [ ] Click em CTA com ?fbclid=test123 → URL final tem xcod=fb.1.xxx.test123
