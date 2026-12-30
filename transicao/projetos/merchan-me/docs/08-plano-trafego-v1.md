# Plano de Tráfego — MerchanMe V1
*Gestor de Tráfego: Vitor Barbosa | Entrega 3 — Semana de 07/07/2026*

---

## 1. DELIVERABLES DO GESTOR DE TRÁFEGO

| Deliverable | Status | Responsável | Prazo | Nota |
|---|---|---|---|---|
| **Tracking 100% configurado** | ⏳ Pré-requisito | Vitor | 2026-07-14 | Meta Pixel + CAPI, LinkedIn Tag, GA4, GTM, UTMs |
| **Landing Page otimizada** | ⏳ Pré-requisito | Bianca + Dev | 2026-07-21 | LCP/FCP mobile, CTAs por seção, prova social |
| **Estrutura de campanhas** | 📝 Documento | Vitor | 2026-07-07 | Nomes, adsets, direções criativas, KPIs por fase |
| **Briefing criativo por canal** | 📝 Documento | Vitor + Bianca | 2026-07-07 | Copy hooks, formatos, ângulos para LinkedIn/Google/Meta |
| **Acompanhamento diário** | 📊 Dashboard | Vitor | A partir 2026-07-21 | Sheet com: impressões, cliques, CPM, CTR, CPL, ROAS |
| **Relatório semanal** | 📊 Dados | Vitor | Toda segunda | Retroatividade: o que entrou na semana, o que saiu, ações propostas |

---

## 2. ESTRUTURA DE CANAIS & BUDGET

### Fase 1: Construção de Dados (30 dias)
**Objetivo:** Validar hipóteses, aprender qual persona responde, antes de escalar

| Canal | Budget | Alocação | Objetivo | Formato Principal |
|---|---|---|---|---|
| **LinkedIn Ads** | R$ 1.400 | 70% | Validar Thought Leader + Document Ads com CFO/Head de Trade | Sponsored Content + Lead Gen |
| **Google Search** | R$ 300 | 15% | Capturar demanda ativa: "auditoria gôndola", "shelf audit" | Keywords + RSA |
| **Meta Ads** | R$ 200 | 10% | Remarketing: quem clicou em LinkedIn mas não preencheu | Retargeting por pixel |
| **TOTAL** | **R$ 1.900** | 100% | Construir dados reais, não escalar volume | Cirúrgico |

**Critério de escala:** Só após 30 dias com ROAS > 1.5 validado em Excel

---

## 3. SEGMENTAÇÃO LINKEDIN (CANAL PRINCIPAL)

### Audiência Teste 1: CFO
- **Cargo:** Chief Financial Officer, Finance Director, CFO
- **Indústria:** Pet Care, Farmacêutica, Alimentos & Bebidas, Cosméticos, Veterinária
- **Empresa:** 50–500 func. (média, decisão consultiva)
- **Localização:** SP, MG, RJ, RS (80% das indústrias)
- **Tamanho:** ~12.000 pessoas
- **Budget:** R$ 500/semana

**Creativo Teste 1:** Thought Leader Ad com Anderson como rosto
- Headline: "A gôndola está executando. O que você não está vendo?"
- CTA: Baixar audit gratuito de 20 lojas
- Imagem: Anderson (foto real, profissional)

### Audiência Teste 2: Head de Trade Marketing
- **Cargo:** Head of Trade, Trade Marketing Manager, Director of Sales
- **Indústria:** idem CFO
- **Empresa:** idem CFO
- **Localização:** idem CFO
- **Tamanho:** ~8.000 pessoas
- **Budget:** R$ 400/semana

**Creativo Teste 2:** Document Ad (Carrossel)
- Slide 1: "A ruptura custa 10% da sua receita"
- Slide 2: "MerchanMe auditou 50K lojas — eis o padrão"
- Slide 3: "CFO autoriza 20 lojas de teste. ROI em 30 dias"
- CTA: Agendar diagnóstico

