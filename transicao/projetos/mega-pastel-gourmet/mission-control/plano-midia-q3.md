# Plano de Mídia — Mega Pastel Gourmet (Q3/Q4 2026)

**Período:** Ago 2026 — Dez 2026
**Objetivo Principal:** Sair de R$ 162,5k/mês para R$ 450k/mês, com tráfego pago geolocalizado como motor de recorrência e volume local
**Owner:** Vitor (tráfego) + Bianca (posicionamento/criativos) + Samuel (validação)
**Status:** Rascunho para aprovação — depende de OKR 2 e OKR 3 estarem resolvidos antes de escalar budget

---

## Diagnóstico Inicial

### Situação Atual
- **Faturamento:** R$ 162,5k/mês (deprimido, queda de -30-40% vs pico nov-dez de R$ 350k)
- **Tráfego pago anterior:** ~R$ 4-6k/mês via agência externa, sem diagnóstico prévio, ROI fraco — **anúncios já encerrados** (confirmado por Eric na call de 1º/jul)
- **Canais ativos:** Menudinno próprio (30-35% do faturamento, ~5k/semana, melhor margem), iFood (~2,5k/semana), 99Food (1,6-2k/semana), WhatsApp, delivery próprio
- **Sazonalidade:** ago-set melhora (frio aumenta consumo delivery), dez é pico (13º salário)
- **Posição competitiva validada (benchmark 1º/jul):** líder em avaliação (4.4-4.9★ com ~2.500 reviews vs Rafa Burger 4.2★ com ~970); preço R$20-40/pessoa vs Rafa R$40-60/pessoa — Mega Pastel é mais barato E mais bem avaliado

### Limitações Operacionais (bloqueiam escala de mídia se não resolvidas)
- ⚠️ **Step V0 revisado (29/07/2026):** análise via MCP Meta Ads encontrou a conta `CA 01 Mega Pastel Pimentas` (ID `1761647107927996`, BM Mega Pastel Gourmet) ATIVA e com histórico desde 12/nov/2024, pixel disparando `Website purchases`/`Messaging conversations` normalmente — inclusive campanhas rodadas em abr-mai/2026. Isso contradiz a premissa de "conta zerada, sem pixel/histórico" abaixo. Ver diagnóstico completo em `historico-meta-ads.md`. **Confirmar com Eric/Bianca se é a mesma conta que precisa ser estruturada do zero antes de decidir se o warm-up de 7-14 dias ainda se aplica.**
- ❌ **Sem conta de anúncios própria (Step V0 — premissa original):** não foi possível acessar a conta usada pela agência anterior — sem admin liberado. Anúncios antigos já encerrados, sem pixel/histórico aproveitável. Precisa nascer conta nova (Meta + Google Ads) com warm-up de 7-14 dias antes da Campanha 1 — bloqueia o início de qualquer campanha, é o pré-requisito zero de todos os outros
- ❌ **Fragmentação de marca:** 2 domínios Menudinno + homonímia (Mega Pastel Nordestina LTDA) confundem o Google — SEO local penalizado, tráfego pago vai competir com busca orgânica dispersa
- ❌ **"Pastel murcho":** atrito #1 em delivery, mata recorrência em até -70% — se não resolvido antes de escalar tráfego, a campanha traz volume mas não traz retenção
- ❌ **Sem site/LP centralizada:** OKR 2 (INPI + domínio + LP geolocalizada) é pré-requisito, não pode rodar em paralelo sem prejuízo
- ❌ **Sem CRM/fidelidade estruturada:** recorrência depende de boa vontade, não de sistema

### Oportunidades
- ✅ **Produto incopiável + prova social consolidada:** massa própria, 10+ anos, líder em reviews na região
- ✅ **Sazonalidade a favor:** lançamento em ago-set pega o período de melhor consumo, com dez como pico natural pra escalar budget
- ✅ **Concorrência com mídia fraca:** Pastéis JM sem Google Ads e só 2 anúncios Meta (foco revenda, não consumidor final); Rafa Burger encerrou os próprios anúncios recentemente — janela aberta
- ✅ **Consumidor pendular noturno validado:** pico 18h-23h, quer comer perto de casa — geolocalização é a alavanca certa, não campanha nacional
- ✅ **PUV já validada com o cliente:** "muito mais do que uma refeição rápida... experiência de sabor, variedade e qualidade artesanal... confiança de marca há mais de 10 anos" (aprovada por Eric na call de 1º/jul, sem alterações)

