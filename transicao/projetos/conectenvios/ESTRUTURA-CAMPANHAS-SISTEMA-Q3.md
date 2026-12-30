# Estrutura de Campanhas — Sistema (Varejo) | Conectenvios
**Base:** Replanejamento de Quarter 08/07/26 + Jornada de Cliente Sistema 11/06/26 + Plano de Ação Q3 (Pilar Aquisição/Monetização)

---

## 0. Contexto que muda a estrutura (não pular)

O replanejamento de hoje mudou a lógica de otimização de Sistema. Antes: mais leads. Agora: **leads qualificados que faturam**, olhando LTV — não a receita do primeiro mês.

- **Ticket médio (plano mais barato):** R$ 997/mês
- **CAC de referência:** R$ 200 — se o cliente ficar 10 meses, o retorno é R$ 9.970 sobre R$ 200 investido. Break-even no mês 1 já é aceitável, o jogo é reter.
- **Taxa lead→MQL atual:** 15%. Meta: subir para 40-60% *reduzindo* volume de cadastro desqualificado, não aumentando budget.
- **Daiane vetou aumento de investimento agora** — meta do mês passado não foi batida (10 leads/dia varejo vs 0,13 real), e ela quer ver resultado antes de qualquer escala. **Não formalizar aumento de budget além do já combinado (R$10→R$20/dia Google) até bater meta.**
- **JC (fundador) reforçou:** não é sobre parar de trazer volume, é sobre focar em qualificação primeiro — o volume vem depois, como consequência.
- **Faturamento jun/26 ficou ~R$1.000 abaixo da meta (R$19k)** — ou seja, já está próximo, o ajuste é fino, não é reestruturação de investimento.

**Regra de ouro desta estrutura:** toda campanha nova de Sistema deve ser justificada por qualificação (CAC/MQL/LTV), nunca por volume isolado.

---

## 1. Google Search — canal primário de Sistema

Confirmado pela própria conta: CTR 6,28% no varejo (vs 1,11% no Meta) — Google captura intenção real, é aqui que o orçamento de aquisição nova deve estar.

### Campanha A — Transportadoras (intenção alta, prioridade 1)
Validado por Gabi na jornada de 11/06: **quem já usa transportadora sabe o nome (Jadlog, JT); quem não sabe só conhece "Correios"**. Segmentar por transportadora captura quem já tem operação — lead mais qualificado que "cotação de frete" genérico.

| Grupo de anúncios | Keywords | Ângulo de copy |
|---|---|---|
| Jadlog | "frete jadlog", "cotação jadlog", "jadlog conect" | Preço real: "paguei R$X nessa etiqueta" (Daiane, 08/07) |
| Correios | "frete correios", "cotação correios" | Comparação de preço + atendimento humanizado (diferencial vs concorrente que só resolve com robô) |
| J&T | "frete jt", "cotação j&t" | Mesmo ângulo preço real |
| Genérico frete | "frete barato" (sem "mais" — teste sugerido por Gabi 11/06, hipótese: "mais" reduz volume por como as pessoas pesquisam) | 80% mais barato que tabela |

**Negativação:** termos de quem busca frete grátis/consumidor final (não é ICP — ICP é logista/seller), Mercado Livre/Shopee/Amazon isolados (Gabi confirmou 08/07 que a plataforma **não** integra com esses três — só peça em copy de Pontos, nunca em Sistema).

### Campanha B — Integrações (standby, aguardando input do cliente)
Root cause dos 64% de cadastros que nunca postaram = falta de integração com a plataforma que o lead já usa. NuvemShop é #1.

- **Bloqueador:** lista de integrações pendentes + volume de pedidos por integração — pendente de Gabi/Daiane desde 11/06, ainda não recebida.
- Quando a lista chegar: mapear volume de busca ("frete nuvemshop", "integração nuvemshop frete") e ativar grupo dedicado.
- **Não lançar sem a lista** — evita repetir o erro de captar cadastro sem capacidade de ativação.

### Campanha C — Manutenção (volume base, prioridade 3)
- "cotação de frete", "calcular frete" — mantém o que já está ativo e validado (CTR 6,28%), mas não é onde crescer.
- Budget: o que sobrar depois de A e B.

**Budget Campanha Google Varejo total:** formalizar R$10 → R$20/dia (já pendente desde 22/06 — primeiro passo antes de qualquer coisa nova).

---

## 2. Meta Ads — hoje pausado, reativação condicionada

Sistema no Meta está pausado por CTR 1,11% (criativo genérico, sem foco em e-commerce). **Não reative com o mesmo criativo.**

