# Google/08 — Otimização & Escala

Google Search tem otimizacoes diferentes de Meta.

---

## 2 Métricas Críticas

### 1. Quality Score (QS)

Nota que Google dá pra keyword (1-10). **Muito importante.**

**Como Google calcula:**
- CTR esperado vs real (se seu anúncio atrai mais, QS sobe)
- Relevância da keyword vs anúncio
- Relevância da keyword vs landing page
- Histórico de conta

**Impact:**
- QS 10 = CPC 30% mais barato
- QS 1 = CPC 300% mais caro

**Ação urgente se QS < 5:**
1. Anúncio pode estar fraco → Reescreve (inclui keyword)
2. Landing page pode estar irrelevante → Muda pra página que bate
3. Keyword pode estar errada → Pausa se muito cara

---

### 2. Lost Impression Share (LIS)

Porcentagem de buscas que sua campanha **não apareceu** porque:
- Orçamento acabou
- Bid foi baixo
- Quality Score ruim

**Red flag:** LIS > 20% = Tá perdendo oportunidade.

**Ações:**
- Aumenta orçamento diário
- Aumenta CPC bid
- Melhora Quality Score

---

## 3 Fases de Otimizacao

### Fase 1: Consolidar (Semanas 1-4)

Meta: Volume de dados (100+ conversões).

**Ações:**
- Deixa rodando sem mexer muito
- Monitora QS (pausar < 5)
- Monitora CPA (deve estar aceitável)

**Expectativa:**
- CTR: 2-5%
- CPC: R$ 0,50 - R$ 3
- Conversão: 2-8%

---

### Fase 2: Otimizar (Semanas 4-12)

Agora tem dados. Melhora eficiência.

**Se CPA está baixo (< target):**
- Aumenta bid (CPC sobe, mas ganha mais conversões)
- Aumenta orçamento diário
- Expande pra Keywords phrase match

**Se CPA está alto (> target):**
- Pausa keywords com QS < 6
- Melhora anúncios (inclui keyword no headline)
- Tira landing page lenta (substituir por mais rápida)
- Pausa keywords que não convertem (histórico 100+ cliques, 0 conv)

**Se CTR baixo (< 1%):**
- Reescreve anúncio (adiciona urgência, número, diferencal)
- Inclui keyword no headline
- Testa nova landing page

---

### Fase 3: Escalar (Quando CPA estável)

CPA consistente e < target.

**Ações:**
- Aumenta budget 20% semana (gradual)
- Pausa keywords medíocres (QS 5-6)
- Adiciona keywords relacionadas (pesquisar "também procuram por...")
- Duplica keywords top (que geram mais conversões) com bid mais alto

**Alerta:** Se escalar muito rápido, algoritmo fica confuso. Gradual é melhor.

---

## Bid Strategies

### Manual CPC (Controle Total)
Você define lance pra cada keyword.

**Quando usar:** Quando sabe exatamente quanto pode pagar.

**Vantagem:** Máximo controle.
**Desvantagem:** Precisa mexer muito.

---

### Target CPA (Google otimiza)
Você define: "Quero pagar R$ 50 por conversão".
Google ajusta lances automático.

**Quando usar:** Quando tem histórico de conversões (100+).
**Vantagem:** Menos trabalho, Google otimiza.
**Desvantagem:** Menos controle, precisa de volume histórico.

---

### Maximize Conversions (Google Otimiza Tudo)
Google manda o máximo de conversões com o orçamento.

**Quando usar:** Quando quer máximo volume, não importa CPA.
**Vantagem:** Máximo volume.
**Desvantagem:** CPA pode ficar alto.

---

## Checklist Semanal

- [ ] Histórico de QS: Algo abaixo de 5?
- [ ] Lost Impression Share: Acima de 20%?
- [ ] CPA: Dentro do target?
- [ ] CTR: Acima de 1.5%?
- [ ] Keywords underperforming: Pausou as com <10 conversões?
- [ ] Aumentou bid pra keywords top?

---

← [[gt-pedro-sobral-Overview|Voltar ao Overview]]