### Audiência Teste 3: Diretor Comercial / Revenue Manager
- **Cargo:** Commercial Director, Sales Director, Revenue Manager
- **Indústria:** idem CFO
- **Empresa:** idem CFO
- **Localização:** idem CFO
- **Tamanho:** ~5.000 pessoas
- **Budget:** R$ 500/semana

**Creativo Teste 3:** MSD Anti Pulgas Case (se Anderson autorizar)
- Formato: Vídeo curto 15s com resultado real
- Narração: "MSD Anti Pulgas precisava de visibilidade nas farmácias"
- CTA: "Vejo como"

---

## 4. GOOGLE SEARCH — KEYWORDS ESTRATÉGICAS

### Grupo 1: Intenção Alta (Tier 1)
| Keyword | Busca Mensal Est. | CPC Est. | ICP | Criativo Ângulo |
|---|---|---|---|---|
| "auditoria de gôndola" | 1.200 | R$ 8–12 | CFO/Trade | Diagnóstico ≠ Operação |
| "shelf audit Brasil" | 300 | R$ 10–15 | CFO | Inteligência executiva |
| "monitoramento PDV" | 600 | R$ 6–10 | CFO/Diretor | Tempo real, 6% erro |

### Grupo 2: Intenção Média (Tier 2 — keywords de indústrias)
| Keyword | CPC Est. | ICP | Ângulo |
|---|---|---|---|
| "frete e logística farmácia" | R$ 4–8 | Indústria/Diretor | Integrado com transporte |
| "execução em PDV pet shop" | R$ 5–9 | Indústria/Trade | Especialidade |
| "dados de venda varejo" | R$ 6–11 | CFO | Inteligência |

### Setup Google Search
- **Bid Strategy:** Target CPA R$ 45 (ajustar conforme dados reais)
- **Daily Budget:** R$ 50–70/dia (teste de 30 dias)
- **Landing Page:** Não direcionar para home — criar LP dedicada com "20 lojas de teste" como CTA primária

---

## 5. META RETARGETING — PIXEL + AUDIENCES

### Pixel Setup (Pré-requisito)
- **Pixel ID:** [A confirmar com Vitor]
- **Eventos:** PageView, ViewContent (LP), Lead (form preenchido), Purchase (POC assinado)
- **Window:** 30 dias de retenção

### Audiências Retargeting
| Audiência | Critério | Budget | Criativo |
|---|---|---|---|
| LP Visitors | Visitaram landing page mas não clicaram em CTA | R$ 50/semana | "Não sabia que faltava isso? Veja 3 cases" |
| Lead Qualificado | Preencheram formulário mas não assinaram POC | R$ 50/semana | "Anderson está agende já 30 min" (urgência) |
| Lookalike MSD | Baseado em leads qualificados | R$ 100/semana | Educational: "Ruptura = oportunidade" |

---

## 6. FUNIL DE CONVERSÃO & KPIs

### TOFU (Atração)
- **Métrica:** Impressões, CPM, Reach
- **Meta fase 1:** 50K impressões
- **KPI:** CPM < R$ 12 (LinkedIn), < R$ 8 (Google)

### MOFU (Engajamento)
- **Métrica:** CTR, CPC, Views, Lead Gen Forms abertos
- **Meta fase 1:** CTR > 1.2% (LinkedIn), > 2% (Google)
- **KPI:** CTR LinkedIn med. Thought Leader = 0.8% × segmento CFO = 1.2% mínimo esperado

### BOFU (Conversão)
- **Métrica:** MQL (lead preenchido), CPL, Taxa MQL → SQL
- **Meta fase 1:** 30–40 MQLs (15 LinkedIn + 15 Google + 10 Meta remarketing)
- **KPI:** CPL < R$ 90 (aprendizado; escalar quando <R$ 70)

### Pós-Aquisição (Anderson como filtro)
- **Métrica:** SQL assinado = Diagnóstico agendado
- **Meta fase 1:** 5 POCs assinados em 30 dias (= 15% de conversão MQL→POC)
- **KPI:** Taxa de Anderson >50% (se cair, problema não é tráfego, é pitch)

---

## 7. DASHBOARD DE ACOMPANHAMENTO

