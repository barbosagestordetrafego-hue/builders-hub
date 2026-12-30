# Merchan Me — Produto & Plataforma

[[MOC-MerchanMe|← Mapa do Cliente]]

**Diferencial:** Auditoria inteligente em PDVs pequenos (especialidade que concorrentes não fazem bem)

---

## O Que É (Pitch Elevator)

> **Plataforma que faz auditoria nos pontos de venda, principalmente em canais especializados (pequenos), identificando onde as indústrias estão perdendo vendas.**

**Problema:** Empresas grandes não conseguem alcançar pequenos varejos com inteligência de mercado.

**Solução:** App + Plataforma
- **App:** Pesquisador vai no PDV, tira fotos das gôndolas
- **IA:** Identifica produtos presentes/ausentes, preços, como está sendo vendido
- **Plataforma:** Relatórios estruturados por região, estado, bairro, SKU

---

## Stack Tecnológico

### Componentes

| Componente | Função | Status |
|-----------|--------|--------|
| **App Pesquisador** | Captura fotos + dados em PDV | Operacional |
| **Engine IA** | Processa fotos → Extrai dados | 6% erro (muito bom) |
| **Plataforma Web** | Visualização de relatórios para clientes | Operacional |
| **Base de Dados** | Armazena informações por PDV/SKU/Período | Operacional |

---

## Fluxo: Do PDV ao Relatório

```
1. Pesquisador no PDV
   ↓
2. Tira foto da gôndola (app)
   ↓
3. App envia para engine IA
   ↓
4. IA processa: identifica produtos, preços, displays
   ↓
5. Dados estruturados vão para plataforma
   ↓
6. Cliente acessa relatório em tempo real/consolidado
```

---

## Dados Capturados

### Observações Diretas (via IA)
- ✅ Presença de **produto próprio** (sim/não)
- ✅ Presença de **produtos concorrentes** (quais, quantos)
- ✅ **Preço do produto próprio**
- ✅ **Preços dos concorrentes**
- ✅ **Material de campanha** (displays, banners, etc)
- ✅ **Material de trade** (pontos extras, displays, checkout)
- ✅ **Exposição extra** (fora da gôndola natural)

---

## Dados Calculados

### Inteligência Derivada (via plataforma)
- 📊 **Ruptura** (própria vs concorrente) = quando falta o produto
- 📊 **Aderência à política de preço** = está no preço acordado?
- 📊 **Índice de preço vs concorrência** = comparativo de preço relativo
- 📊 **Evolução de preço ao longo do tempo** = elasticidade implícita
- 📊 **Share of Shelf por categoria** = quanto espaço tem o produto?
- 📊 **Efetividade de campanhas promocionais** = a campanha gerou resultado?
- 📊 **Presença e qualidade de materiais de trade** = execução em loja
- 📊 **Quantidade de exposição extra** (própria vs concorrente)
- 📊 **Aderência do portfólio alvo** por loja/rede/região
- 📊 **Size of Prize** = ranking de lojas com maior potencial incremental

---

## Níveis de Segmentação & Análise

### Dimensões
| Dimensão | Exemplos |
|----------|----------|
| **Geográfica** | CNPJ, Rede, Canal, Cidade, UF |
| **Produto** | Produto, Subcategoria, Categoria, Fabricante |
| **Tempo** | Ano, Mês, Semana, Dia |

**Resultado:** Análise cruzada em qualquer combinação (ex: "Share of Shelf de Protéine em Farmácias de SP em Janeiro")

---

## KPIs Fundamentais (Diagnóstico PDV)

### Operacional
- Ruptura real (própria vs concorrente)
- Aderência à política de preços negociada
- Índice de preço relativo vs concorrência
- Evolução de preço ao longo do tempo (elasticidade implícita)

### Execução em Loja
- Share of Shelf por categoria/subcategoria
- Efetividade de campanhas promocionais
- Presença e qualidade de materiais de trade
- Exposição extra (quantidade e tipo)

### Estratégia
- Aderência ao portfólio alvo por loja/rede/região
- **Size of Prize:** ranking de lojas com maior potencial incremental

---

## Casos de Uso

### Uso 1: Monitorar Performance de Campanha
**Pergunta:** "Minha campanha de preço em SP está funcionando?"
**Resposta:**
- Aderência à política de preço: 85% (bom)
- Presença de material de campanha: 60% (precisa melhorar)
- Evolução de vendas vs período anterior: +12%

### Uso 2: Identificar Oportunidades
**Pergunta:** "Onde estou perdendo margem?"
**Resposta (Size of Prize):**
- Farmácia X em SP: preço 8% abaixo do acordado (20 PDVs = potencial de +R$50K)
- Pet Shop Y em RJ: ruptura 40% (reposição = +15% vendas)

### Uso 3: Comparar vs Concorrência
**Pergunta:** "Como estou vs concorrente?"
**Resposta:**
- Share of Shelf: Eu 35%, Concorrente 28%
- Índice de preço: Meu preço é 5% maior (acima do concorrente)
- Efetividade de campanha: 70% vs 45%

---

## Qualidade de Dados

| Métrica | Valor | Implicação |
|---------|-------|-----------|
| **Erro de IA** | 6% | Muito bom; viável para escala |
| **Cobertura** | Conforme volume de pesquisas | Mais pesquisadores = mais PDVs |
| **Frequência** | Customizável por cliente (semanal/mensal) | POC pode definir cadência |

---

## Diferenciais vs Concorrentes

### Merchan Me
- ✅ Foco em pequenos varejos (especialidade)
- ✅ 6% de erro (muito bom)
- ✅ Análise em múltiplas dimensões (SKU, região, tempo)
- ✅ Size of Prize (ranking de oportunidades)

### Concorrentes (VIDI, Teleporting, Price Smart)
- ❌ Foco em grandes redes (análise menos capilar)
- ❌ Analytics/relatórios mais simples
- ❌ Menos segmentação

---

## Roadmap & Oportunidades

### Atual
- ✅ Captura de dados via app (operacional)
- ✅ Relatórios básicos por região/estado/bairro
- ✅ IA com 6% erro

### Próximos (Baseado em Kickoff)
- 📍 Relatórios por PDV (nivel mais granular)
- 📍 Integração com dados de venda do cliente (para ROI real)
- 📍 Dashboard real-time vs relatórios estáticos
- 📍 Previsão de demanda baseada em histórico

---

## Ligações

**Documentos estratégicos:**
- [[00-kickoff-resumo-executivo|Resumo Executivo]] — contexto geral e números-chave
- [[01-gestao-de-projetos|Gestão de Projetos]] — modelo de receita e pesquisadores
- [[03-copy-messaging|Copy & Messaging]] — como traduzir produto em pitch e mensagem
- [[05-mercado-concorrencia|Mercado & Concorrência]] — diferenciais vs VIDI/Teleporting

**Estado vivo:**
- [[S1-FMA-MerchanMe|S1 FMA]] — diagnóstico de tecnologia e tracking
- [[okr-quarter|OKR Quarter]] — KR2 (validar produto-mercado em 2 cohorts)
