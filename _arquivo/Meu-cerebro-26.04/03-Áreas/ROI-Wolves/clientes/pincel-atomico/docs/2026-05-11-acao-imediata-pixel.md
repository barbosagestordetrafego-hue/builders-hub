
> ← [[pincel-atomico|Pincel Atômico]] · [[HOME]] · [[ROI-Wolves/INDEX|ROI Wolves]]

# Ação Imediata: Resolver Pixel "LP pincel atomico"

**Prazo:** Próximos 3-5 dias (antes do check-in de 07/05 + follow-up)

---

## O Problema em 1 Frase

Você está gastando **R$ 24.089/quarter** (Meta Ads) gerando **5.046 cliques**, mas Meta não está rastreando **NENHUMA conversão**. A pergunta é: leads estão vindo (e chegando em Kommo/planilha) ou realmente estão zerados?

---

## 1ª Ação (Máximo 30min com Patrick)

**WhatsApp/Slack direto:**

> Opa Patrick, achei uma coisa aqui. O pixel "LP pincel atomico" (ID: 1698945448153492) está retornando NULL pra todas as conversões nos últimos 90 dias, apesar de 5 mil cliques em Meta. 
> 
> Rápido:
> 1. Quando foi instalado esse pixel?
> 2. Qual evento está mapeado em Meta Ads (Lead? Outro?)
> 3. Você consegue confirmar se ele tá ativo agora? (vai em Meta Ads Manager > Dados > Pixels e checa)
> 4. Há sincronização automática Kommo → Meta ou é tudo manual?
>
> Preciso disso pra apresentar um plano pro Pedro no check-in.

---

## 2ª Ação (Você faz sozinho em 1h)

**Correlação de leads:**

Pegue a planilha MQL e faça a conta dos **últimos 90 dias** (março, abril, maio):
- Quantas linhas (leads) chegaram?
- Qual é o % convertido em proposta/contrato?
- De onde vêm (Meta, Google, referência, outro)?

**Hipótese:**
- Se tiver **50+ leads na planilha** = leads SIM estão vindo, mas fora de Meta (Kommo/WhatsApp)
- Se tiver **< 10 leads** = problema é real, nenhum lead chegando mesmo

---

## 3ª Ação (Samuel + Bianca, antes do check-in)

**Preparar narrativa pra Pedro:**

Se leads estão vindo (planilha tem registros):
- "Encontramos o motivo: leads estão sendo capturados em Kommo/WhatsApp, não em Meta. Vamos ativar offline conversion tracking pra Meta receber os dados retroativos."
- Ação: Patrick + Samuel integram Kommo API → Meta Conversion API

Se leads NÃO estão vindo (planilha vazia):
- "Pixel está misconfigured. Vamos validar com Patrick e reativar na próxima semana."
- Ação: Patrick (validação técnica) + você (testa em staging)

---

## Emails/Contatos

| Quem | O que | Urgência |
|-----|-------|----------|
| **Patrick** | Validar status pixel + mapeamento evento | 🔴 ALTA — 24h |
| **Gabriela** | Quantos leads últimos 90d? | 🟡 MÉDIA — 48h |
| **Luiz** | De onde vêm leads? (Meta, Google, outros) | 🟡 MÉDIA — 48h |
| **Pedro** | Briefing da situação pra próximo check-in | 🔴 ALTA — preparação |

---

## Métrica de Sucesso

Depois dessa ação, vocês vão saber:
1. ✅ Pixel funciona? (SIM/NÃO)
2. ✅ Leads chegam? (SIM/NÃO, quantos)
3. ✅ Onde caem? (Meta, Kommo, planilha, outro)
4. ✅ O que fazer next? (ativar sync, corrigir pixel, reformular métrica)

**Tudo isso cabe em 1 slide pro check-in.**
