---
name: designer-criar-lp
description: Cria landing pages completas de alta conversão — do copy ao deploy, em dois estilos (Conversão dark clássico ou Futurista premium). Inclui estrutura de seções HTML semântico, frameworks de copy (PAS, AIDA, Hero), tracking completo (Meta Pixel + CAPI + GA4 + Clarity), SEO técnico, dark mode, acessibilidade WCAG e deploy na Vercel. Use sempre que o designer ou a dupla designer+copy for montar uma LP do zero, revisar uma LP existente, gerar seções específicas, ou precisar de qualquer snippet de copy, HTML, tracking ou SEO para landing page.
area: designer
author: Vitor Barbosa
version: 3.0.0
---

# designer-criar-lp

Skill para criação de landing pages completas de alta conversão. Funciona tanto para o designer solo quanto para a dupla designer+copy trabalhando juntos.

## Passo zero — escolher o estilo

**Sempre pergunte isso antes de qualquer outra coisa.** Os dois estilos compartilham briefing, copy, tracking, SEO e deploy — o que muda é a estrutura visual e as seções.

| Estilo | Quando usar | Base |
|--------|-------------|------|
| **1. Conversão** (padrão) | Infoproduto, curso, serviço, oferta com preço e garantia. Foco em vender na página. | CSS dark clássico desta skill |
| **2. Futurista** | SaaS, plataforma, tech, clínica premium. Cliente quer visual moderno e sofisticado. | `templates/futurista.html` |

Se o usuário não souber escolher, pergunte o que a LP precisa fazer: **vender direto** → Conversão · **gerar demanda / passar credibilidade** → Futurista.

### Estilo Futurista — o que muda

Leia `templates/futurista.html` **antes de gerar qualquer HTML**. É a fonte da verdade do design system (base: LP da Conectenvios, 29/05/2026) — não reinvente o CSS, apenas troque os tokens primitivos de cor e o conteúdo textual.

**Sequência de seções:**
```
1. NAV             — logo + CTA fixo, scroll-aware (obrigatório)
2. HERO            — split: copy à esquerda, visual à direita (obrigatório)
3. PARCEIROS       — marquee infinito com logos SVG (se tiver integrações)
4. PROBLEMA        — 4 cards de dor do avatar (obrigatório)
5. DADOS / GRÁFICO — SVG chart vs mercado (se tiver dados)
6. RESULTADOS      — feed de reviews + benefícios (se tiver depoimentos)
7. BENTO GRID      — 5 cards de recursos (obrigatório)
8. CANAIS          — 2 modos de uso ou 2 segmentos (opcional)
9. SIMULADOR       — calculadora de economia/ROI (se fizer sentido)
10. DEPOIMENTOS    — 3 cards (se tiver)
11. CONTATO / CTA  — formulário ou botão (obrigatório)
12. FOOTER         — links + toggle de dark mode (obrigatório)
```

**Tokens de cor em 3 camadas** — troque só os primitivos:
```css
/* 1 — Primitivos */      --color-brand-500: #F97316;
                          --color-brand-700: #C2410C;
/* 2 — Semânticos */      --color-brand: var(--color-brand-500);
/* 3 — Componentes */     --btn-primary-bg: var(--color-brand);
```

**Regras fixas do estilo Futurista:**
- Fonte Inter (400;500;600;700;800;900), `letter-spacing: -0.02em` no H1
- Dark mode via `[data-theme="dark"]`, toggle no footer, bg `#070810` / `#0C0D16`
- WCAG 2.1 AA: skip link, `aria-label` em toda `<section>`, `focus-visible` 3px, botões `min-height: 44px`, `prefers-reduced-motion` desativa animações
- Reveal on scroll via `IntersectionObserver`, marquee em CSS puro, gráfico SVG com `stroke-dashoffset`
- Não remova o dark mode — é parte do visual premium

Briefing extra que o Futurista pede além do padrão: parceiros/integrações (logos), métrica de prova social, cor de acento.

## Recursos de design (arquivados)

As skills genéricas de design foram arquivadas para limpar o autocomplete, mas os arquivos continuam disponíveis. Leia sob demanda quando precisar:

| Momento | Arquivo a ler |
|---------|---------------|
| Tokens de design a partir da identidade do cliente | `.claude/skills-arquivo/design-system/SKILL.md` |
| Paleta, tipografia, escolha de estilo visual | `.claude/skills-arquivo/ui-ux-pro-max/SKILL.md` |
| Componentes Tailwind / shadcn | `.claude/skills-arquivo/ui-styling/SKILL.md` |
| Ícones, logos, elementos visuais | `.claude/skills-arquivo/design/SKILL.md` |

## Fluxo padrão

Antes de gerar qualquer código, faça um briefing rápido. Pergunte o que ainda não foi respondido:

1. **Produto/serviço** — nome, categoria (curso, serviço, infoproduto, SaaS)
2. **Avatar** — quem é, dor principal, desejo final
3. **Expert/marca** — nome, credenciais principais
4. **Oferta** — preço à vista, parcelamento, bônus inclusos
5. **Garantia** — dias e formato
6. **Prova social** — número de alunos/clientes, avaliação, tempo de atuação
7. **Paleta/identidade** — cores, fontes (ou usar padrão dark da referência)
8. **Plataforma de checkout** — Hotmart, Kiwify, Eduzz (para UTM passthrough)
9. **IDs de tracking** — Pixel ID, GA4 ID, Google Ads ID, Clarity ID

