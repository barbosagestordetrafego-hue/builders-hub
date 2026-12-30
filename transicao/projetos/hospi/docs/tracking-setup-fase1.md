# Tracking Fase 1 — hospi.com.br (LP atual, sem reconstrução)

**Criado:** 19/08/2026
**Contas reais:**
- GTM: `GTM-KR9X33VC`
- GA4: `G-HL9E1K7060`
- Meta Pixel: `7809858645749436`
- Meta CAPI Token: **guardado em `../.env`** (`META_CAPI_TOKEN`) — nunca colar em GTM, HTML ou qualquer script client-side. Só uso server-side (n8n).

**Escopo desta fase:** instrumentar só o essencial na LP atual (WhatsApp click + baseline de page view), sem tocar no HTML além de instalar o snippet base do GTM. Zero dependência da reconstrução da LP. Ver `../CLAUDE.md` e `../mission-control/apostas-vivas.md` para o contexto da decisão TOC de 06/08 — isso não substitui a aposta "Meta rodando sozinho via formulário instantâneo", é complementar (mede o canal WhatsApp, que o formulário instantâneo não cobre).

---

## Pré-requisito único: instalar o snippet base do GTM no site

Quem tem acesso ao código de hospi.com.br (Henrique Júnior, segundo a KB) precisa colar isto — nada além disso muda no site:

**No `<head>`, o mais alto possível:**
```html
<!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-KR9X33VC');</script>
<!-- End Google Tag Manager -->
```

**Logo após a tag `<body>`:**
```html
<!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-KR9X33VC"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->
```

Tudo o resto (Pixel, GA4, eventos) é configurado dentro do próprio GTM-KR9X33VC — não precisa de mais nenhum deploy no site depois disso.

---

## Configuração dentro do GTM-KR9X33VC

### 1. Variáveis (Variables > New)

| Nome | Tipo | Configuração |
|---|---|---|
| `Click URL` | Variável integrada | Ativar em Variables > Configure > Clicks > Click URL |
| `Click Text` | Variável integrada | Ativar em Variables > Configure > Clicks > Click Text |
| `JS - Event ID` | Variável JavaScript personalizada | Ver código abaixo — gera um ID único por clique, usado para deduplicar Pixel × CAPI quando a Fase 2 (server-side) entrar |

Código da `JS - Event ID`:
```javascript
function() {
  return 'wa_' + Date.now() + '_' + Math.random().toString(36).substring(2, 10);
}
```

### 2. Trigger — Clique no WhatsApp

`Triggers > New`
- **Nome:** `Click - WhatsApp`
- **Tipo:** Click - Just Links
- **Condição de disparo:** Some Link Clicks
- **Filtro:** `Click URL` **contains** `wa.me` **OR** `Click URL` **contains** `api.whatsapp.com`
- Ativar "Wait for Tags" (curto, 2000ms) se quiser garantir que o Pixel/GA4 disparem antes do redirecionamento — nesse caso, em navegação por link normal o navegador já espera o clique, mas em alguns temas isso é feito via JS custom; se o clique não disparar a tag, avisa que precisa ativar isso.

### 3. Tags

**Tag 1 — GA4 Configuration**
- Tipo: Google Tag (GA4 Configuration)
- Measurement ID: `G-HL9E1K7060`
- Trigger: All Pages
- Em GA4 (admin da propriedade, fora do GTM): ativar **Enhanced Measurement** → isso já cobre `scroll_25/50/75/90` automaticamente, sem precisar configurar trigger de scroll no GTM.

**Tag 2 — GA4 Event: whatsapp_click**
- Tipo: Google Tag (GA4 Event)
- Configuration Tag: referencia a Tag 1
- Event Name: `whatsapp_click`
- Parâmetros do evento:
  - `link_url` = `{{Click URL}}`
  - `link_text` = `{{Click Text}}`
  - `event_id` = `{{JS - Event ID}}`
- Trigger: `Click - WhatsApp`
- **No GA4 admin:** marcar `whatsapp_click` como conversão (Admin > Eventos > Marcar como conversão)

**Tag 3 — Meta Pixel Base Code**
- Tipo: Custom HTML
- Trigger: All Pages (Consent Mode / Initialization, se usarem)
```html
<script>
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '7809858645749436');
fbq('track', 'PageView');
</script>
```

**Tag 4 — Meta Pixel Event: Contact (clique WhatsApp)**
- Tipo: Custom HTML
- Trigger: `Click - WhatsApp`
- Prioridade: disparar **depois** da Tag 3 (Tag Sequencing: "Fire after Meta Pixel Base Code")
```html
<script>
fbq('track', 'Contact', {
  content_name: '{{Click Text}}'
}, {eventID: '{{JS - Event ID}}'});
</script>
```
O `eventID` aqui é o mesmo valor que a Fase 2 (CAPI server-side) vai reusar — é o que permite ao Meta deduplicar o evento de navegador com o evento server-side e não contar o mesmo clique 2x.

---

## Depois de publicar (checklist de validação)

- [ ] Testar no modo Preview do GTM: clicar em qualquer link `wa.me` da LP e confirmar que `whatsapp_click` (GA4) e `Contact` (Pixel) disparam
- [ ] Confirmar no Meta Events Manager (aba Test Events) que o evento `Contact` chega com o Pixel `7809858645749436`
- [ ] Confirmar no GA4 DebugView que `whatsapp_click` chega com `link_url` e `link_text` preenchidos
- [ ] Marcar `whatsapp_click` como conversão no GA4
- [ ] Publicar o container GTM-KR9X33VC (Submit > Publish)

## Fora de escopo desta fase (fica para Fase 2 — LP nova)

- CAPI server-side (precisa de um endpoint que segure o `META_CAPI_TOKEN` — proposta: webhook n8n que recebe `event_id` + dados do clique via `fetch()` do Custom HTML e chama a Graph API do lado do servidor). **Não construir isso ainda sem validar com o Vitor** — é infraestrutura nova rodando no n8n de produção do squad.
- `cta_click` em botões que não são `wa.me` — depende das classes CSS da LP nova, que ainda não existe
- Formulário / CRM Biodata — a LP atual não tem formulário; isso é tema de quando a LP nova entrar
