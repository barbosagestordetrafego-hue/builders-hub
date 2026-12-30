# Meta/01 — Estrutura da Conta

Meta tem 3 níveis. Cada um tem seu próprio papel.

---

## Nível 1: Campanha (Campaign)

**O objetivo principal.** Meta agora so deixa 5 tipos (Pre-jun/26):
- **Awareness** — "Quantas pessoas veem isso?"
- **Traffic** — "Quantas clicam?"
- **Leads** — "Quantas preenchem formulário?"
- **Conversions** — "Quantas compram?"
- **Sales** — "Quanto vendem?" (Meta recomenda quando tem pixel instalado)

**Quando usar qual:**
- Vendas diretas (e-commerce) → **Conversions** ou **Sales**
- Leads de email/whats → **Leads**
- Cliques pra site → **Traffic**
- Primeiros contatos → **Awareness**

Nas 99% dos casos, usa **Conversions** (Meta otimiza pelo evento de compra).

---

## Nível 2: Conjunto de Anúncios (Ad Set)

Controla **público + orçamento + lances + placement**.

### Público
- Idade, gênero, local
- Interesses (Facebook/Instagram)
- Comportamentos (compradores, engajados, etc)
- Lookalike (cópia de quem já converteu — 99% do tempo funciona)
- Exclusões (quem ja comprou)

### Orçamento e Lances
- **Budget:** Diário (dia a dia) vs Lifetime (período todo)
- **Bid Strategy:** 
  - Lowest Cost → Meta otimiza pra máximo volume
  - Cost Cap → Paga ate R$ X por conversao
  - Target Cost → Tenta manter custo fixo (mais controlado)

**Dica:** Comeca Lowest Cost. Quando tem volume, muda pra Cost Cap.

### Placement
Onde o anúncio aparece:
- Instagram (feed, stories, reels)
- Facebook (feed, stories)
- Audience Network (sites terceiros)
- Automatic = Meta escolhe (99% do tempo e bom)

---

## Nível 3: Anúncio (Ad)

**O criativo** (imagem/video + texto + headline + descrição).

Precisa ter:
- **Imagem ou Video** (o visual)
- **Texto do Anúncio** (corpo de até 125 chars)
- **Headline** (até 27 chars) — aparece destacado
- **CTA Button** ("Saiba Mais", "Comprar", "Cadastro", etc)
- **Landing Page** (onde vai após clicar)

---

## Arquitetura Recomendada

Exemplo pra loja online com frio + warm + hot:

```
Campanha: CONVERSÕES MAIO

  └─ Conjunto: PÚBLICO FRIO (R$ 50/dia)
      ├─ Anúncio 1: Vídeo produto
      ├─ Anúncio 2: Imagem + desconto
      └─ Anúncio 3: Depoimento
      
  └─ Conjunto: PÚBLICO WARM (R$ 30/dia)
      ├─ Anúncio 1: Vídeo do produto
      └─ Anúncio 2: Imagem com prova social
      
  └─ Conjunto: PÚBLICO HOT (R$ 20/dia)
      └─ Anúncio 1: Oferta urgente (desconto, frete gratis)
```

**Por que separar:**
- Públicos diferentes precisam de mensagens diferentes
- Orçamentos diferentes por público (frio custa mais)
- Teste isolado de cada público

---

← [[gt-pedro-sobral-Overview|Voltar ao Overview]]
