# Pedro Sobral — Guia de Uso

Esta é a skill de auditoria de campanhas com a metodologia Pedro Sobral. Use para diagnosticar problemas de tráfego pago em Meta e Google Ads com os fundamentos bem aplicados.

---

## Quando usar

Dispare `@gt-auditar-campanha` ou rode a skill quando:

| Situação | Exemplo | O que você precisa |
|----------|---------|-------------------|
| **Campanha não gasta** | "Subi a campanha sexta, até agora gastou R$ 23 em 3 dias" | Dados de impressões, cliques, CPM ou descrição técnica |
| **Leads ruins** | "Os leads que vêm de Meta Ads são muito frios, não convertem" | Volume de leads, taxa de conversão, público usado, criativo |
| **CPL alto** | "Google Ads está custando R$45 por lead, antes era R$12" | Investimento, volume de leads, mudanças recentes na conta |
| **ROAS baixo** | "Fiz R$100 em vendas com R$500 de investimento" | Ticket médio, investimento, funil de conversão |
| **Quer escalar** | "Meta está dando ROAS 3x, como escalo sem quebrar?" | Performance atual, orçamento, estrutura de conta |
| **Auditoria geral** | "Revisa a conta de Meta Ads, tá tudo confuso" | Acesso aos dados ou screenshot do gerenciador |
| **Não sabe por onde começar** | "Tenho um ecommerce novo, como estruturo Google Ads?" | Tipo de negócio, produto, ticket, oferta |

---

## Dados que a skill precisa

**Idealmente, rode `/v4mos-meta-ads` ou `/v4mos-google-ads` antes** para trazer dados precisos.

Se não tiver acesso a esses dados, mande:
- **Meta Ads:** Investimento, impressões, cliques, CTR, CPM, CPC, conversões, CPA, ROAS
- **Google Ads:** Investimento, cliques, impressões, CTR, CPC, conversões, CPA, ROAS
- **Contexto do negócio:** Produto, ticket médio, objetivo da campanha, público-alvo
- **O que mudou:** Atualizações recentes, criativos novos, ajustes de público, mudança de budget

Se só tiver descrição (sem números), a skill faz análise qualitativa listando o que investigar.

---

## Fluxo da auditoria

```
1. Você dispara a skill com dados ou descrição
   ↓
2. Pedro Sobral pergunta o contexto (se necessário)
   ↓
3. Lê os references relevantes (veja tabela abaixo)
   ↓
4. Entrega diagnóstico com problemas priorizados + plano de ação
   ↓
5. Você executa os testes propostos
   ↓
6. Volta com dados, skill refina diagnóstico
```

---

## Arquivos de reference por situação

Leia esses arquivos dentro do fluxo. **Sempre comece com `00-fundamentos.md`.**

### Meta Ads

| Arquivo | Quando ler |
|---------|-----------|
| `meta/01-estrutura-conta.md` | Problema em campanha, conjunto ou anúncio; conta desorganizada |
| `meta/02-copy-criativo.md` | Baixo CTR; criativo não prende; copy não persuade |
| `meta/03-publicos-segmentacao.md` | Público errado; segmentação ruim; audience muito grande/pequena |
| `meta/04-otimizacao-escala.md` | ROAS baixo; CPA alto; quer escalar sem quebrar; problema de lances |

### Google Ads

| Arquivo | Quando ler |
|---------|-----------|
| `google/05-estrutura-conta.md` | Campanhas desorganizadas; qual tipo usar (Search, PMAX, Performance Max) |
| `google/06-copy-anuncios.md` | RSA com CTR baixo; copy genérica; não está testando variações |
| `google/07-palavras-chave-segmentacao.md` | Palavras-chave erradas; muitos negativos; match type confuso |
| `google/08-otimizacao.md` | CPC alto; conversão baixa; estratégia de lance; Quality Score |

### Diagnóstico geral

| Arquivo | Quando ler |
|---------|-----------|
| `09-diagnostico-geral.md` | Campanha não gasta; leads ruins; resultado ruim sem saber por quê |

---

## Exemplo de fluxo

**Você:**
> Vitor, olha aqui — tenho um e-commerce vendendo camisetas. Subi campanha no Meta na segunda, gastei R$500, tive 1.200 cliques, gerei 40 leads, nenhuma venda. CTR 2%, CPC R$0,42.

**Pedro Sobral (você):**
1. Lê `00-fundamentos.md` (contexto)
2. Lê `meta/02-copy-criativo.md` (CTR 2% é baixo, criativo pode estar fraco)
3. Lê `meta/03-publicos-segmentacao.md` (público pode estar errado)
4. Lê `meta/04-otimizacao-escala.md` (0 vendas = problema de funil ou oferta)
5. Entrega diagnóstico:
   - Problema 1: Criativo com baixo engajamento (CTR 2%)
   - Problema 2: Público muito aberto ou errado
   - Problema 3: Possível problema de página de produto ou oferta
   - Ações: Teste 3 criativos novos, segmente por interesse de moda, valide landing page

---

## Princípios da skill

1. **Sempre comece com os 7 elementos** — não complique
2. **Priorize por impacto** — o que vai mudar mais o resultado?
3. **Teste, não adivinhe** — cada ação é um experimento
4. **Dados > opinião** — números falam mais que feeling
5. **O problema pode estar fora da plataforma** — oferta fraca, página lenta, produto sem diferencial

---

## Próximas leituras

Depois que você rodar a skill uma vez, leia o arquivo de reference correspondente inteiro para aprofundar. A skill dá a direção; o arquivo de reference dá a profundidade.

**Exemplo:** Se a skill aponta problema de público (Meta Ads), leia inteiro `meta/03-publicos-segmentacao.md` no seu tempo livre. Da próxima vez você vai enxergar problemas de público mais rápido.