---

## Estrutura Meta Ads (70% do orçamento)

### Público-Alvo Primário
- **ICP validado (call Semana 3):** famílias, casais e trabalhadores da região, ticket médio R$ 25-60, horário de pico 18h-23h
- **Localização:** raio 3-5km de Pimentas/Guarulhos (geolocalização é o filtro principal, não demografia detalhada)
- **Público secundário:** jovens/estudantes, ticket R$ 25-40, motivados por promoção
- **Lookalike:** 1% de quem interagiu com Instagram/perfil delivery (crescer conforme escala)

### Campanha 1: Validação de Criativos (Teste — 10% do orçamento Meta)
**Objetivo:** testar ângulos antes de escalar budget

1. **Prova social:** "Líder em avaliação em Pimentas — 4.4★ com +2.500 reviews" + prints reais do iFood/Google
2. **Processo/massa própria:** vídeo curto mostrando o preparo da massa (sem conservantes) — ataca objeção de qualidade
3. **Comunidade/família:** combo "Família Pimentas" pós-culto/reunião — hipótese ainda **inferida, validar com Eric antes de escalar**
4. **Preço vs concorrência:** "Metade do preço do seu combo de R$50, com a mesma qualidade" — comparação direta com Rafa Burger
5. **Institucional/marca:** "10+ anos em Pimentas" + PUV validada — pós rebrand/INPI

**Configuração:** 5 Ad Sets, R$ 40-60/ad set, rotação 7-14 dias
**Métrica de corte:** CTR > 1.5% + CPL < R$ 25 (meta definida em apostas-vivas.md)

### Campanha 2: Broad Geolocalizado (escala — principal fatia do budget)
**Objetivo:** volume com os criativos vencedores da Campanha 1
- Público aberto, raio 3-5km, horário 18h-23h (ajustável pra também capturar pico de domingo manhã, confirmado por Eric como "dia de pastel" tradicional em SP)
- Fluxo: Anúncio → LP geolocalizada (OKR2) → WhatsApp / Menudinno (prioridade — melhor margem) → iFood/99Food (fallback)
- **KPI alvo (apostas-vivas.md):** ROAS ≥ 2,5 | CPL ≤ R$ 25 | vendas diretas Menudinno +40% vs baseline jun

### Campanha 3: Remarketing + Recorrência (retenção — pós resolução "pastel murcho")
**Segmento 1 — Visitantes que não pediram:** quem clicou no anúncio/visitou LP mas não converteu — oferta de primeira compra
**Segmento 2 — Clientes recorrentes:** reforço de fidelidade (cartão fidelidade já combinado com Eric) — meta 2-3 pedidos/semana pra quem já experimentou
**Pré-condição:** só escalar esse segmento depois que a embalagem térmica estiver validada (senão o remarketing traz de volta clientes que tiveram experiência ruim)

---

## Estrutura Google Ads (30% do orçamento)

### Campanha 1: Search Local
**Palavras-chave:**
- "pastel Guarulhos" / "pastel Pimentas" / "pastelaria perto de mim"
- "delivery pastel gigante" / "pastel massa própria"
- Exclusões: "receita", "como fazer", "emprego"

**KPI alvo:** CTR 3-5% | CPC < R$ 1,00 | Conv. 3-5%

### Campanha 2: Search Marca (proteção)
**Objetivo:** blindar "Mega Pastel Gourmet" contra a confusão de homonímia (Nordestina, São Miguel) — captura quem já busca pelo nome e evita que caia no concorrente errado
**Pré-condição:** roda com força total só depois do rebrand/domínio único (OKR2), antes disso é só proteção mínima

### Campanha 3: Google Meu Negócio (GMN)
- Perfil unificado (resolve a fragmentação dos 2 domínios Menudinno)
- Fotos reais da loja + do produto, horário atualizado, avaliações respondidas em 24h
- Aproveita a vantagem já validada: Mega Pastel é o único entre os concorrentes analisados sem site centralizado — corrigir isso é ganho rápido de SEO local

---

## Criativos e Ofertas