### 2.1 — Reativação de aquisição (só depois de criativo aprovado)
- Público: logistas, sellers de e-commerce — não usar público de Pontos.
- Criativo: mesmo ângulo validado hoje na call — preço real por transportadora ("paguei R$6,79 nessa etiqueta pro meu cliente") + CTA cadastro. Responsáveis: Bianca (brief) + Daiane/Gabi (produção, cliente já demonstrou disposição a gravar).
- **Gate de subida de budget:** CTR mínimo 4% antes de escalar. Testar com budget baixo primeiro.

### 2.2 — Remarketing (prioridade imediata — baixo custo, alta relevância)
Esta é a ação mais barata e alinhada ao pivot de hoje: trabalhar quem já está na base em vez de comprar lead novo.

| Público | Fonte | Ângulo |
|---|---|---|
| Cadastrou e nunca enviou | Planilha Gabi (nome+telefone+email) — **pendente de envio, combinado hoje 08/07** | Reforço de benefício + prova social (Teresa/Sarah) |
| Fez envio e parou (inativo) | Mesma planilha | "Volte e continue economizando" |
| Lookalike Teresa + Sarah (top clientes SP — 93% do faturamento da semana 1/jun) | Base de faturamento | Perfil de quem realmente paga |
| Reclamantes de concorrente (Melhor Envio/SuperFrete) | Segmentação de interesse | Atendimento humanizado vs suporte robotizado/automatizado — diferencial confirmado por Gabi e citado como dor real de cliente que migrou |

**Ação imediata:** aguardar planilha da Gabi (combinado de hoje) para subir os Custom Audiences. Sem essa lista, este bloco não sai do papel.

### 2.3 — Sinal de qualidade (CAPI)
- Manter o workflow semanal já validado: aba SISTEMA da planilha → n8n → Meta CAPI (evento Purchase com valor real em BRL). Isso já ensina o algoritmo a buscar quem paga, não quem cadastra.
- Próxima evolução (não é Q3 curto prazo, é dependência de TI Conect): evento `primeiro_envio` via webhook server-side → CAPI + GA4, migrando a otimização de "cadastro" para "uso real".

---

## 3. O que NÃO fazer agora (reforçado na call de hoje)

- **Não aumentar budget** além do R$10→R$20/dia já formalizado, até a taxa de qualificação melhorar de forma visível.
- **Não otimizar por volume de lead/cadastro** — a métrica de decisão passa a ser MQL rate e faturamento, não CPL isolado.
- **Não incluir Mercado Livre, Shopee ou Amazon** em copy/segmentação de Sistema — sem integração, gera lead que não converte (confirmado por Gabi 08/07).
- **Não escalar Meta Sistema** com o criativo antigo — precisa do criativo novo focado em e-commerce primeiro.

---

## 4. Métricas de controle (revisão semanal, sexta-feira — conforme fluxo da dupla)

| Métrica | Real jun/26 | Meta do pivot |
|---|---|---|
| Taxa lead → MQL | ~15% | 40-60% |
| CAC | ~R$200 (referência) | manter ≤ R$200 |
| CTR Google Varejo | 6,28% | 7%+ |
| CTR Meta Varejo | 1,11% (pausada) | 4%+ antes de reativar budget |
| Faturamento Sistema/semana | volátil (R$0–R$8,2k) | R$2.000+/semana consistente |
| LTV (meses ativo) | não medido ainda | alvo 10+ meses |

---

## 5. Dependências bloqueando execução total

| Item | Responsável | Status |
|---|---|---|
| Planilha nome+telefone+email (nunca converteu + inativos) para Custom Audience Meta | Gabi | Combinado 08/07, sem prazo |
| Lista de integrações pendentes + volume de pedidos | Gabi + Daiane | Pendente desde 11/06 |
| Margem de contribuição real do cliente | Conect (JC/Diego) | Sem isso, a projeção "quanto volta no bolso" fica incompleta — Vitor pediu explicitamente hoje |
| Documento de personas (Rafael, Marina, Marcelo, Camila) | Bianca | Vai enviar, ainda não chegou |
| Criativo novo Meta Varejo (foco e-commerce, preço real por transportadora) | Bianca + Daiane/Gabi | Em produção |

---

**Próxima revisão:** conforme cadência semanal de sexta-feira (plano vs realizado) + checkpoint mensal alinhado ao roadmap 90 dias do Plano de Ação Q3 (jul = estrutura, ago = otimização, set = escala).
