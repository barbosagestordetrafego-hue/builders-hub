
> ← [[galli|Galli]] · [[HOME]] · [[ROI-Wolves/INDEX|ROI Wolves]] · **Pesquisa Profunda**

# 07 — Fontes e Evidências
> Catálogo de todas as fontes usadas na KB da Galli. Separado por ferramenta e rodada.
> Legenda: FATO = dado verificável com link/documento; INFERÊNCIA = derivado logicamente de fatos; LACUNA = não encontrado / inconclusivo; VALIDAR = precisa confirmação com o cliente.

---

## Dados internos (pré-DR)

| Fonte | Conteúdo-chave | Tipo |
|-------|---------------|------|
| `CLAUDE.md` da Galli | Identidade, canais, métricas (CPL, CPM, CPC, CTR, click-to-lead), histórico Jan–Mai 2026, personas, estratégia | FATO (dado interno) |
| `calls/Toutchpoint Galli 30.04.md` | Transcrição real de check-in com Filipe (dono). Pressão por ROI, CRM tagging, WhatsApp direto, risco de churn | FATO (dado interno) |
| `calls/BrandStorm gALLI 11.05.MD` | Brainstorm interno V4. Estratégia de rastreamento por cupom, Dia dos Namorados, criativos | FATO (dado interno) |
| `docs/Contrato.md` | CNPJ, endereço (Av. Pres. Roosevelt 31, Dracena SP), valor contrato R$ 20.000 em 10x | FATO (dado interno) |

---

## DR-1 — Cliente, Posicionamento Digital e Região
> Gemini Deep Research · 2026-05-14 · Saída bruta: `bruto/gemini/dr-01-output.md`

| Dado/Inferência | Tipo | Síntese em |
|-----------------|------|-----------|
| Dracena: PIB per capita R$ 40.800 | FATO | `01-cliente-posicionamento-digital.md` |
| Dracena: polo regional para 10+ municípios da Alta Paulista | INFERÊNCIA (padrão regional) | `01-cliente-posicionamento-digital.md` |
| Homonímia: `lojagalli.com.br` (RS) + Giovanni Galli (PT) | FATO (domínio verificável) | `01-cliente-posicionamento-digital.md` |
| Criativos retail (peça + preço) > institucional em CTR | FATO (dado interno confirmado) | `01-cliente-posicionamento-digital.md` |
| 3 causas prováveis do CPL alto (R$ 37): LP fraca, público amplo, mix de criativos | INFERÊNCIA | `01-cliente-posicionamento-digital.md` |
| Campanha WhatsApp sem rastreamento UTM | FATO (dado interno) | `01-cliente-posicionamento-digital.md` |

---

## DR-2 — Produto, Oferta e Setor
> Gemini Deep Research · 2026-05-14 · Saída bruta: `bruto/gemini/dr-02-output.md`

| Dado/Inferência | Tipo | Síntese em |
|-----------------|------|-----------|
| Interior SP = 53,4% do consumo estadual | FATO (fonte citada no DR) | `02-mercado-setor-modelo-negocio.md` |
| Perfil "Caipira Cosmopolita" (tradicional + globalmente conectado) | INFERÊNCIA suportada por dados | `02-mercado-setor-modelo-negocio.md` |
| Sazonalidade agro: colheita soja Mar–Mai; milho Jun–Jul | FATO (calendário agrícola) | `02-mercado-setor-modelo-negocio.md` |
| Markup boutique varejo: 2,2x (120%) — deveria ser 3,0–3,5x para CK/premium | INFERÊNCIA (padrão setor) | `02-mercado-setor-modelo-negocio.md` |
| Calvin Klein BR: preços R$ 379–439 (calças jeans, camisas polo) | FATO (preços públicos) | `03-produto-servico.md` |
| Gosh: marca sem presença digital verificável como moda masculina adulta | LACUNA CRÍTICA | `03-produto-servico.md` |
| Algodão Pima (fio 2–3 longo) vs Egípcio vs comum | FATO (dado técnico da indústria) | `03-produto-servico.md` |
| Processo ideal de condicional: seleção prévia → prova em casa → devolução | FATO (benchmarks setor) | `03-produto-servico.md` |
| Locação de terno: R$ 150–400/dia (suit rental market) | INFERÊNCIA com fonte indireta | `03-produto-servico.md` |

---

## DR-3 — Consumidor
> Gemini Deep Research · 2026-05-14 · Saída bruta: `bruto/gemini/dr-03-output.md`