### O que gravar (aproveitar operação já rodando, sem depender de evento especial)
1. **Vídeo institucional (30-60s):** Eric ou equipe mostrando o preparo da massa, tamanho gigante do pastel, ambiente da loja
2. **Food porn (6-15s, 3-4 variações):** pastel sendo cortado (crocante, sem "murcho"), recheio aparecendo, pessoa comendo
3. **Fotos estáticas:** fachada da loja, prato montado, prints de reviews reais (4.4-4.9★)

### Copy (ganchos validados na call)
- "Refeição de verdade: 1 pastel gigante = 1 refeição completa"
- "10+ anos fazendo parte da rotina de Pimentas"
- "Massa própria, sem conservantes — você vê o preparo"

### Ofertas para testar
- Primeira compra: desconto de boas-vindas
- Combo família (a validar ticket com Eric — ele já sinalizou interesse em criar combos que hoje não existem)
- Frete grátis / taxa reduzida acima de X pedido (reduz atrito de delivery)

---

## Funil de Vendas e Jornada de Conversão

```
Anúncio (Meta/Google, raio 3-5km, 18h-23h)
  ↓
LP geolocalizada / perfil unificado (OKR2)
  ↓
WhatsApp ou Menudinno (prioridade — melhor margem)
  ↓ (fallback)
iFood / 99Food
  ↓
Pedido confirmado
  ↓
Entrega (embalagem térmica — sem "pastel murcho")
  ↓
Recorrência (cartão fidelidade / CRM WhatsApp)
```

### Pontos de fricção a eliminar antes de escalar budget
- ❌ "Pastel murcho" → embalagem térmica autoventilada (OKR3, prioridade jul-ago)
- ❌ Atendimento inconsistente no delivery → treinamento operacional (já em andamento)
- ❌ Marca fragmentada (2 domínios) → unificação de perfil/domínio (OKR2)
- ❌ Sem ficha técnica/KDS → risco de erro de sabor em pedidos com 50+ opções (OKR4, Saipos)

---

## Budget Alocação

### Orçamento Mensal (Fase Inicial — validado em apostas-vivas.md)
**Total:** R$ 2.500/mês | ~R$ 83/dia — **abaixo dos R$ 4-6k que a agência anterior gastava sem estrutura**

| Canal | Campanhas | % | R$ Budget | Budget/dia |
|-------|-----------|------|----------|------------|
| **Google Ads** | Search Local + Marca + GMN | 30% | **R$ 750** | **R$ 25** |
| — | Search Local ("pastel Guarulhos/Pimentas") | 16% | R$ 400 | R$ 13 |
| — | Search Marca (proteção homonímia) | 8% | R$ 200 | R$ 7 |
| — | GMN (visibilidade local) | 6% | R$ 150 | R$ 5 |
| **Meta Ads** | Teste + Broad + Remarketing | 70% | **R$ 1.750** | **R$ 58** |
| — | Validação de criativos (5 ângulos) | 8% | R$ 200 | R$ 7 |
| — | Broad geolocalizado (raio 3-5km) | 40% | R$ 1.000 | R$ 33 |
| — | Remarketing + recorrência | 22% | R$ 550 | R$ 18 |
| **TOTAL** | | **100%** | **R$ 2.500** | **R$ 83** |

**Racional:** menos verba, mas estruturado — a tese validada com Eric é que o problema anterior nunca foi "pouco investimento", foi ausência de diagnóstico e geolocalização. Escala só acontece com ROAS provado.

### Condição de Escalação
Se ROAS ≥ 2,5 sustentado por 7-14 dias → aumentar para R$ 4.000-4.500/mês (nível do investimento anterior, mas agora estruturado) → objetivo dezembro (pico sazonal, 13º salário)

---

## KPIs e Monitoramento

| Métrica | Meta | Baseline (pré-projeto) | Fonte |
|---------|------|------------------------|-------|
| ROAS (Meta) | ≥ 2,5 | ~0,8-1,0 (agência anterior) | apostas-vivas.md |
| CPL | ≤ R$ 25 | TBD | apostas-vivas.md |
| Vendas diretas Menudinno | +40% vs jun | baseline jun/2026 | apostas-vivas.md |
| Faturamento total | R$ 400k+ (set) → R$ 450k (fim Q3) | R$ 162,5k (jun) | okr-quarter.md |
| Reviews "pastel murcho" | -70% menções | baseline atual | apostas-vivas.md |

