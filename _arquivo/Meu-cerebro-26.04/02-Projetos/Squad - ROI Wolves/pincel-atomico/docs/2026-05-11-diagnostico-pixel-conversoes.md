
> ← [[pincel-atomico|Pincel Atômico]] · [[HOME]] · [[ROI-Wolves/INDEX|ROI Wolves]]

# Diagnóstico: Pixel "LP pincel atomico" — Conversões NULL em Meta Ads

**Data:** 2026-05-11  
**Situação crítica:** 5.046 cliques em 90 dias, 0 conversões rastreadas em Meta

---

## Achado Principal

Query em Meta Ads (Windsor) para **últimos 90 dias** retorna:
- **Spend:** R$ 24.089
- **Impressões:** 137.648
- **Cliques:** 5.046
- **Conversões:** NULL (todas as linhas)
- **Lead Actions Value:** NULL (todas as linhas)

Pixel ID: `1698945448153492` (nome: "LP pincel atomico")

---

## Hipóteses de Investigação

### H1: Pixel instalado, mas eventos NÃO configurados para Meta Ads

**Checklist:**
- [ ] Pixel está instalado no site de LP (`mkt.pincelatomico.com.br`)?
- [ ] O pixel está **ativo** (status em Meta Ads Manager)?
- [ ] Há um evento de conversão mapeado (ex: "Lead", "View Content", "Complete Registration") associado a essa campanha?
- [ ] O mapeamento de evento está **correto** (ex: pixel event "Lead" → Meta event "Lead")?

**Perguntar para:** Patrick (técnico)

---

### H2: Leads são capturados fora de Meta (Kommo CRM / Planilha) — não sincronizados

**Checklist:**
- [ ] Luiz está respondendo leads via **WhatsApp/Kommo**, não gerando "conversão" em Meta Ads?
- [ ] Há **API de sincronização** entre Kommo e Meta Ads (offline conversion tracking)?
- [ ] A planilha MQL está sendo alimentada manualmente (não sincroniza com Meta)?
- [ ] Há leads qualificados na planilha/Kommo mas **zero no Meta Conversion API**?

**Investigação:** Correlacionar
- Cliques em Meta (5.046) vs. Leads na planilha MQL (últimos 90d)
- Se planilha tiver ~50-100 leads (histórico da Pincel), há lead capture SIM, mas fora de Meta.

**Perguntar para:** Gabriela (qualificação de leads), Luiz (comercial)

---

### H3: Pixel está instalado, mas a conversão demora ou não fecha ciclo em 90 dias

**Checklist:**
- [ ] Ciclo de venda é **60-120 dias** — muitos leads ainda estão em negotiation?
- [ ] Há atraso na instalação do pixel (ex: pixel instalado em maio, mas campanhas rodaram em março)?
- [ ] Conversão só é marcada quando há assinatura do contrato (muito tarde), não em Lead inicial?

**Investigação:** Validar datas
- Quando pixel foi instalado?
- Campanhas (Cadastro, Remarketing) já estavam rodando antes?

**Perguntar para:** Patrick, Pedro

---

## Plano de Ação Imediato

### 1️⃣ Validar Pixel em Meta Ads Manager (2h)
```
Ir para Meta Ads Manager → Dados → Pixels → "LP pincel atomico" (1698945448153492)
Verificar:
  • Status: Active/Inactive
  • Conversions mapped: (lista de eventos)
  • Last fired: (quando foi a última ativação?)
```

### 2️⃣ Correlacionar Dados de Leads (2h)
Comparar (últimos 90d):
- Meta Ads cliques: **5.046**
- Leads na planilha MQL: **?** (quantos registros?)
- Leads qualificados (vermelhos): **?**
- Leads convertidos em proposta/contrato: **?**

Se houver **100+ leads na planilha** mas **zero em Meta**: pixel está **funcionando externamente**, não em Meta.

### 3️⃣ Entrevistar Tech (Patrick) + Comercial (Luiz)
**Perguntas para Patrick:**
1. Pixel instalado quando?
2. Há sincronização Kommo ↔ Meta Ads?
3. Qual evento de conversão está mapeado (Lead? PageView? Outro)?
4. Última verificação de health do pixel?

**Perguntas para Luiz + Gabriela:**
1. Quantos leads chegam por semana? (de onde?)
2. De onde vêm? Meta, Google, referência, direto?
3. Qual % vira proposta/contrato?

---

## Resultado Esperado

### Cenário A: Pixel OK, evento não mapeado
**Ação:** Patrick mapeia "Lead" event em Meta Ads. Próximas conversões começam a aparecer em 24-48h.

### Cenário B: Leads vindos de fora (Kommo/Planilha)
**Ação:** Implementar offline conversion tracking (Kommo → Meta Conversion API). Ativa histórico de leads como conversões retroativas.

### Cenário C: Ciclo muito longo (60-120d)
**Ação:** Aceitar que conversões são atrasadas. Medir em LTV, não em conversão imediata. Restruturar otimização para lead-gen, não purchase.

---

## Para Próximo Check-in com Pedro (2026-05-XX)

**Trazer dados:**
- [ ] Cliques vs. Leads na planilha (taxa de conversion real)
- [ ] De onde vêm os leads (Meta, Google, outros)
- [ ] Status da investigação do pixel
- [ ] Proposta: ativar offline conversion tracking ou reformular métrica de sucesso

**Tom:** "Encontrei a razão. Vamos corrigir." (ação concreta)
