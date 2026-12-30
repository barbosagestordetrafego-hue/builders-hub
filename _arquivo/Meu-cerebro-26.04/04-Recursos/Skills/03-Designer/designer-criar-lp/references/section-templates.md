
> ← [[designer-criar-lp|Skill: designer-criar-lp]] · [[Skills/03-Designer/README|03-Designer]] · [[HOME]]

# Section Templates — HTML Semântico

CSS variables base (definir no `:root`):
```css
:root {
  --bg: #0A0A0A;
  --fg: #FAF8F3;
  --accent: #C9A24A;
  --muted: rgba(250, 248, 243, 0.65);
  --border: rgba(250, 248, 243, 0.12);
  --section-pad: clamp(4rem, 8vw, 7rem);
}
```

## 1. Hero (split 2 colunas)

```html
<section class="hero">
  <div class="container hero-grid">
    <div class="hero-copy">
      <span class="eyebrow">Para [avatar específico]</span>
      <h1>Promessa central em 1 frase de até 12 palavras.</h1>
      <p class="lead">Sub-headline expandindo a promessa em 1 frase. Como vai funcionar.</p>
      <div class="hero-ctas">
        <a href="#oferta" data-cta="hero-primary" class="btn btn-primary">Quero garantir minha vaga</a>
        <a href="#como-funciona" class="btn btn-ghost">Ver como funciona →</a>
      </div>
      <div class="hero-proof">
        <span>+1.500 alunos</span><span>•</span><span>8 anos de método</span><span>•</span><span>4.9/5</span>
      </div>
    </div>
    <div class="hero-visual">
      <!-- Method card OU foto do expert -->
    </div>
  </div>
</section>
```

## 2. Compatibility Bar

```html
<section class="compat-bar">
  <div class="container compat-content">
    <span class="compat-label">Funciona com:</span>
    <span class="compat-items">Theta · Reiki · Constelação · PNL · Hipnose · Psicologia</span>
  </div>
</section>
```

## 3. Problema (PAS)

```html
<section class="section section-problem" id="problema">
  <div class="container">
    <span class="eyebrow">A real é que</span>
    <h2>[Espelhar a dor exata em palavras do avatar]</h2>
    <div class="problem-grid">
      <div class="problem-card">
        <h3>[Sintoma 1]</h3>
        <p>[Descrição empática, 2-3 linhas]</p>
      </div>
      <div class="problem-card">
        <h3>[Sintoma 2]</h3>
        <p>[Descrição]</p>
      </div>
      <div class="problem-card">
        <h3>[Sintoma 3]</h3>
        <p>[Descrição]</p>
      </div>
    </div>
    <a href="#oferta" data-cta="problema" class="section-cta">Quero resolver isso →</a>
  </div>
</section>
```

## 4. Solução / Método

```html
<section class="section section-method" id="como-funciona">
  <div class="container">
    <span class="eyebrow">O método</span>
    <h2>Como funciona o [Nome do Método]</h2>
    <p class="lead">1 frase explicando o conceito central.</p>
    <ol class="method-steps">
      <li>
        <span class="step-num">01</span>
        <h3>Passo 1</h3>
        <p>Descrição do que acontece.</p>
      </li>
      <li>
        <span class="step-num">02</span>
        <h3>Passo 2</h3>
        <p>Descrição.</p>
      </li>
      <!-- 3-5 passos no total -->
    </ol>
    <a href="#oferta" data-cta="metodo" class="section-cta">Aplicar isso na minha rotina →</a>
  </div>
</section>
```

## 5. Pra quem é / Não é

```html
<section class="section section-match">
  <div class="container">
    <h2>É pra você se</h2>
    <div class="match-grid">
      <div class="match-yes">
        <h3>Sim, é pra você</h3>
        <ul>
          <li>Você [perfil 1]</li>
          <li>Você [perfil 2]</li>
          <li>Você [perfil 3]</li>
          <li>Você [perfil 4]</li>
        </ul>
      </div>
      <div class="match-no">
        <h3>NÃO é pra você</h3>
        <ul>
          <li>Você quer [solução milagrosa]</li>
          <li>Você [característica desqualificadora 1]</li>
          <li>Você [característica desqualificadora 2]</li>
        </ul>
      </div>
    </div>
  </div>
</section>
```

## 6. O que está incluso

```html
<section class="section section-modules">
  <div class="container">
    <span class="eyebrow">Conteúdo</span>
    <h2>O que você vai aprender</h2>
    <div class="modules-grid">
      <article class="module">
        <span class="module-num">Módulo 1</span>
        <h3>Título do módulo</h3>
        <ul>
          <li>Aula 1</li>
          <li>Aula 2</li>
        </ul>
      </article>
      <!-- repetir -->
    </div>
    <a href="#oferta" data-cta="modulos" class="section-cta">Quero acesso ao conteúdo →</a>
  </div>
</section>
```

## 7. Sobre o expert