### Dados Diários (Sheet Google)
```
Data | Canal | Impressões | Cliques | CTR | CPM | CPC | Leads | CPL | Observação
--- | --- | --- | --- | --- | --- | --- | --- | --- | ---
22/07 | LinkedIn CFO | 8.200 | 98 | 1.19% | R$ 11.50 | — | 8 | R$ 80 | Cresc. leads
22/07 | Google Search | 2.100 | 132 | 6.28% | R$ 7.80 | R$ 7.50 | 4 | R$ 62.50 | Google melhor CTR
22/07 | Meta Retarg | 1.500 | 45 | 3% | R$ 4.20 | — | 3 | R$ 70 | Pequeno volume
```

### Relatório Semanal (Segunda-feira)
- Semana encerrada: impressões totais, leads totais, CPL médio, CPM, CTR
- Diagnóstico: qual canal acelerou, qual desacelerou
- Ação: "semana que vem aumentamos X, reduzimos Y"

---

## 8. CRITÉRIOS DE DECISÃO (Breakpoints)

### "Vai dar certo se..."
✅ CPL LinkedIn < R$ 100 na semana 1  
✅ CTR Google > 5% (confirmando demanda ativa)  
✅ MQL → SQL > 15% (Anderson converte acima de 50%)  

### "Precisa pivotar se..."
❌ CPL LinkedIn > R$ 150 (ajustar copy/segmentação)  
❌ CTR Google < 2% (keyword errada, reconhecer e matar)  
❌ MQL → SQL < 5% (culpa não é tráfego, é proposta/timing)  

---

## 9. PRÉ-REQUISITOS TÉCNICOS NÃO NEGOCIÁVEIS

### Antes de campanha subir (até 14/07)
- [ ] Meta Pixel instalado e testado
- [ ] LinkedIn Insight Tag instalado e testado
- [ ] GA4 com eventos de conversão (PageView, Lead, Purchase)
- [ ] GTM container com 3 tags mínimo (Meta, GA4, LinkedIn)
- [ ] UTMs padronizados: `utm_source=[linkedin|google|meta]_utm_medium=[cpc]_utm_campaign=[merchanme-v1]_utm_content=[teste-cfo]`
- [ ] Landing Page no ar com LCP < 2.5s mobile
- [ ] Formulário de qualificação funcionando (e-mail, cargo, empresa, volume de lojas)
- [ ] Google Search account aberto e domínio verificado

### Se faltarem:
**Não suba nada.** Sem pixel, perde dados de remarketing + otimização. Sem UTMs, não sabe qual teste funcionou.

---

## 10. CRONOGRAMA DE EXECUÇÃO

### Semana 0 (07–14/07)
- Seg: Confirmar tracking + autorização Anderson (case MSD)
- Ter: Criar 3 adsets LinkedIn (CFO/Trade/Diretor)
- Qua: Criar grupo Google Search + 3 keywords Tier 1
- Qui: Meta audiences configuradas (retargeting)
- Sex: Aprovar criativos com Bianca + revisar UTMs

### Semana 1 (14–21/07)
- Seg: **Campanhas no ar** — LinkedIn + Google iniciados
- Ter: Primeira leitura de dados — CTR, CPM, impressões
- Qua: Ajuste fino de bids baseado em performance
- Qui: Revisar com Bianca + Rodrigo — primeiros dados reais
- Sex: **Reunião com Anderson** — show first results (não escala ainda)

### Semana 2 (21–28/07)
- Diário: Acompanhar dashboard
- Qua: Reunião de revisão — pivotamos ou mantemos?
- Sex: **Segunda reunião com Anderson** — 1 POC assinado ou diagnosticado?

### Semana 3 (28–04/08)
- Executar plano B se preciso
- Documentar aprendizados: qual persona, qual criativo, qual keyword
- Proposta de escala (ou kill) para semana 4

### Semana 4 (04–11/08) — Decisão
- 30 dias de dados = decisão: escalar, pivotar ou kill
- Relatório completo com ROAS real e recomendações

---

## 11. PADRÕES QUE FUNCIONAM (De Conectenvios)

