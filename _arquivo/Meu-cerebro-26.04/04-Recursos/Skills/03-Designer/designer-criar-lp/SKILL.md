
> ← [[Skills/03-Designer/README|Skills Designer]] · [[Skills/SKILLS-INDEX|Todas as Skills]] · [[HOME]]

---
name: designer-criar-lp
description: Cria landing pages completas de alta conversão — do copy ao deploy. Inclui estrutura de seções HTML semântico, frameworks de copy (PAS, AIDA, Hero), tracking completo (Meta Pixel + CAPI + GA4 + Clarity), SEO técnico e deploy na Vercel. Use sempre que o designer ou a dupla designer+copy for montar uma LP do zero, revisar uma LP existente, gerar seções específicas, ou precisar de qualquer snippet de copy, HTML, tracking ou SEO para landing page.
area: designer
author: Vitor Barbosa
version: 1.0.0
---

# designer-criar-lp

Skill para criação de landing pages completas de alta conversão. Funciona tanto para o designer solo quanto para a dupla designer+copy trabalhando juntos.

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

Leia o arquivo relevante antes de gerar o código daquela parte. Não precisa carregar todos de uma vez.

## Ordem de montagem recomendada

1. **Briefing** — coletar dados acima
2. **Estrutura** — definir quais seções entram (ler `section-templates.md`)
3. **Copy** — gerar ou receber o copy de cada seção (ler `copy-frameworks.md`)
4. **HTML completo** — montar o arquivo `index.html` com todas as seções
5. **Tracking** — adicionar Pixel, GA4, Clarity e CAPI (ler `tracking-checklist.md`)
6. **SEO** — adicionar meta tags, Schema e arquivos auxiliares (ler `seo-checklist.md`)
7. **vercel.json** — configurar headers e cache (ler `deploy-checklist.md`)
8. **Checklist final** — validar tudo antes do deploy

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

Se o cliente tiver identidade visual própria, adaptar as variáveis mantendo a estrutura.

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