Se a dupla designer+copy estiver trabalhando junta, pergunte se o copy já está pronto ou se precisa gerar junto.

## O que esta skill entrega

- HTML semântico completo por seção (Hero, Problema, Método, Módulos, Expert, Depoimentos, Oferta, FAQ, Footer)
- Copy dentro do HTML usando os frameworks PAS, AIDA ou Antes/Depois
- Tracking completo: Meta Pixel browser + CAPI serverless + GA4 + Clarity + UTM passthrough
- SEO técnico: meta tags, Open Graph, Schema JSON-LD (Product + Person + FAQPage), robots.txt, sitemap.xml, llms.txt
- Deploy na Vercel: vercel.json com security headers, variáveis de ambiente, domínio custom
- Otimização de imagens: script Python para conversão PNG/JPG → WebP

## Como usar as referências

Leia cada arquivo de referência conforme o momento do trabalho:

| Momento | Arquivo |
|---------|---------|
| Estrutura de seções e HTML | `references/section-templates.md` |
| Copy de cada seção (Hero, PAS, FAQ, Garantia) | `references/copy-frameworks.md` |
| Tracking (Pixel, GA4, CAPI, UTM) | `references/tracking-checklist.md` |
| SEO (meta tags, Schema, robots.txt) | `references/seo-checklist.md` |
| Deploy na Vercel | `references/deploy-checklist.md` |
| Animações com Motion (scroll reveal, stagger, hover, contadores) | `references/motion-animations.md` |

Leia o arquivo relevante antes de gerar o código daquela parte. Não precisa carregar todos de uma vez.

## Ordem de montagem recomendada

1. **Briefing** — coletar dados acima
2. **Design system** — rodar `ui-ux-pro-max` para definir estilo, paleta e tipografia (ler `.claude/skills-arquivo/ui-ux-pro-max/SKILL.md`)
   ```bash
   python3 .claude/skills-arquivo/ui-ux-pro-max/scripts/search.py "<produto> <nicho> <palavras-chave>" --design-system -p "<Nome do Projeto>"
   ```
3. **Tokens de design** — se o cliente tiver identidade própria, usar `design-system` para gerar tokens Tailwind/CSS (ler `.claude/skills-arquivo/design-system/SKILL.md`)
4. **Estrutura** — definir quais seções entram (ler `section-templates.md`)
5. **Copy** — gerar ou receber o copy de cada seção (ler `copy-frameworks.md`)
6. **HTML completo** — montar `index.html` com todas as seções
   - Usar componentes Tailwind e shadcn/ui via `ui-styling` (ler `.claude/skills-arquivo/ui-styling/SKILL.md`)
   - Para ícones e elementos visuais, acionar `design` (ler `.claude/skills-arquivo/design/SKILL.md`)
7. **Tracking** — adicionar Pixel, GA4, Clarity e CAPI (ler `tracking-checklist.md`)
8. **SEO** — adicionar meta tags, Schema e arquivos auxiliares (ler `seo-checklist.md`)
9. **vercel.json** — configurar headers e cache (ler `deploy-checklist.md`)
10. **Checklist final** — validar tudo antes do deploy

## Modo copy+designer juntos

Se o copy e o designer estão trabalhando juntos nessa sessão:

- Gere o copy de cada seção seguindo os frameworks em `copy-frameworks.md` **antes** de montar o HTML
- Apresente o copy ao copy para aprovação/ajuste antes de encaixar no template
- Sugira variações de Hero (A/B/C) para o copy escolher
- Ao final do copy, monte o HTML com o texto aprovado

## Seções obrigatórias (ordem padrão)

1. Hero (com prova social rápida)
2. Problema (PAS)
3. Método/Solução
4. Pra quem é / Não é
5. Módulos/Conteúdo
6. Expert
7. Depoimentos
8. Bônus (se houver)
9. Garantia
10. Oferta + preço (#oferta)
11. FAQ (mínimo 6 perguntas)
12. Footer com freshness

Seções opcionais: Compatibility Bar, segunda CTA após Depoimentos.

## CSS base

Sempre iniciar com as CSS variables do padrão dark:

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

Se o cliente tiver identidade visual própria, adaptar as variáveis mantendo a estrutura. Use a skill `design-system` para gerar tokens consistentes a partir das cores do cliente.

## Checklist de entrega

Antes de declarar a LP pronta, confirmar:

- [ ] HTML validado e semântico (1x H1, hierarquia H2→H3 correta)
- [ ] Todas as imagens com alt + width + height + loading="lazy" + WebP
- [ ] Sticky CTA mobile implementado
- [ ] Pixel Helper valida PageView + ViewContent + Lead + AddToCart
- [ ] Events Manager mostra deduplicação browser+server ativa
- [ ] GA4 DebugView com todos os eventos
- [ ] Schema validator sem erros
- [ ] Lighthouse desktop + mobile
- [ ] UTM passthrough testado com ?fbclid=test
- [ ] DNS + SSL confirmados após deploy
- [ ] UX validada contra checklist `ui-ux-pro-max` (acessibilidade, touch targets, contraste)
