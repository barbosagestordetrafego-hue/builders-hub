
> ← [[designer-criar-lp|Skill: designer-criar-lp]] · [[Skills/03-Designer/README|03-Designer]] · [[HOME]]

# Deploy Checklist — Vercel

## Pré-requisito (Mac do Vinicius)

```bash
export PATH="$HOME/.local/node/bin:$PATH"
```
Adicionar antes de qualquer comando `vercel`. Em outras máquinas, usar Node padrão (`brew install node` ou nvm).

## vercel.json padrão

```json
{
  "cleanUrls": true,
  "trailingSlash": false,
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "X-XSS-Protection", "value": "1; mode=block" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=()" }
      ]
    },
    {
      "source": "/(.*).webp",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }
      ]
    },
    {
      "source": "/assets/(.*)",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=86400" }
      ]
    }
  ]
}
```

## Fluxo de Deploy

### 1. Primeiro deploy (cria projeto)
```bash
cd ~/sites/lp-[nome]
vercel
```
Prompts:
- Set up and deploy → `Y`
- Scope → escolher conta
- Link to existing? → `N`
- Project name → `lp-[nome]`
- Directory → `./`
- Override settings? → `N`

### 2. Adicionar env vars
```bash
echo "TOKEN_CAPI" | vercel env add META_API_TOKEN production
echo "TOKEN_CAPI" | vercel env add META_API_TOKEN preview
```

### 3. Deploy de produção
```bash
vercel deploy --prod --yes
```

### 4. Adicionar domínio custom
```bash
vercel domains add lp.cliente.com.br
```

### 5. Configurar DNS (no provedor do domínio)

**Subdomínio (recomendado):**
- Tipo: `A`
- Nome: `lp` (ou subdomínio escolhido)
- Conteúdo: `76.76.21.21`
- TTL: `3600`
- Proxy/Cloud: **OFF** (DNS only se for Cloudflare)

**Domínio raiz:**
- Tipo: `A`
- Nome: `@`
- Conteúdo: `76.76.21.21`
- Tipo: `CNAME`
- Nome: `www`
- Conteúdo: `cname.vercel-dns.com`

### 6. Verificar
```bash
vercel domains inspect lp.cliente.com.br
```
SSL Let's Encrypt automático em ~5 min.

## Otimização de Imagens

Antes de subir, converter PNG/JPG para WebP:

```python
from PIL import Image
import os

for f in os.listdir('.'):
    if f.lower().endswith(('.png', '.jpg', '.jpeg')):
        img = Image.open(f)
        nome = os.path.splitext(f)[0]
        img.save(f'{nome}.webp', 'WebP', quality=82)
        print(f'{f} → {nome}.webp')
```

Quality 82 = sweet spot entre tamanho (60-80% redução) e qualidade visual.

## Checklist Pré-Deploy

- [ ] Texto revisado (acentos, ortografia, sem em-dashes)
- [ ] Todas as imagens em WebP
- [ ] Meta tags completas (OG, Twitter, canonical)
- [ ] Schema JSON-LD (Product + Person + FAQPage)
- [ ] Pixel + GA4 + Clarity instalados na ordem correta
- [ ] api/track.js com CORS dos domínios reais
- [ ] UTM passthrough testado localmente
- [ ] robots.txt + sitemap.xml + llms.txt
- [ ] vercel.json com security headers
- [ ] Env vars configuradas no Vercel
- [ ] Mobile testado (DevTools + iPhone real)

## Pós-Deploy

- [ ] DNS propagado (verificar com `dig lp.cliente.com.br`)
- [ ] SSL ativo (cadeado verde)
- [ ] Pixel Helper validando eventos
- [ ] Events Manager mostrando server events
- [ ] GA4 DebugView mostrando eventos
- [ ] Lighthouse desktop + mobile
- [ ] Schema validator sem erros
- [ ] Compartilhar URL no WhatsApp/Slack: ver se OG image aparece