```html
<section class="section section-expert">
  <div class="container expert-grid">
    <div class="expert-photo">
      <img src="/assets/expert.webp" alt="Foto de [Nome]" width="400" height="500" loading="lazy">
    </div>
    <div class="expert-bio">
      <span class="eyebrow">Quem vai te ensinar</span>
      <h2>Nome do Expert</h2>
      <p class="lead">Bio em 1 frase de autoridade.</p>
      <p>Parágrafo de 3-4 linhas com história e credenciais.</p>
      <ul class="expert-creds">
        <li>[Credencial 1 com número]</li>
        <li>[Credencial 2 com número]</li>
        <li>[Credencial 3 com número]</li>
      </ul>
    </div>
  </div>
</section>
```

## 8. Depoimentos

```html
<section class="section section-testimonials">
  <div class="container">
    <span class="eyebrow">Resultados reais</span>
    <h2>O que os alunos dizem</h2>
    <div class="testimonials-grid">
      <blockquote class="testimonial">
        <p>"Citação curta e específica que prova um resultado mensurável."</p>
        <footer>— Nome Completo, profissão, cidade</footer>
      </blockquote>
      <!-- 3-6 depoimentos -->
    </div>
  </div>
</section>
```

## 9. Bônus

```html
<section class="section section-bonus">
  <div class="container">
    <span class="eyebrow">E ainda</span>
    <h2>Você ganha estes bônus</h2>
    <div class="bonus-grid">
      <article class="bonus">
        <span class="bonus-tag">Bônus 1</span>
        <h3>Nome do Bônus</h3>
        <p>O que é e o valor percebido.</p>
        <span class="bonus-value">Valor: R$ 297</span>
      </article>
      <!-- repetir -->
    </div>
  </div>
</section>
```

## 10. Garantia

```html
<section class="section section-guarantee">
  <div class="container guarantee-card">
    <div class="seal">7 DIAS</div>
    <h2>Garantia incondicional</h2>
    <p>Se não fizer sentido, devolvemos 100% do investimento sem perguntas. O risco é nosso.</p>
  </div>
</section>
```

## 11. Oferta + preço (id="oferta")

```html
<section class="section section-offer" id="oferta">
  <div class="container offer-card">
    <span class="eyebrow">Sua decisão</span>
    <h2>Comece hoje</h2>
    <ul class="offer-includes">
      <li>✓ [Módulo 1]</li>
      <li>✓ [Módulo 2]</li>
      <li>✓ [Bônus 1] · R$ 297</li>
      <li>✓ [Bônus 2] · R$ 197</li>
      <li>✓ Acesso vitalício</li>
      <li>✓ Garantia de 7 dias</li>
    </ul>
    <div class="offer-price">
      <span class="price-from">De R$ 1.491 por</span>
      <span class="price-now">12x R$ 49,70</span>
      <span class="price-cash">ou R$ 497 à vista</span>
    </div>
    <a href="#" data-cta="oferta-principal" class="btn btn-primary btn-large">Garantir minha vaga agora</a>
    <p class="offer-foot">Pagamento seguro via [plataforma]. Acesso imediato após confirmação.</p>
  </div>
</section>
```

## 12. FAQ

```html
<section class="section section-faq">
  <div class="container">
    <span class="eyebrow">Ainda em dúvida?</span>
    <h2>Perguntas frequentes</h2>
    <div class="faq-list">
      <details>
        <summary>Pra quem é o curso?</summary>
        <p>Resposta clara e objetiva.</p>
      </details>
      <details>
        <summary>Quanto tempo de acesso?</summary>
        <p>Resposta.</p>
      </details>
      <!-- mínimo 6 perguntas -->
    </div>
    <a href="#oferta" data-cta="faq" class="section-cta">Ainda tô dentro →</a>
  </div>
</section>
```

## 13. Footer com freshness

```html
<footer class="site-footer">
  <div class="container footer-grid">
    <p class="footer-fresh">Atualizado em abril de 2026</p>
    <p class="footer-legal">© 2026 [Nome do Expert]. Todos os direitos reservados.</p>
    <p class="footer-meta">
      <a href="/politica-privacidade">Privacidade</a> ·
      <a href="/termos">Termos</a> ·
      <a href="mailto:contato@cliente.com">Contato</a>
    </p>
  </div>
</footer>
```

## Sticky CTA Mobile

```html
<div class="sticky-cta-mobile">
  <a href="#oferta" data-cta="sticky-mobile" class="btn btn-primary">Quero entrar</a>
</div>
```

```css
@media (max-width: 768px) {
  .sticky-cta-mobile {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    padding: 12px 16px calc(12px + env(safe-area-inset-bottom));
    background: var(--bg);
    border-top: 1px solid var(--border);
    z-index: 100;
  }
  body { padding-bottom: 80px; }
}
@media (min-width: 769px) {
  .sticky-cta-mobile { display: none; }
}
```
