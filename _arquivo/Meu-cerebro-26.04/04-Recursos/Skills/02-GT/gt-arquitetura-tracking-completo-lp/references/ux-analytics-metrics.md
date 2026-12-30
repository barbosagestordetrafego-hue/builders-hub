
> ← [[gt-arquitetura-tracking-completo-lp|Skill: gt-arquitetura-tracking-completo-lp]] · [[Skills/02-GT/README|02-GT]] · [[HOME]]

# UX Analytics Metrics — Estratégia Completa

## 1. Core Metrics (Obrigatórios)

### 1.1 Engagement Score (0-100)

**Definição**: Score composição que mede quanto um usuário interagiu com a página antes de converter.

**Fórmula**:
```
engagementScore = 
  (scrollDepth * 0.25) +           // 25% do score
  (formInteractionPoints * 0.25) + // 25% do score
  (ctaClickCount * 10) +           // 10% por CTA click
  (timeOnPageFactor * 0.25)        // 25% baseado em tempo
```

**Cálculo Detalhado**:
- `scrollDepth`: 0-100 (% da página scrollada)
  - 0-25% = 0 pontos
  - 25-50% = 25 pontos
  - 50-75% = 50 pontos
  - 75%+ = 100 pontos

- `formInteractionPoints`: 0-25
  - Cada campo preenchido = 5 pontos (máximo 5 campos = 25)

- `ctaClickCount`: quantidade de cliques em CTA
  - Cada clique = 10 pontos (máximo 100 pontos possíveis)

- `timeOnPageFactor`: 0-25 baseado em tempo em segundos
  - < 5s = 0
  - 5-15s = 5
  - 15-30s = 10
  - 30-60s = 15
  - 60s+ = 25

**Implementação (JavaScript)**:
```javascript
function calculateEngagementScore() {
  const scrollPercent = getScrollDepth(); // 0-100
  const formInteractions = document.querySelectorAll('form input[value!=""], form textarea[value!=""]').length * 5;
  const ctaClicks = window.ctaClickCounter || 0;
  const timeSeconds = (Date.now() - window.pageStartTime) / 1000;
  const timeFactor = Math.min(25, Math.floor(timeSeconds / 60) * 25 || 0);
  
  let scrollPoints = 0;
  if (scrollPercent >= 75) scrollPoints = 100;
  else if (scrollPercent >= 50) scrollPoints = 50;
  else if (scrollPercent >= 25) scrollPoints = 25;
  
  const score = Math.min(100,
    (scrollPoints * 0.25) +
    (Math.min(formInteractions, 25) * 0.25) +
    (ctaClicks * 10) +
    (timeFactor * 0.25)
  );
  
  return Math.round(score);
}
```

### 1.2 Heat Score (0-100)

**Definição**: Score de "temperatura" ou urgência — quanto o usuário estava "quente" (pronto para converter).

**Indicadores**:
- Submissão rápida (< 15 segundos) = "muito quente"
- Acesso direto/organik (sem ads) = "mais qualificado"
- Múltiplos scroll antes de converter = "considerou opções"
- Mobile = "mais urgente"

**Fórmula**:
```
heatScore = 
  (speedFactor * 30) +              // Velocidade de submissão
  (scrollBeforeFactor * 20) +       // Scroll antes de converter
  (deviceMobileFactor * 20) +       // Se mobile
  (trafficSourceFactor * 30)        // Attribution
```

**Cálculo**:
- `speedFactor` (0-1): Como conversor em relação à média
  - Submit em < 5s = 1.0 (muito rápido, muito pronto)
  - Submit em 5-15s = 0.8
  - Submit em 15-30s = 0.5
  - Submit em 30s+ = 0.2

- `scrollBeforeFactor` (0-1): Exploração da página
  - Scroll 0-25% = 0.2 (não explorou)
  - Scroll 25-50% = 0.5 (explorou pouco)
  - Scroll 50-75% = 0.8 (explorou bem)
  - Scroll 75%+ = 1.0 (explorou tudo)

- `deviceMobileFactor`: 0 ou 1
  - Mobile = 1 (mais urgência/impulso)
  - Desktop = 0 (mais consideração)

- `trafficSourceFactor` (0-1): Intenção implícita
  - Organic search = 1.0 (procurou ativamente)
  - Paid (Google/Meta) = 0.8 (teve interesse)
  - Direct = 0.6 (conhecia)
  - Referral = 0.4 (foi indicado)

