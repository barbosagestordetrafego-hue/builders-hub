# Google Ads — Métricas específicas da rede de pesquisa (fonte soberana)

> **Fonte:** Comunidade Subido de Tráfego — Aula 7 "Métricas específicas da rede de pesquisa" (Pedro).
> **Precedência:** este arquivo é a **fonte soberana** para qualquer análise de campanha de Pesquisa.
> Onde ele conflitar com `08-otimizacao.md`, **este arquivo vence** (ver seção "Conflitos resolvidos").

Estas métricas **só existem e só fazem sentido na rede de pesquisa**. Nenhuma delas é KPI primário —
todas são **métricas secundárias de decisão**: elas não dizem se a campanha é boa, dizem **o que fazer a seguir**
quando você já sabe se ela é boa.

---

## 1. Dicionário — nome no material × nome na interface

| Nome no material (Subido) | Nome na interface Google Ads (pt-BR) | O que responde |
|---|---|---|
| Parcela de impressões perdidas na rede de pesquisa (por orçamento) | `Parcela de impr. perdidas na rede de pesquisa (orçamento)` | Quantas vezes deixei de aparecer **por falta de verba** |
| Parcela de impressões perdidas na rede de pesquisa (por qualificação) | `Parcela de impr. perdidas na rede de pesquisa (classificação)` | Quantas vezes deixei de aparecer **por classificação/qualidade ruim** |
| Índice de share de impressões perdidas na primeira posição (por orçamento) | `Parcela de impr. perdidas na primeira posição da rede de pesquisa (orçamento)` | Quanto do **topo absoluto** perdi por verba |
| Índice de share perdido pela classificação na primeira posição | `Parcela de impr. perdidas na primeira posição da rede de pesquisa (classificação)` | Quanto do **topo absoluto** perdi por qualidade/lance |
| Índice de share na parte superior da pesquisa | `Parcela de impr. na parte superior da rede de pesquisa` | Quanto apareci **acima do orgânico** vs. o que eu era elegível |
| Porcentagem de impressões na primeira posição | `% de impr. na primeira posição` | Quanto **de fato** apareci em 1º (métrica **descritiva**) |

**Regra de leitura:** toda métrica de "share" é `impressões que recebi ÷ impressões que o Google estimou que eu era elegível a receber`.
O denominador é **estimativa do Google**, não verdade absoluta — por isso nunca use share isolado como veredito.

---

## 2. As duas famílias — e por que a distinção manda na priorização

Todo problema de share cai em **uma** de duas famílias. Identificar qual é o **primeiro passo de qualquer auditoria de Search**.

| Família | Métrica que denuncia | Causa | Natureza da solução |
|---|---|---|---|
| **Dinheiro** | perdidas por **orçamento** | verba insuficiente pro volume de leilões | Investimento (escala) |
| **Qualidade** | perdidas por **qualificação/classificação** | anúncio irrelevante pro termo, lance baixo, LP fraca | Trabalho (copy, keyword, LP) |

> "Agora o papo é outro: não é dinheiro, é qualidade."

**Nunca trate as duas do mesmo jeito.** Jogar verba em perda por classificação queima dinheiro.
Reescrever copy quando a perda é por orçamento não muda nada.

---

## 3. Ordem de priorização obrigatória (árvore de decisão)

Rode nesta ordem. **Não pule etapa. Não recomende escala antes do passo 3.**

### Passo 0 — Gate de resultado (pré-requisito)

Antes de olhar qualquer métrica de share, responda: **a campanha está entregando resultado dentro da meta?**
(CPA/CPL dentro do teto acordado, ROAS na meta, e — quando houver dado de qualidade de lead — MQL saudável.)

- **SIM** → a campanha é candidata a escala. Vá pro Passo 1.
- **NÃO** → **share é irrelevante agora.** Escalar campanha ruim só multiplica prejuízo.
  Pule pro Passo 4 (qualidade) e pros fundamentos (`00-fundamentos.md`, LP, oferta).

> Métricas de share nunca são o problema raiz. Elas são **potencial de escala** e **sintoma de qualidade**.

### Passo 1 — Perdidas por orçamento (a métrica de ouro para escalar)

Leia `Parcela de impr. perdidas na rede de pesquisa (orçamento)`.

- Se **alta** e o Passo 0 deu SIM → **prioridade nº 1: aumentar verba.** O Google está literalmente dizendo
  *"você poderia estar aparecendo mais se colocasse mais dinheiro"*. É a ação de maior impacto e menor esforço da conta.
- Se **próxima de zero** → não há escala fácil por verba. A campanha já compra tudo que é elegível a comprar.
  O crescimento tem que vir de **mais elegibilidade** (novas keywords, novos temas, novas campanhas), não de mais budget.

### Passo 2 — Perdidas na primeira posição por orçamento

Leia `Parcela de impr. perdidas na primeira posição (orçamento)`.

Mesma lógica do Passo 1, mas focada no **topo absoluto**. Só entra na priorização se o cliente
**precisa brigar pela liderança do leilão** — marca em disputa direta, termo de concorrente, categoria
onde 1º lugar leva a maior parte do clique. Fora desse contexto, é otimização de vaidade: custa caro
e o retorno marginal é baixo.

