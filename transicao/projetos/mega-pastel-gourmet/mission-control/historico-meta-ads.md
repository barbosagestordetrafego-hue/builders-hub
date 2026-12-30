# Histórico Meta Ads — Mega Pastel Gourmet

**Fonte:** MCP Meta Ads, puxado em 29/07/2026
**Conta:** CA 01 Mega Pastel Pimentas — ID `1761647107927996` (Business: Mega Pastel Gourmet, BM ID `696848767721806`)
**Período coberto:** 12/nov/2024 → hoje (histórico completo, `date_preset=maximum`)
**Status da conta:** ACTIVE, queryable, com método de pagamento cadastrado

## ⚠️ Alerta — conflita com "Step V0" do plano de mídia

O `plano-midia-q3.md` registra que a conta estaria "zerada" (sem pixel, sem histórico aproveitável, conta nova em criação — bloqueador Step V0). **Os dados do Meta Ads mostram o oposto**: essa conta (`1761647107927996`) tem histórico ativo desde 12/nov/2024, com pixel disparando `Website purchases` e `Messaging conversations started` normalmente, incluindo campanhas rodadas em abr-mai/2026 (já dentro do período V4).

**Ação pendente:** confirmar com Eric/Bianca se essa é a mesma conta que a V4 está tentando estruturar do zero, ou se é uma conta antiga (agência anterior) que segue viva e pode ser reaproveitada — muda o prazo e o escopo do Step V0.

## Melhor campanha por objetivo

| Campanha | Objetivo | Gasto | Resultado | Custo/resultado |
|---|---|---|---|---|
| ✅02 Msg Whats \| Aberto 5Km \| 07/02/25 | Engajamento (WhatsApp) | R$ 3.802 | 2.204 conversas iniciadas | **R$ 1,73** (melhor eficiência geral da conta) |
| 01 Msg Whats \| Aberto 5Km \| 19/11/24 | Engajamento | R$ 2.550 | 1.291 conversas | R$ 1,98 |
| ✅04 Msg Whats \| Personalizados VV \| 07/02/25 | Engajamento | R$ 3.760 | 1.987 conversas | R$ 1,89 |
| CONVERSÃO - COMPRA - CARDÁPIO - ONG - 01/05/2026 | Vendas (compra site) | R$ 1.499 | 72 compras | R$ 20,81 |
| CONVERSÃO - COMPRA - WHATSAPP - DIARIA - 15/05/2026 | Vendas | R$ 1.487 | 37 compras | R$ 40,18 |

## Melhor anúncio/criativo por CAC de venda real (compra no site)

| Anúncio | Gasto | Compras | CAC | vs meta R$15 |
|---|---|---|---|---|
| **C - TEM FOME** | R$ 442 | 31 | **R$ 14,25** | ✅ abaixo da meta |
| IG - CANCELOU O PEDIDO | R$ 235 | 18 | R$ 13,04 | ✅ abaixo da meta |
| IG - CANCELOU O PEDIDO (outro adset) | R$ 55 | 4 | R$ 13,81 | ✅ abaixo da meta |
| C - SEXTA | R$ 481-504 | 18-19 | R$ 25-28 | ❌ acima |

Ângulos de copy por trás dos vencedores:
- **"Tem fome de verdade? Então pede um Mega"** — copy de desejo/urgência (melhor CAC de venda)
- **"Cancelou o pedido por bobeira... e olha o que perdeu"** — remarketing/gatilho de perda (2º melhor CAC)
- **"Aberto 5Km" + "Personalizados VV"** (geolocalização) — melhor tração de topo de funil (CTR 2,5-2,7%, CPC R$0,23-0,35)

## Bug crítico encontrado

2 criativos ativos chamados **"Attention Required! | Cloudflare"** — parecem estar puxando uma página de erro do Cloudflare em vez do produto. Se estiverem sendo veiculados, estão queimando verba mostrando erro pro usuário. **Pausar/corrigir antes de qualquer go-live.**

## Leitura sobre a meta de CAC R$15

