# Motion Animations — Animações para Landing Pages

Biblioteca: [Motion](https://motion.dev) (vanilla JS, sem React).
Instalação: `npm install motion` ou via CDN em HTML puro.

## Como incluir em HTML puro (CDN)

```html
<script type="module">
  import { animate, inView, stagger } from "https://cdn.jsdelivr.net/npm/motion@latest/+esm";
  // seu código aqui
</script>
```

## Padrões prontos para LP

### 1. Scroll reveal — seções entram com fade + slide up

Aplicar em qualquer seção que deve aparecer ao rolar. Adicione `data-motion="reveal"` nos elementos.

```html
<!-- No elemento -->
<div class="problem-card" data-motion="reveal">...</div>
```

```js
import { animate, inView, stagger } from "https://cdn.jsdelivr.net/npm/motion@latest/+esm";

inView("[data-motion='reveal']", (el) => {
  animate(el, { opacity: [0, 1], y: [32, 0] }, { duration: 0.5, easing: [0.25, 1, 0.5, 1] });
});
```

### 2. Stagger em grids de cards

Para grids de cards (problem-grid, depos, steps) entrarem em cascata.

```js
import { animate, inView, stagger } from "https://cdn.jsdelivr.net/npm/motion@latest/+esm";

inView(".problem-grid", ({ target }) => {
  animate(
    target.querySelectorAll(".problem-card"),
    { opacity: [0, 1], y: [24, 0] },
    { delay: stagger(0.1), duration: 0.45, easing: "ease-out" }
  );
});
```

### 3. Hero — entrada em sequência

```js
import { animate } from "https://cdn.jsdelivr.net/npm/motion@latest/+esm";

animate(".badge",   { opacity: [0, 1], y: [-12, 0] }, { duration: 0.4, delay: 0.1 });
animate(".hero h1", { opacity: [0, 1], y: [20, 0] },  { duration: 0.5, delay: 0.25 });
animate(".hero p",  { opacity: [0, 1], y: [16, 0] },  { duration: 0.45, delay: 0.4 });
animate(".hero-cta",{ opacity: [0, 1], y: [12, 0] },  { duration: 0.4, delay: 0.55 });
animate(".hero-trust", { opacity: [0, 1] },            { duration: 0.5, delay: 0.7 });
```

### 4. Hover com spring nos botões

```js
import { animate } from "https://cdn.jsdelivr.net/npm/motion@latest/+esm";

document.querySelectorAll(".btn-primary").forEach(btn => {
  btn.addEventListener("mouseenter", () =>
    animate(btn, { scale: 1.04 }, { type: "spring", stiffness: 400, damping: 20 })
  );
  btn.addEventListener("mouseleave", () =>
    animate(btn, { scale: 1 }, { type: "spring", stiffness: 400, damping: 20 })
  );
});
```

### 5. Contador de números (trust items)

Para animar números tipo "+1.900 lojistas" ao entrar na tela.

```js
import { animate, inView } from "https://cdn.jsdelivr.net/npm/motion@latest/+esm";

inView(".hero-trust", () => {
  document.querySelectorAll(".trust-item .num").forEach(el => {
    const raw = el.textContent.replace(/\D/g, "");
    const end = parseInt(raw, 10);
    if (!end) return;
    const prefix = el.textContent.replace(/[\d.]/g, "").trim().replace(end.toString(), "").split("").filter(c => isNaN(c)).join("");
    animate(0, end, {
      duration: 1.5,
      easing: [0.25, 1, 0.5, 1],
      onUpdate: v => el.textContent = prefix + Math.round(v).toLocaleString("pt-BR"),
    });
  });
});
```

## Boas práticas

- Sempre usar `inView` para animações de scroll — nunca animar tudo no carregamento.
- Manter `duration` entre `0.35` e `0.6` para sensação profissional (nada muito lento).
- Usar `easing: [0.25, 1, 0.5, 1]` (ease-out quart) como padrão — suave no fim.
- Evitar animações em elementos acima do fold — eles devem aparecer instantaneamente.
- Para acessibilidade, respeitar `prefers-reduced-motion`:

```js
const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!prefersReduced) {
  // rodar animações aqui
}
```

## Quando usar

| Momento | Animação recomendada |
|---------|----------------------|
| Hero carrega | Sequência fade+slide (padrão 3) |
| Seções entram no scroll | Scroll reveal com `data-motion` (padrão 1) |
| Grids de cards | Stagger (padrão 2) |
| CTAs | Hover spring (padrão 4) |
| Números de prova social | Contador animado (padrão 5) |
