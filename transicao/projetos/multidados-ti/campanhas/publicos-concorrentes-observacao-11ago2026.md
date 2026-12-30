
> ← [[multidados-ti|Multidados TI]] · [[HOME]] · [[ROI-Wolves/INDEX|ROI Wolves]]

# Públicos de concorrentes — segmentos personalizados por site (11/08/2026)

**Objetivo:** aplicar em **modo Observação** nas 4 campanhas de Search ativas, para medir quanto do tráfego que já entra vem de quem pesquisa/navega em concorrente — e só depois decidir ajuste de lance ou campanha dedicada.

**Conta:** 219-265-6068 (`GOOGLE_ADS_CUSTOMER_ID` 2192656068)

---

## Público 1 — `[SITE] Concorrentes Diretos`

CRMs verticais de incorporação / construção / imobiliário. Quem navega aqui está comprando exatamente a categoria da Multidados.

**Tipo:** Segmento personalizado → *Pessoas que navegam em tipos de sites*

| Site | Concorrente | Origem |
|---|---|---|
| `cvcrm.com.br` | CV CRM — líder de mercado | KB `docs/concorrentes/cv-crm.md` |
| `hypnobox.com.br` | Hypnobox — 9+ anúncios Search ativos | KB `docs/concorrentes/hypnobox.md` |
| `appfacilita.com` | App Facilita — mobile-first, cliente Cyrela | KB + domínio confirmado 11/08 |
| `anapro.com.br` | ANAPRO — adquirida pelo CV CRM em 2025 | KB + domínio confirmado 11/08 |
| `kenlo.com.br` | Kenlo — imobiliárias/corretores | KB + domínio confirmado 11/08 |
| `superlogica.com` | Superlógica — concorrente no módulo cobrança | KB + domínio confirmado 11/08 |

**DESCARTADOS por decisão de Vitor (11/08):** Morada.ai, Avendre (CV CRM), Seos Force, Cia Softwares, BRio, ImovelWeb CRM. Não entram — não confirmar domínio nem revisitar.

**Fora de propósito:** Sienge, TOTVS ERP, UAU, Mega, Senior — são **integrações** da Multidados, não concorrentes. Não entram neste público. Viraram proposta de público próprio (ver Público 3 abaixo).

---

## Público 3 — `[SITE] ERPs Integrados` (VALIDADO por Vitor em 11/08)

Não são concorrentes: são os ERPs com que a Multidados integra. Quem navega neles é **incorporadora que já tem ERP rodando** — ou seja, empresa de porte, com maturidade de sistema e orçamento de software aprovado. É o sinal de ICP mais limpo disponível sem depender de lista.

E é exatamente o terreno do diferencial: "integramos com seu ERP, não somos o ERP".

**Tipo:** Segmento personalizado → *Pessoas que navegam em tipos de sites*

| Site | ERP | Status do domínio |
|---|---|---|
| `sienge.com.br` | Sienge (grupo Softplan) | confirmado |
| `totvs.com` | TOTVS | confirmado |
| `senior.com.br` | Senior — guarda-chuva de Mega, UAU e Hypnobox | confirmado 11/08 |
| `globaltec.com.br` | Globaltec, fabricante do ERP UAU | confirmado 11/08 |

**Mega não entra com domínio próprio:** hoje vive sob `site.senior.com.br/construcao/funcionalidades-erp-mega/`. Fica coberto por `senior.com.br`.

**Nota de sobreposição:** `totvs.com` está hoje também no Público 2 (`[SITE] Concorrentes CRMS`). No Brasil a busca por TOTVS é dominada por ERP, não por CRM — deixar o domínio **só aqui** e tirar do Público 2, para a leitura não contar a mesma pessoa duas vezes.

### ⚠️ Achado de 11/08 — os dois maiores ERPs de construção pertencem a grupos que vendem CRM concorrente

- **Senior comprou Globaltec (ERP UAU) em 2022, comprou a Mega, e é dona da Hypnobox.** A KB registrava "parceria co-branded Hypnobox + Senior ERP" — é **aquisição**, não parceria. Corrigir `docs/concorrentes/hypnobox.md`.
- **Sienge é do grupo Softplan, que é sócio do CV CRM desde 2020** (já registrado em `docs/concorrentes/cv-crm.md`).

**Consequência prática:** o Público 3 não é um público "neutro de ICP" — ele se sobrepõe com quem está sendo trabalhado comercialmente pelos dois maiores concorrentes, que chegam pelo ERP e sobem para o CRM dentro do próprio grupo. Isso **aumenta** o valor do público (é ICP real, com dor de sistema, em decisão ativa) e ao mesmo tempo significa que esse tráfego chega mais disputado. Ler junto com o Público 1 na hora de decidir ajuste de lance.

**Consequência estratégica:** o argumento "integramos com seu ERP" perde força justamente onde o dono do ERP também vende CRM. O ângulo que sobra de pé é o gap confirmado em 3 fontes — cobrança + SPC/Serasa + Reclame Aqui auto-ticket, que nem Senior/Hypnobox nem Softplan/CV CRM têm.

---

## Público 2 — `[SITE] Concorrentes CRMS`

CRMs horizontais B2B. Quem navega aqui está resolvendo o problema pelo lado genérico — é o público que a Multidados ganha pelo argumento de especialização vertical + integração com ERP.

**Tipo:** Segmento personalizado → *Pessoas que navegam em tipos de sites*