- Só há volume relevante e testado abaixo de R$15 nos ângulos "Tem fome de verdade" e "Cancelou o pedido" — mas em escala pequena (R$235-442 gastos).
- As campanhas maiores de "Compra" (R$1.499 e R$1.487 gastos) estão 1,4x-2,7x acima da meta — gargalo provável: otimização do Meta mirando clique/LP view em vez de Purchase, ou público mais frio que o "Aberto 5km".
- Custo por conversa de WhatsApp (R$1,73-4,75) é muito mais barato que compra direta no site — mas não é venda confirmada. Falta cruzar com Kommo/WhatsApp quantas conversas geradas por essas campanhas viraram pedido real, pra saber o CAC verdadeiro desse canal.

## Plano de ação (rodadas de otimização a aplicar no go-live)

1. **Rodada 1 — parar sangria:** pausar os criativos Cloudflare quebrados; desligar ad sets com gasto >R$10 e zero conversão.
2. **Rodada 2 — escalar o que bate a meta:** subir orçamento 2-3x nos ângulos "Tem fome de verdade" e "Cancelou o pedido", validando se o CAC se mantém abaixo de R$15 em escala.
3. **Rodada 3 — consertar o funil caro:** revisar evento de otimização das campanhas "CONVERSÃO - COMPRA" (confirmar otimização por Purchase, não por LPV/clique); testar público "Aberto 5km" como base nessas campanhas.
4. **Fechar o loop:** pedir ao Eric/Bianca volume de conversas WhatsApp → pedido confirmado, pra medir CAC real do canal de engajamento.

---

## 🚨 Gap crítico identificado (29/07/2026) — pedido de teste de pixel virou preparo real

**O que aconteceu:** Vitor fez uma compra de teste no site (remotamente, do Paraná) pra validar se o evento de compra disparava no pixel — retirada no local, pagamento em dinheiro. Além do evento ter disparado no pixel normalmente, **a loja recebeu o pedido como real e o pessoal começou a preparar o pastel**.

**Por que isso é grave:**
- Todo teste de validação de pixel/checkout que passar pelo fluxo real de pedido (Menudinno/cardápio) vira trabalho e insumo desperdiçado na cozinha — sem controle de quantas vezes isso já aconteceu.
- Não existe hoje nenhuma sinalização (tag, nota, produto de teste) que diferencie "pedido de teste do time de tráfego" de "pedido real de cliente" no sistema da loja.
- Isso também suja a leitura de operação/insumo do Eric (pastel produzido que não vira venda, relatório de consumo de massa/recheio incorreto).
- Qualquer teste futuro de campanha, tracking ou QA de checkout tem o mesmo risco enquanto isso não for resolvido.

**Opções de solução (a decidir com Eric/Bianca antes de repetir qualquer teste):**
1. **Meta Test Events** (Events Manager → Test Events): dispara evento de teste isolado do reporting real usando um código de teste no navegador — não exige fazer pedido real. Resolve validação de pixel isolada, mas não testa o fluco completo até a cozinha.
2. **Aviso prévio à loja:** avisar o Eric/atendente por WhatsApp antes de qualquer teste ("pedido de teste chegando às Xh, não preparar, cancelar após confirmar recebimento") — depende de disciplina operacional, sem garantia se rotatividade de equipe for alta.
3. **Produto/SKU de teste no cardápio:** criar um item "TESTE INTERNO — NÃO PREPARAR" no Menudinno/cardápio digital, sinalizado visualmente pra cozinha, usado só pra validar o funil ponta a ponta sem gerar preparo real.
4. **Cancelamento imediato pós-teste:** ligar/mandar mensagem pra loja assim que o pedido for confirmado, pedindo cancelamento antes que a cozinha inicie o preparo — mitigação rápida, mas reativa.

**Pendência:** decidir com o Eric qual solução (ou combinação) adotar antes do próximo teste de tracking/checkout.

---

## Cruzamento hora + dia da semana das compras (30/07/2026)

**Fonte:** breakdown `hourly_stats_aggregated_by_advertiser_time_zone` + `time_increment=1` das 3 campanhas de Compra (mai-jun/2026), 111 compras totais.

### Por hora do dia (todas as 3 campanhas)
| Faixa | Compras | % |
|---|---|---|
| 00h-10h | 0 | 0% |
| 11h-16h | 20 | 18% |
| **17h-23h** | **91** | **82%** — pico absoluto às 20h (20 compras) |

**Correção (30/07/2026):** a loja NÃO é 24h — funciona das 10h às 23h. Zero compra entre 00h-10h é esperado (loja fechada), não é achado de ineficiência de mídia. O achado real está dentro do horário de funcionamento: mesmo entre 10h-16h (loja aberta), o volume é bem menor que 17h-23h — 18% vs 82% das compras. Ver seção "Por dia da semana" abaixo pra concentração sex-sáb-dom.