### Alertas
- 🔴 ROAS < 1,5 por 3 dias → pausar campanha, revisar criativo/oferta
- 🔴 CPL > R$ 30 por 5 dias → trocar público ou raio geográfico
- 🟡 Muitas conversões indo pro iFood/99Food (margem menor) em vez de Menudinno/WhatsApp → ajustar CTA e oferta pra empurrar canal próprio
- 🟢 ROAS > 4 por 7 dias → antecipar escalação de budget

---

## Timeline de Execução

### Julho — Pré-requisitos (não lançar tráfego ainda)
- [ ] OKR2: protocolar INPI, comprar domínio, publicar LP geolocalizada
- [ ] OKR3: comprar embalagem térmica, treinar delivery
- [ ] Briefing e gravação de criativos (aproveitar operação normal, não precisa esperar evento especial)
- [ ] Eric: iniciar registro de gastos (já combinado) pra calcular margem real por canal

### Agosto — Teste
- [ ] Lançar Campanha 1 (teste 5 ângulos, R$ 200-300)
- [ ] Validar embalagem térmica resolveu "pastel murcho" (checar reviews)
- [ ] Saipos/KDS ao vivo (OKR4) — reduz erro de sabor que pode virar review ruim durante o teste

### Setembro — Escala
- [ ] Identificar criativos vencedores (CTR + CPL)
- [ ] Lançar Campanha 2 (broad geolocalizado) full budget R$ 2.500
- [ ] Lançar Google Ads (Search Local + Marca + GMN)
- [ ] Check-in 3 (planejado): validar tráfego pago ao vivo + "pastel murcho" resolvido

### Outubro-Novembro — Otimização
- [ ] Testes A/B de público (raio, horário) e criativo
- [ ] Ativar remarketing/recorrência (só depois de atrito resolvido)
- [ ] Preparar escalação pra dezembro

### Dezembro — Pico Sazonal
- [ ] Escalar budget condicional ao ROAS (R$ 4-4,5k/mês)
- [ ] Campanhas temáticas fim de ano (13º salário, ceia, confraternizações)

---

## Cenários e Planos B

### Cenário 1: Tráfego pago não converte (ROAS < 1,5)
**Sinais:** CTR baixo, CPL alto, cliques não viram pedido
**Ação:** revisar se "pastel murcho"/atendimento ainda está ativo antes de culpar o criativo — histórico mostra que agência anterior gastava sem diagnóstico, então o primeiro suspeito é operação, não mídia

### Cenário 2: Homonímia/fragmentação de marca não resolvida a tempo
**Sinais:** Search Marca traz cliques que vão parar no concorrente homônimo (Nordestina/São Miguel)
**Ação:** segurar Campanha Search Marca até INPI andar; focar 100% orçamento em Meta geolocalizado (menos dependente de busca por nome)

### Cenário 3: Canal errado ganha a conversão (iFood/99Food em vez de Menudinno/WhatsApp)
**Sinais:** volume sobe mas margem não acompanha (taxa de 30% do agregador)
**Ação:** reforçar CTA pro canal próprio na LP e no anúncio, oferecer vantagem exclusiva (desconto, brinde) só pra pedido direto

---

## Considerações Finais

### Força da Campanha
✅ Sazonalidade a favor (ago-set-dez)
✅ Produto líder em avaliação, mais barato que o principal concorrente
✅ Concorrência com mídia paga fraca ou ausente
✅ PUV já validada com o cliente

### Risco Principal
❌ Escalar mídia antes de resolver "pastel murcho" e fragmentação de marca queima orçamento revalidando o mesmo erro da agência anterior
❌ Dependência operacional do Eric pode atrasar pré-requisitos (INPI, embalagem, Saipos)
❌ Homonímia é bloqueio legal fora do controle direto da V4 — pode atrasar OKR2

### Métrica de Sucesso (Final — dezembro 2026)
- ROAS ≥ 2,5 sustentado
- Faturamento ≥ R$ 400-450k/mês
- Vendas diretas Menudinno +40% vs baseline
- "Pastel murcho" reduzido em -70% nas avaliações

---

**Gerado por:** Vitor Barbosa, com base em OKRs (okr-quarter.md), apostas vivas (apostas-vivas.md) e call Estruturação Estratégica Semana 3 (1º/jul/2026)
**Próxima revisão:** pós Check-in 2 (validação OKR2/OKR3)
**Dono:** Vitor (tráfego) — reporte semanal