| Dado/Inferência | Tipo | Síntese em |
|-----------------|------|-----------|
| Gen Y: 74,7% compram beleza ≥ 1x/mês; Gen X: 60% | FATO (estudo citado) | `06-consumidor.md` |
| Gen Y: só 6% veem vaidade como "frescura" (vs 19% Gen X) | FATO (estudo citado) | `06-consumidor.md` |
| Relógio = principal acessório de status (Gen X 67%, Gen Y 57%) | FATO (estudo citado) | `06-consumidor.md` |
| No Dia dos Namorados, a mulher é a compradora principal | FATO (padrão setor) | `06-consumidor.md` |
| Calvin Klein segmentação 2025/2026: "Amor Business", "Amor Casual", "Amor Clássico" | FATO (campanha real CK) | `06-consumidor.md` |
| Homem do interior compra: vê IG → vai à loja → compra se vendedora convencer | INFERÊNCIA (padrão cultural documentado) | `06-consumidor.md` |
| Anúncio não fecha venda — gera intenção de visita | INFERÊNCIA (padrão setor + dado interno) | `06-consumidor.md` |
| Sazonalidade de caixa agro: compras grandes após colheita/recebimento | FATO (comportamento documentado) | `02-mercado-setor-modelo-negocio.md` |

---

## DR-4 — Concorrência
> Gemini Deep Research · 2026-05-14 · Saída bruta: `bruto/gemini/dr-04-output.md`

| Dado/Inferência | Fonte | Tipo | Síntese em |
|-----------------|-------|------|-----------|
| Outlet 360: app no Google Play | play.google.com | FATO | `04-concorrentes.md` |
| Enry Store: boutique multimarcas premium Dracena | Citado no DR | FATO | `04-concorrentes.md` |
| Estilo G: plus size 46–60, liderado por Maraisa e Fabio Mochiuti | impactonoticias.com.br | FATO | `04-concorrentes.md` |
| Hombre Prudente: pioneiro no condicional na região; marcas CK, Aramis, Ricardo Almeida | hombreprudente.lovable.app | FATO | `04-concorrentes.md` |
| Homem S/A: ajuste vitalício gratuito, alfaiataria interna, ebooks noivos, cashback | homemsa.com.br | FATO | `04-concorrentes.md` |
| Homem S/A: preços R$ 1.299–2.999 (costumes) / R$ 299–369 (camisas) | homemsa.com.br | FATO | `04-concorrentes.md` |
| Via Maso (Adamantina): e-commerce ativo, conceito cápsula | viamaso.com.br | FATO | `04-concorrentes.md` |
| Portage/Giovane D'Milano: fabricação própria | portageconfeccoes.com.br | FATO | `04-concorrentes.md` |
| Ingrid Caroline: 185k seguidores IG, embaixadora SHEIN | jorgezanoni.com.br | FATO | `04-concorrentes.md` |
| Nenhum concorrente tem barbearia integrada + moda | INFERÊNCIA (gap identificado) | `04-concorrentes.md` |
| "Dia do Noivo Galli" como oportunidade não explorada | INFERÊNCIA | `04-concorrentes.md` |

---

## Perplexity — Voz Social do Consumidor
> Perplexity · 2026-05-14 · Saída bruta: `bruto/perplexity/perplexity-output.md`

| Dado/Citação | Tipo | Síntese em |
|---|---|---|
| Outlet 360: Reclame Aqui 8,4–8,7/10 (ÓTIMO) | FATO COM LINK | `06-consumidor.md` |
| Calvin Klein: Reclame Aqui 8,8/10 (ÓTIMO) | FATO COM LINK | `06-consumidor.md` |
| Enry Store: zero presença digital encontrada | LACUNA CONFIRMADA | `04-concorrentes.md` |
| Gosh moda masculina adulta: zero menções verificáveis | LACUNA CRÍTICA | `03-produto-servico.md`, `06-consumidor.md` |
| Tíquete médio homem Dia dos Namorados: **R$ 434,42** | FATO COM LINK | `06-consumidor.md` |
| 54% homens brasileiros têm interesse por moda | FATO COM LINK | `06-consumidor.md` |
| 63% valorizam conforto > marca; 75% não exigem marca renomada | FATO COM LINK | `06-consumidor.md` |
| Citação real Outlet 360: "Loja extremamente séria e confiável... conquistou minha confiança." | CITAÇÃO REAL | `06-consumidor.md` |
| Citação real Reddit BR (hesitação premium): "Estava bem fora da minha faixa... quase comprei mesmo assim." | CITAÇÃO REAL | `06-consumidor.md` |
| Conteúdo Dia dos Namorados foca na mulher como recebedora — gap de conteúdo para compradora | LACUNA / OPORTUNIDADE | `06-consumidor.md` |

---

## Lacunas críticas a validar com o cliente

| Lacuna | Ação |
|--------|------|
| O que é a marca **Gosh**? Site, catálogo, país de origem | Perguntar diretamente ao Filipe |
| Grade de tamanhos Galli: até qual numeração? | Validar — Estilo G pode estar capturando plus size |
| Proporção compradores masculinos vs femininos na loja física | Validar — impacta segmentação de criativos |
| Filipe conhece a Ingrid Caroline? Já tentaram parceria? | Validar na próxima call |
| Clientes da Galli também compram em Prudente — o que buscam lá? | Validar — define o gap de posicionamento |
| Ticket médio real por categoria na Galli (CK vs Gosh vs outras) | Dado interno não disponível — pedir exportação CRM |