### Passo 3 — Índice de share na parte superior

Leia `Parcela de impr. na parte superior da rede de pesquisa`.

Índice baixo = há espaço claro de melhora, e o caminho é **um dos dois: orçamento ou qualidade**.
Use os passos 1 e 4 para decidir qual dos dois — esta métrica sozinha só sinaliza que existe folga.

### Passo 4 — Perdidas por qualificação (trabalho, não dinheiro)

Leia `Parcela de impr. perdidas na rede de pesquisa (classificação)`.

Alta = seu anúncio **não foi exibido por classificação insatisfatória**. Plano de ação, nesta ordem:

1. **Ajustar os termos de pesquisa** para os quais você está aparecendo (relatório de termos + negativas).
   É o de maior impacto: relevância é sobre o termo específico, não sobre "ser bom no geral".
2. **Melhorar títulos e descrições** — RSA alinhado 1:1 com a keyword do grupo.
3. **Revisar a copy** — promessa, diferencial, CTA.

> "A qualidade do anúncio está diretamente relacionada à relevância para o termo buscado.
> Não adianta ser bom 'no geral'. Tem que ser bom **para o que a pessoa está buscando**."

### Passo 5 — Porcentagem de impressões na primeira posição (uso: cliente, não otimização)

Métrica **descritiva**. Não gera ação de otimização. Serve para uma coisa só: responder ao clássico
*"pesquisei no Google e meu anúncio não apareceu!"*.

Roteiro de resposta ao cliente:
- O Google funciona como **leilão** — nem toda busca dispara seu anúncio.
- O Google pode inclusive estar **testando não mostrar anúncio nenhum** pra observar o comportamento do usuário.
- Portanto **uma ou duas buscas isoladas não dizem nada**. O que importa é o agregado do período.
- E aqui está o número real: você apareceu em 1º em X% das vezes elegíveis.

---

## 4. CTR como termômetro de qualidade na Pesquisa

O CTR é o melhor indicativo rápido de qualidade na rede de pesquisa.

| CTR (rede de pesquisa, Brasil) | Leitura |
|---|---|
| **Acima de 8–10%** | Bom — referência do material para Search no Brasil |
| Abaixo disso | Investigar relevância anúncio × termo antes de qualquer outra hipótese |

**Ressalva obrigatória:** CTR alto **não** garante que está tudo certo. Se a classificação geral do anúncio
for ruim, outros anunciantes com anúncios melhores aparecem no seu lugar mesmo com seu CTR bom.
CTR é indicador, não veredito — sempre cruze com a perda por classificação.

---

## 5. Conflitos resolvidos (precedência sobre `08-otimizacao.md`)

| Tema | `08-otimizacao.md` diz | **Vale para Search** |
|---|---|---|
| Benchmark de CTR | CTR Search 1–3% normal, >4% excelente | **8–10% é a referência de "bom" no Brasil** (este arquivo) |
| Lost IS | trata "Lost Impression Share" como bloco único | **Sempre separar orçamento × classificação** antes de recomendar |
| Quando escalar | Lost IS > 30% = falta budget | Válido, **mas só depois do Gate de resultado (Passo 0)** |

Os thresholds numéricos de `08-otimizacao.md` (>20% atenção, >30% crítico) continuam válidos como
faixa de referência — o material do Subido não define corte numérico próprio, então **não invente um**.
Reporte o número absoluto que veio da conta e classifique com a faixa, deixando claro de onde vem cada coisa.

---

## 6. Bloco de saída obrigatório — "Prioridade Rede de Pesquisa"

Toda auditoria que envolva campanha de Pesquisa **deve** conter este bloco, preenchido nesta ordem:

```
### Prioridade Rede de Pesquisa

**Gate de resultado:** [PASSOU / NÃO PASSOU] — CPA/CPL R$ X vs meta R$ Y
> Se NÃO PASSOU: escala está bloqueada. Prioridade é qualidade/oferta/LP.

| # | Métrica | Valor | Família | Leitura | Ação |
|---|---------|-------|---------|---------|------|
| 1 | Perdidas na pesquisa (orçamento) | X% | 💰 Dinheiro | [ler] | [ação] |
| 2 | Perdidas 1ª posição (orçamento) | X% | 💰 Dinheiro | [ler] | [ação] |
| 3 | Share parte superior | X% | ⚖️ Ambas | [ler] | [ação] |
| 4 | Perdidas na pesquisa (classificação) | X% | 🧠 Qualidade | [ler] | [ação] |
| 5 | % impressões 1ª posição | X% | 📊 Descritiva | [ler] | Não gera ação — usar com o cliente |
| — | CTR | X% | 🧠 Qualidade | [vs. 8–10%] | [ação] |

**A restrição é:** [dinheiro OU qualidade] — uma só.
**Ação nº 1 (fazer essa semana):** [ação única, específica, com prazo]
**O que NÃO fazer agora:** [as outras hipóteses que ficam de fora deste ciclo]
```

**Métrica ausente:** se algum desses números não estiver disponível nos dados puxados, escreva
`sem dado` na célula e liste explicitamente o que precisa ser puxado do Google Ads. **Nunca estime share.**