**Implementação**:
```javascript
function calculateHeatScore() {
  const formSubmitTime = window.formSubmitTime || Date.now() - window.pageStartTime;
  const scrollPercent = getScrollDepth();
  const isMobile = /mobile|android|iphone/i.test(navigator.userAgent) ? 1 : 0;
  const utmSource = window.dataLayer[0]?.utmSource || 'direct';
  
  // Speed factor
  let speedFactor;
  if (formSubmitTime < 5000) speedFactor = 1.0;
  else if (formSubmitTime < 15000) speedFactor = 0.8;
  else if (formSubmitTime < 30000) speedFactor = 0.5;
  else speedFactor = 0.2;
  
  // Scroll factor
  let scrollFactor;
  if (scrollPercent >= 75) scrollFactor = 1.0;
  else if (scrollPercent >= 50) scrollFactor = 0.8;
  else if (scrollPercent >= 25) scrollFactor = 0.5;
  else scrollFactor = 0.2;
  
  // Traffic source factor
  let trafficFactor;
  if (utmSource === 'google' && window.gclid) trafficFactor = 1.0;
  else if (utmSource === 'facebook') trafficFactor = 0.8;
  else if (utmSource === 'direct') trafficFactor = 0.6;
  else trafficFactor = 0.4;
  
  const score = Math.min(100,
    (speedFactor * 30) +
    (scrollFactor * 20) +
    (isMobile * 20) +
    (trafficFactor * 30)
  );
  
  return Math.round(score);
}
```

---

## 2. Heatmap e Session Replay

### 2.1 Implementação de Heatmap (Hotjar/Clarity)

**Setup com Microsoft Clarity** (recomendado para GA4):

```html
<script>
    (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "CLARITY_PROJECT_ID");
</script>
```

**Configuração em GTM**:
1. Criar Custom HTML Tag com script acima
2. Trigger: All Pages
3. Variáveis para rastrear:
   - sessionId (integrar com GA4)
   - userId (se logado)
   - leadId (após form submit)

**Interpretação de Heatmaps**:
- **Red zones** (muito clicadas): CTAs efetivos, elementos de interesse
- **White zones** (não clicadas): Elementos invisíveis, texto ignorado, distrações
- **Dead clicks** (clicados mas não funcionam): Bugs, má UX
- **Rage clicks** (múltiplos cliques rápidos): Frustração, elemento não-responsivo

### 2.2 Scroll Depth Map

Além do tracking numérico, visualizar em qual profundidade estão elementos críticos:

```javascript
function mapScrollDepthByElement() {
  const elements = document.querySelectorAll('[data-track-depth]');
  const map = {};
  
  elements.forEach(el => {
    const rect = el.getBoundingClientRect();
    const docHeight = document.documentElement.scrollHeight;
    const viewportHeight = window.innerHeight;
    const elementDepth = ((rect.top + viewportHeight) / docHeight) * 100;
    
    map[el.getAttribute('data-track-depth')] = {
      elementName: el.getAttribute('data-track-depth'),
      scrollPercentRequired: Math.round(Math.max(0, elementDepth)),
      inViewport: rect.top < viewportHeight && rect.bottom > 0
    };
  });
  
  window.dataLayer.push({
    event: 'element_depth_map',
    scrollDepthMap: map
  });
}

// Chamar ao carregar
mapScrollDepthByElement();
```

---

## 3. Micro-Conversions (Sinais de Interesse)

Rastrear ações pequenas que indicam interesse antes do form submit:

### 3.1 Evento: feature_exploration
```javascript
// Usuário expandiu um accordion com features
document.querySelectorAll('[data-feature]').forEach(el => {
  el.addEventListener('click', function() {
    window.dataLayer.push({
      event: 'feature_exploration',
      eventCategory: 'micro_conversion',
      eventAction: 'feature_opened',
      eventLabel: this.getAttribute('data-feature'),
      sessionId: window.GA_SESSION_ID,
      timeToInteraction: Date.now() - window.pageStartTime
    });
  });
});
```

### 3.2 Evento: pricing_viewed
```javascript
// Usuário scrollou para seção de preço
window.addEventListener('scroll', () => {
  const pricingSection = document.querySelector('[data-section="pricing"]');
  if (!pricingSection) return;
  
  const rect = pricingSection.getBoundingClientRect();
  if (rect.top < window.innerHeight && !window.pricingViewed) {
    window.pricingViewed = true;
    window.dataLayer.push({
      event: 'pricing_viewed',
      eventCategory: 'micro_conversion',
      eventAction: 'pricing_section_viewed',
      sessionId: window.GA_SESSION_ID,
      timeToView: Date.now() - window.pageStartTime
    });
  }
}, { once: true });
```

### 3.3 Evento: faq_opened
```javascript
// Usuário expandiu FAQ
document.querySelectorAll('[data-faq]').forEach(el => {
  el.addEventListener('click', function() {
    window.dataLayer.push({
      event: 'faq_opened',
      eventCategory: 'micro_conversion',
      eventAction: 'faq_expanded',
      eventLabel: this.getAttribute('data-faq'),
      sessionId: window.GA_SESSION_ID
    });
  });
});
```

### 3.4 Evento: video_played
```javascript
// Usuário clicou play em vídeo
document.querySelectorAll('video, [data-video]').forEach(el => {
  el.addEventListener('play', function() {
    window.dataLayer.push({
      event: 'video_played',
      eventCategory: 'micro_conversion',
      eventAction: 'video_started',
      eventLabel: this.id || 'video',
      sessionId: window.GA_SESSION_ID
    });
  });
});
```