### Por dia da semana
| Dia | Compras | % |
|---|---|---|
| Segunda | 13 | 12% |
| Terça | 4 | 4% |
| Quarta | 6 | 5% |
| Quinta | 6 | 5% |
| **Sexta** | **33** | **30%** |
| **Sábado** | **26** | **23%** |
| **Domingo** | **23** | **21%** |

**Sex+Sáb+Dom = 82 de 111 compras (74%)**. Slot único "Sexta 20h" sozinho gerou 13 compras — mais que qualquer dia inteiro de segunda a quinta.

**Implicação:** o pico 17h-23h do plano de mídia está correto, mas não é uniforme na semana — concentrar budget/ad scheduling em sex-sáb-dom, com pico de intensidade sexta 19h-21h, em vez de distribuir igual pelos 7 dias.

---

## Estrutura de campanhas criada (30/07/2026) — PAUSADA, pendente público + criativo

Criada via MCP Meta Ads na conta `1761647107927996`, aplicando o dayparting validado acima. Tudo em status PAUSED — nada gasta até ativação manual.

**Pixel usado:** `1282429353447824` (Pixel Mega Pastel Gourmet Pimentas, ativo). **Página:** `1620634384932968`.

### Campanha 1 — CONVERSÃO - COMPRA - Horários Validados (id `120252443055620579`)

**Reajustada em 30/07/2026 pra refletir 3 ofertas reais do cliente (antes era só bloco de horário genérico):**

| Ad Set | Oferta | Budget (lifetime, ago/2026) | Dias | Horário |
|---|---|---|---|---|
| SEXTA EM DOBRO (`120252443074230579`) | 2 pastéis + 2 caldos de cana — R$43,80 | R$ 275 | **Sexta (isolada)** | 18h-22h |
| PASTEL EM DOBRO (`120252443182180579`) | Pastel em dobro — R$35,90 | R$ 400 | Sáb/Dom | 17h-23h |
| PASTEL EM DOBRO (`120252443078350579`) | Pastel em dobro — R$35,90 | R$ 180 | Seg-Qui | 18h-22h |
| PASTEL UNIDADE (`120252443086020579`) | Unidade avulsa — R$16,90 | R$ 160* | Todos os dias | 11h-16h |

Total Compra: R$ 1.015 (mesmo total de antes, só redistribuído). Racional: sexta isolada porque é o dia mais forte sozinho (30% das compras, slot "sexta 20h" = 13 compras), e agora carrega a oferta exclusiva do cliente; fim de semana (Sáb+Dom, 44% das compras) e Seg-Qui usam a oferta de pastel em dobro R$35,90; teste de almoço usa a oferta de unidade avulsa R$16,90 (ticket menor, compatível com pedido individual de almoço).

*Ad set de almoço ajustado de R$45 (plano original) para R$160 — mínimo exigido pelo Meta (R$158,72) pra esse ad set entregar. Se não quiser gastar nesse teste, considerar removê-lo.

### Campanha 2 — TESTE TINTIM - Mensagem WhatsApp - Horários Validados (id `120252443056300579`)
| Ad Set | Budget (lifetime, ago/2026) | Dias | Horário |
|---|---|---|---|
| Tintim - Sex/Sáb/Dom 17h-23h (`120252443063950579`) | R$ 390 | Sex/Sáb/Dom | 17h-23h |
| Tintim - Seg-Qui 18h-22h (`120252443066020579`) | R$ 210 | Seg-Qui | 18h-22h |

**Pendências antes de ativar:**
- Substituir targeting placeholder (hoje: Brasil, 18-65 anos) pelo público geolocalizado real (raio 3-5km Pimentas/Guarulhos)
- Adicionar criativos (reaproveitar ângulos vencedores: "Tem fome de verdade", "Cancelou o pedido")
- Confirmar pausa dos criativos "Cloudflare" quebrados antes de qualquer ativação
- Ativar manualmente (tudo criado em PAUSED)

---
**Gerado por:** Vitor Barbosa (via análise MCP Meta Ads)
**Uso:** referência histórica para o go-live das campanhas — evita repetir testes já feitos e reaproveita ângulos validados.
