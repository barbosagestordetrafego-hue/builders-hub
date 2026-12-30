
> ← [[designer-criar-lp|Skill: designer-criar-lp]] · [[Skills/03-Designer/README|03-Designer]] · [[HOME]]

# SEO Checklist — Snippets Prontos

## Meta tags `<head>` completas

```html
<!-- Charset e viewport (PRIMEIROS) -->
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">

<!-- Title 50–60 chars -->
<title>Nome do Produto — Promessa Curta | Expert</title>

<!-- Description 150–160 chars -->
<meta name="description" content="Promessa central em 1 frase. Pra quem é. Garantia. CTA implícito.">

<!-- Canonical -->
<link rel="canonical" href="https://lp.cliente.com.br/">

<!-- Open Graph -->
<meta property="og:type" content="website">
<meta property="og:url" content="https://lp.cliente.com.br/">
<meta property="og:title" content="Nome do Produto — Promessa Curta">
<meta property="og:description" content="Descrição curta, 1 linha.">
<meta property="og:image" content="https://lp.cliente.com.br/og-image.webp">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="pt_BR">

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Nome do Produto — Promessa Curta">
<meta name="twitter:description" content="Descrição curta, 1 linha.">
<meta name="twitter:image" content="https://lp.cliente.com.br/og-image.webp">

<!-- Article freshness -->
<meta property="article:author" content="Nome do Expert">
<meta property="article:modified_time" content="2026-04-29T00:00:00-03:00">
<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">

<!-- LLMs.txt -->
<link rel="alternate" type="text/plain" href="/llms.txt">

<!-- Preconnect performance -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
```

## Schema JSON-LD

### Product (curso/infoproduto)
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Nome do Curso",
  "description": "Descrição completa do produto.",
  "brand": { "@type": "Brand", "name": "Nome do Expert" },
  "offers": {
    "@type": "Offer",
    "url": "https://lp.cliente.com.br/",
    "priceCurrency": "BRL",
    "price": "497.00",
    "availability": "https://schema.org/InStock",
    "validFrom": "2026-04-29"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "127"
  }
}
</script>
```

### Person (autoridade do expert)
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Nome Completo do Expert",
  "jobTitle": "Especialização principal",
  "url": "https://lp.cliente.com.br/",
  "sameAs": [
    "https://instagram.com/handle",
    "https://youtube.com/@canal"
  ],
  "alumniOf": "Instituição de formação",
  "knowsAbout": ["Tema 1", "Tema 2", "Tema 3"]
}
</script>
```

### FAQPage
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Pergunta 1?",
      "acceptedAnswer": { "@type": "Answer", "text": "Resposta clara e objetiva." }
    },
    {
      "@type": "Question",
      "name": "Pergunta 2?",
      "acceptedAnswer": { "@type": "Answer", "text": "Resposta clara e objetiva." }
    }
  ]
}
</script>
```

## robots.txt

```
User-agent: *
Allow: /
Disallow: /api/

User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: anthropic-ai
Allow: /

Sitemap: https://lp.cliente.com.br/sitemap.xml
```

## sitemap.xml

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://lp.cliente.com.br/</loc>
    <lastmod>2026-04-29</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
```

## llms.txt

```
# Nome do Curso — Expert

Resumo em texto plano para AI search bots.

## O que é
Curso de [tema] para [avatar] que querem [resultado].

## Para quem é
- Perfil 1
- Perfil 2

## Conteúdo
- Módulo 1
- Módulo 2

## Investimento
R$ 497 à vista ou parcelado.

## Garantia
7 dias incondicional.

## Expert
Nome do Expert, [credencial principal], [anos] de atuação.

## Contato
https://lp.cliente.com.br/
```

## Checklist final

- [ ] 1x H1 apenas
- [ ] H2 → H3 sem pular nível
- [ ] Todas as imagens com alt + width + height + loading
- [ ] WebP quality 82
- [ ] Lighthouse SEO 100
- [ ] validator.schema.org sem erros
- [ ] Freshness signal visível no footer