### 3.5 Evento: ebook_downloaded
```javascript
// Usuário clicou download de material
document.querySelectorAll('[data-download]').forEach(el => {
  el.addEventListener('click', function(e) {
    const filename = this.getAttribute('data-download');
    window.dataLayer.push({
      event: 'ebook_downloaded',
      eventCategory: 'micro_conversion',
      eventAction: 'download_started',
      eventLabel: filename,
      sessionId: window.GA_SESSION_ID
    });
  });
});
```

---

## 4. Funnel Tracking

Rastrear cada etapa do funil desde entry até thank-you page:

```javascript
// Funnel steps
const funnelSteps = [
  { id: 1, name: 'landing_page_view', selector: 'body' },
  { id: 2, name: 'features_section_viewed', selector: '[data-section="features"]' },
  { id: 3, name: 'pricing_section_viewed', selector: '[data-section="pricing"]' },
  { id: 4, name: 'form_focused', selector: 'form' },
  { id: 5, name: 'form_submitted', selector: 'form' },
  { id: 6, name: 'thank_you_page_viewed', selector: '.thank-you-page' }
];

const completedSteps = new Set();

funnelSteps.forEach(step => {
  const element = document.querySelector(step.selector);
  if (!element) return;
  
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !completedSteps.has(step.id)) {
      completedSteps.add(step.id);
      window.dataLayer.push({
        event: 'funnel_step',
        eventCategory: 'funnel',
        eventAction: 'step_completed',
        eventLabel: step.name,
        eventValue: step.id,
        sessionId: window.GA_SESSION_ID,
        funnelStep: step.id,
        funnelStepName: step.name,
        completedStepsCount: completedSteps.size
      });
    }
  });
  
  observer.observe(element);
});
```

---

## 5. Análise em GA4

### 5.1 Relatório de Engagement

Path: Reports → User Journey → Funnel Analysis

```
Funnel:
Landing Page View
    ↓ (% that scroll to features)
Features Viewed
    ↓ (% that scroll to pricing)
Pricing Viewed
    ↓ (% that interact with form)
Form Focused
    ↓ (% that submit)
Form Submitted
    ↓ (% that reach thank you)
Thank You Page
```

### 5.2 Relatório de Micro-Conversions

Path: Reports → Engagement → Event Flow

Visualizar a jornada de cada usuário através de:
- landing_page_view
- features_exploration
- pricing_viewed
- faq_opened
- video_played
- form_focus
- form_submit
- thank_you_page

### 5.3 Segmentação por Engagement Score

Path: Explore → Segment → Create Segment

```
High Engagement:
engagementScore >= 75

Medium Engagement:
engagementScore between 40-74

Low Engagement:
engagementScore < 40
```

Analisar conversão rate por segmento.

---

## 6. Dashboard Recomendado em Data Studio

### Page 1: Engagement Overview
- Gauge: Avg Engagement Score
- Gauge: Avg Heat Score
- Line: Engagement Score over Time
- Scatter: Engagement vs Conversion

### Page 2: Micro-Conversions
- Bar: Feature Exploration Count
- Table: FAQ Top Questions
- Card: Video Play Rate
- Card: eBook Download Count

### Page 3: Funnel Analysis
- Funnel: Standard conversion funnel
- Step values: Drop-off at each step

### Page 4: Heatmap Insights (manual)
- Table: Dead clicks by element
- Table: Rage clicks by element
- Overlay visual com screenshots

---

## 7. Checklist de Implementação

- [ ] Implementar engagement score calculation
- [ ] Implementar heat score calculation
- [ ] Setup Clarity ou Hotjar
- [ ] Integrar sessionId com Clarity
- [ ] Criar scroll depth map
- [ ] Implementar micro-conversion events
- [ ] Criar funnel tracking
- [ ] Configurar GA4 reports
- [ ] Criar Data Studio dashboard
- [ ] Testar com usuários reais
- [ ] Iterar baseado em insights

---

## 8. Benchmarks (Referenciais)

Métricas esperadas para Landing Pages de alto-performance:

| Métrica | Baixo | Médio | Alto | Excelente |
|---------|-------|-------|------|-----------|
| Avg Engagement Score | < 30 | 30-50 | 50-70 | 70+ |
| Avg Heat Score | < 20 | 20-40 | 40-60 | 60+ |
| Scroll Depth % | < 30% | 30-50% | 50-75% | 75%+ |
| Conversion Rate | < 2% | 2-5% | 5-10% | 10%+ |
| Form Abandonment | > 80% | 60-80% | 40-60% | < 40% |
| Micro-Conversion Rate | < 20% | 20-50% | 50-80% | 80%+ |
| Time to Conversion | > 60s | 30-60s | 15-30s | < 15s |