| Site | Player |
|---|---|
| `rdstation.com.br` | RD Station CRM |
| `hubspot.com` | HubSpot |
| `pipedrive.com` | Pipedrive |
| `salesforce.com` | Salesforce |
| `agendor.com.br` | Agendor |
| `ploomes.com` | Ploomes |
| `moskitcrm.com` | Moskit |

Os 5 primeiros vêm nomeados na KB (`docs/pesquisa-profunda/04-concorrentes.md`, bloco INDIRETOS). Agendor, Ploomes e Moskit entram como players nacionais do mesmo bucket — revise se quiser cortar.

---

## 🔴 ACHADO 11/08 — segmento personalizado NÃO é elegível para Rede de Pesquisa

Tentativa de aplicar os 3 públicos nas 4 campanhas de Search via API falhou com `OPERATION_NOT_PERMITTED_FOR_CONTEXT` (trigger `SEARCH(SEARCH_STANDARD)`), **no nível de campanha e no nível de grupo de anúncios**.

Testes com `validateOnly` descartaram as hipóteses alternativas:

| Hipótese testada | Resultado |
|---|---|
| É o tipo `AUTO` do público novo | Bloqueado — os públicos `SEARCH` que já existiam na conta também são recusados |
| É o público ser por URL e não por keyword | Bloqueado — `CRM Construção - Concorrentes` (type SEARCH) idem |
| É qualquer audiência que Search recusa | Não — `user_list` é aceita (falhou por outro motivo: conflito de nível) |

**Evidência definitiva na própria conta:** `CUSTOM_AUDIENCE` só aparece aplicada em campanhas `DEMAND_GEN` e `DISPLAY`. As campanhas `SEARCH` da conta usam exclusivamente `USER_LIST`.

**Conclusão:** em Rede de Pesquisa, o Google aceita listas de remarketing/Customer Match e públicos de interesse — **não aceita segmento personalizado**. Observar quem pesquisa concorrente em Search se faz por **keyword de marca** (`alternativa cv crm`), não por público.

**Onde esses 3 públicos funcionam:** Demand Gen (YouTube), Display, PMax como indicador de público-alvo. Hoje as campanhas Demand Gen e Display da conta estão pausadas — os públicos ficam prontos para a camada de topo da nova arquitetura.

**Nota de bloqueio adicional:** `[V4] [SEARCH] [FUNDO] ERP/CRM — Incorporadoras` já tem 2 `USER_LIST` no nível de campanha (`9387849504`, `9384810430`). Enquanto existirem, nenhuma audiência pode ser aplicada no nível de grupo dessa campanha (`CANNOT_ATTACH_CRITERIA_AT_CAMPAIGN_AND_ADGROUP`).

---

## Onde aplicar — Observação, não Segmentação *(plano original, bloqueado — ver acima)*

| Campanha | ID | Modo |
|---|---|---|
| `[V4] [SEARCH] [FUNDO] ERP/CRM — Incorporadoras` | `23851223986` | Observação |
| `[V4] [SEARCH] [FUNDO] Pós-Venda — Atendimento` | `23895566844` | Observação |
| `[V4] [SEARCH] [FUNDO] Pré-Venda — Processo Comercial` | `23713695042` | Observação |
| `[V4] [SEARCH] [Institucional] Multidados` | `23655408914` | Observação |

**Por que Observação e não Segmentação:** as campanhas de produto já aparecem em ~10% dos leilões elegíveis, perdendo 51-83% de impressão por **Ad Rank** (`CLAUDE.md`, Notas Importantes). Aplicar em modo Segmentação restringiria a exibição só a quem está nesses públicos e derrubaria o pouco volume que resta. Observação não muda a entrega — só instrumenta o dado e libera ajuste de lance depois.

**Nota sobre a Institucional:** ela está saudável (IS 92,2%) e compra a própria marca — o dado de concorrente ali vai ser raso. Entra porque o pedido foi "todas as Search", e não custa nada em Observação.

---

## Passo a passo manual (Google Ads UI)

**Criar os segmentos:**
1. Ferramentas → Gerenciador de público-alvo → **Segmentos personalizados** → `+`
2. Nome: `[SITE] Concorrentes Diretos`
3. Escolher **"Pessoas que navegam em tipos de sites"** → colar as URLs (uma por linha)
4. Salvar. Repetir para `[SITE] Concorrentes CRMS`.

**Aplicar nas campanhas:**
1. Campanha → **Públicos-alvo** → Editar segmentos de público-alvo
2. Nível: **Campanha**
3. Configuração de segmentação: **Observação** ← conferir, o padrão da tela varia
4. Procurar → Segmentos personalizados → marcar os dois → Salvar
5. Repetir nas 4 campanhas.

---

## O que olhar em 14-21 dias

Na aba Públicos-alvo, por campanha: **impressões, cliques, CTR, conversões e custo/conv.** de cada segmento vs. a média da campanha.

- Segmento com CTR e conversão **acima** da média → subir ajuste de lance nele e considerar campanha/grupo dedicado com copy de comparação (o ângulo "alternativa cv crm" já está no mapa de expansão de keywords).
- Segmento com volume irrelevante → segmento personalizado por site tem alcance limitado em Search; nesse caso a alternativa é a variante por **termos de pesquisa** (marcas dos concorrentes) em vez de sites.
- Nada aqui muda budget enquanto o saldo do budget order (R$ 2.910,98, esgota entre 28/08 e 01/09) não for resolvido com o Neto.
