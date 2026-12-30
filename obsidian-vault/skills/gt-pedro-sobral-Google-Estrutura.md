# Google/05 — Estrutura da Conta

Google tem arquitetura diferente de Meta. 4 tipos de campanha.

---

## 4 Tipos de Campanha

### 1. Search (Palavras-chave)

Anúncio aparece quando alguém **busca algo no Google**.

**Quando usar:** Sempre. Melhor ROI da maioria.

**Estrutura:**
- Campanha Search
  - Grupo de anúncios (ex: "Sapatos azuis")
    - Palavra-chave: "sapatos azuis comprar"
    - Palavra-chave: "sapatos azuis online"
    - Anúncio 1: Headline + Descrição
    - Anúncio 2: Variação

**CTR esperado:** 2-5% (depende da posição)

**Custo:** CPC baixo (R$ 0,50 - R$ 3)

---

### 2. PMAX (Performance Max)

Google otimiza **automaticamente** pra conversão.

**Como funciona:** Você dá criativo (headlines, descriptions, imagens) e Google testa todas as combinações em Search, Display, YouTube, Gmail, Maps.

**Quando usar:** Quando não sabe estruturar ou quer deixar Google otimizar.

**Vantagem:** Conversão máxima (Google testa tudo)

**Desvantagem:** Menos controle, mais caro

**Budget min:** R$ 30-50/dia pra ter dados bons

---

### 3. Display

Anúncio aparece em **sites terceiros** (blogs, jornais, apps).

**Quando usar:** Retargeting (quem visitou seu site e não comprou).

**CTR esperado:** 0.2-1% (bem mais baixo que Search)

**Custo:** CPM baixíssimo (R$ 0,50 - R$ 2 por mil impressões)

---

### 4. YouTube

Anúncio em vídeos (skip ou não-skip).

**Quando usar:** Produto precisa de demonstração. Lead magnet em vídeo.

**Tipo:**
- **Skippable:** Cobrada só se assiste 30s ou clica
- **Non-skippable:** 6s, obrigado assistir

**CTR:** 1-3%

---

## Recomendacao por Estágio

| Stage | Melhor Campanha | Razão |
|-------|-----------------|-------|
| **Novo produto** | PMAX | Meta otimiza automático |
| **Melhorar ROAS** | Search | Melhor controle e ROI |
| **Retargeting** | Display | CPM baixo, público quente |
| **Awareness** | YouTube | Video impacta mais |

---

## Arquitetura Recomendada

Exemplo completo:

```
Google Ads Account

  Campanha: SEARCH - ECOMMERCE (R$ 100/dia)
    └─ Grupo: "Produto A"
        ├─ Palavra-chave: "produto a comprar"
        ├─ Palavra-chave: "produto a melhor preço"
        └─ Anúncio (Responsive Search Ads)

  Campanha: PMAX (R$ 50/dia)
    [Google otimiza tudo automático]

  Campanha: DISPLAY - RETARGETING (R$ 30/dia)
    [Pessoas que visitaram seu site]

  Campanha: YOUTUBE - LEADS (R$ 20/dia)
    [Vídeo de 30s + Lead Magnet]
```

---

← [[gt-pedro-sobral-Overview|Voltar ao Overview]]
