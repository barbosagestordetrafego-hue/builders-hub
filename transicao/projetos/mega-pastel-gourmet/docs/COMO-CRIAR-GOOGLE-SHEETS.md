# 📊 Como Criar o Google Sheets — Projeção Mega Pastel Gourmet

Dois CSVs prontos, um pra cada aba da planilha:
- `projecao-faturamento-q3.csv` → aba "Projeção Faturamento"
- `budget-breakdown.csv` → aba "Budget Mídia"

---

## Opção 1: Importar CSV (Mais Rápido)

### Passo 1 — Criar a planilha
1. Vai em [sheets.google.com](https://sheets.google.com)
2. Clica em "Criar nova planilha em branco"
3. Nomeia: `Mega Pastel Gourmet — Projeção Q3 2026`

### Passo 2 — Importar Projeção de Faturamento
1. Renomeia a aba padrão (embaixo, canto esquerdo) pra `Projeção Faturamento`
2. **Arquivo** → **Importar** → **Upload** → seleciona `projecao-faturamento-q3.csv`
3. Escolhe "Substituir planilha atual" → **Importar dados**

### Passo 3 — Importar Budget de Mídia
1. Clica no `+` embaixo pra criar uma aba nova, renomeia pra `Budget Mídia`
2. **Arquivo** → **Importar** → **Upload** → seleciona `budget-breakdown.csv`
3. Escolhe "Inserir nova planilha" → **Importar dados**

### Passo 4 — Formatar (opcional, mas deixa profissional)
**Aba Projeção Faturamento:**
- Seleciona colunas B, C, D (os valores em R$) → **Formato** → **Número** → **Moeda (R$)**

**Aba Budget Mídia:**
- Coluna C (%) → **Formato** → **Porcentagem**
- Colunas D, E (R$) → **Formato** → **Número** → **Moeda (R$)**
- Linhas de subtotal/total (Google Ads, Meta Ads, Total Geral) → deixa em **negrito**

---

## Opção 2: Fórmulas Dinâmicas (se quiser que recalcule sozinho)

### Aba Budget Mídia — Célula de controle
Cria em **G2:** `Orçamento Total Mensal` → **H2:** `2500`

Depois troca os valores fixos da coluna D por fórmula, ex:
- Search Local: `=H2*0.16`
- Broad Geolocalizado: `=H2*0.40`
- Total Geral: `=H2`

Assim, se decidir escalar pra R$ 4.000/mês depois do ROAS validado, só muda o H2 e tudo recalcula.

### Aba Projeção Faturamento — Variação %
Se quiser acompanhar o realizado vs. projetado, adiciona uma coluna E `Realizado` que você preenche mês a mês, e uma coluna F com a fórmula:
`=(E2-C2)/C2` (formatada como %) pra ver o quanto o real desviou do cenário base.

---

## Passo 5 — Compartilhar com o Eric

1. Clica em **Compartilhar** (canto superior direito)
2. Cola o email do Eric — **falta preencher em `links.md`**, ainda não temos esse contato salvo
3. Seleciona permissão: **Leitor** (ele acompanha, mas a V4 controla a edição) ou **Editor** se preferir que ele também preencha o realizado
4. Clica em **Compartilhar**

---

## 🎯 O que cada aba mostra

**Projeção Faturamento:** 3 cenários (conservador/base/otimista) mês a mês de junho a setembro, com o driver principal e de qual OKR cada mês depende — dá pra mostrar pro Eric visualmente por que julho depende da marca e setembro depende do tráfego pago.

**Budget Mídia:** breakdown de como os R$ 2.500/mês se dividem entre Google e Meta, com budget/dia e a condição de escalação (ROAS ≥ 2,5 sustentado).

---

## Arquivos CSV prontos

```
squads/ROI Wolves/clientes/mega-pastel-gourmet/docs/projecao-faturamento-q3.csv
squads/ROI Wolves/clientes/mega-pastel-gourmet/docs/budget-breakdown.csv
```

**Dúvidas ou quer que eu monte a planilha já formatada e compartilhada?** É só me passar o email do Eric que eu registro em `links.md` pra próxima vez.