### ✅ O que a gente vai copiar
- **Acompanhamento diário** com Sheet (like Conectenvios faz)
- **Pivot qualidade over volume** (Conectenvios provou: 13K leads ruins < 100 leads certos)
- **CAPI + Purchase event** — se MerchanMe tiver evento "POC assinado", enviar BRL real ao Meta
- **Segmentação por persona real** (CFO ≠ Head de Trade ≠ Diretor) — não broadcast um-size-fits-all
- **Relatório semanal com FCA** — Fato (o que entrou), Causa (por que), Ação (próxima semana)

### ❌ O que NÃO vamos fazer
- Escalar antes de 30 dias de aprendizado
- Perseguir volumetria de leads (focus em MQL qualificado = quem pode virar SQL)
- Usar criativo genérico (cada persona = copy dedicado)
- Confiar em gut (só dados de pixel + análise de conversão)

---

## 12. ENTREGAS CONCRETAS PRA BIANCA APRESENTAR

**Documento 1: Briefing Criativo LinkedIn** (Vitor + Bianca)
- 3 headlines por audiência (CFO, Trade, Diretor)
- 3 copy bodies focados em ROI/visibilidade/execução
- 3 CTAs variados (download audit, agendar, validar)
- Imagens/vídeos (Anderson, MSD case se autorizado, gôndola real)

**Documento 2: Estrutura Google Search** (Vitor)
- Keywords agrupadas (Tier 1, 2, 3)
- Bid strategy + daily budget
- Landing page URL (não home)
- Ad copy 2–3 variações

**Documento 3: Meta Audiences + Retargeting** (Vitor)
- Pixel events definidos
- Audiências segmentadas (LP visitor, Lead qualificado, Lookalike)
- Budget split entre 3 audiências

**Documento 4: Dashboard Template** (Vitor)
- Sheet Google com fórmulas prontas
- Gráficos: CTR por canal, CPL por semana, trajectory
- Gatilhos automáticos (alertar se CPL > R$ 100)

---

## 13. NOTAS OPERACIONAIS

### Com Anderson
- Confirmar: podemos usar case MSD Anti Pulgas no criativo? (Vídeo 15s, resultados reais)
- Autorizar: foto sua em Thought Leader Ad (LinkedIn)
- Agendar: calls de POC com primeira geração de leads (primeira semana agosto)

### Com Rodrigo
- Mostrar: estrutura LinkedIn educativa (Document Ads + Thought Leader), não interrupção
- Validar: personas e keywords (ele conhece o mercado, vai questionar se genérico)
- Apresentar dados de benchmark: "aqui em Conectenvios CTR Google foi 6%, esperamos mínimo 3%" 

### Com Samuel
- Briefing competitivo de 30 players será usado nos criativos Google + LinkedIn
- Budget de R$ 1.900 primeira 30 dias está dentro do aprovado (< R$ 2.000/mês)
- Próxima revisão: 04/08 com ROAS real + decisão de escala

### Com Bianca
- Criação dos 3 headlines por audiência: você faz, depois Vitor coloca no Ad Manager
- Vídeo de Anderson (ou MSD case): precisa antes de 14/07 para revisar
- Copy Google: ajustar para busca (keywords) vs social (Thought Leader)

---

## 14. CONTINGÊNCIA: SE TRACKING ATRASAR

**Cenário:** Pixel ainda não configurado no dia 14/07

**Plano B:**
1. Subir campanhas LinkedIn + Google mesmo assim (sem pixel = sem remarketing por enquanto)
2. Usar Google Analytics 4 como proxy (medir conversões por URL da LP)
3. Rodar Meta remarketing quando pixel ficar pronto (será retrofit)
4. **Perder data inicial de 14/07 = correr atrás na semana 2**

**Evitar:** Não atrasar por atrasar. Se Tech bloqueia pixel, entrar no stand-by até desbloquear (comunicar com Samuel).

---

## PRÓXIMO PASSO
Apresentar este plano em reunião **segunda 07/07** com Bianca + Rodrigo. 
- Validação de personas ✅
- Autorização Anderson (case + foto) ✅
- Aprovação Samuel (budget + timeline) ✅
- Go/NoGo para 14/07 ✅
