# Campanha ChatGPT Ads -- Multidados TI

**Data:** 13/08/2026
**Status:** Pronta para subir no ChatGPT Ads Manager
**Pixel:** `LSCoA4ojyd6mg3ZKks3LYM` (client-side + CAPI operacionais desde 12/08)
**LP destino:** `https://lp.multidadosti.com.br/crm`

---

## Estrutura geral

| Campo | Valor |
|---|---|
| Objetivo | Conversoes (Website Conversions) |
| Evento de otimizacao | `lead_created` (pixel) |
| Orcamento total | R$ 30-50/dia (split entre os 3 conjuntos abaixo) |
| Pais | Brasil |
| Idioma | Portugues |

---

## CONTEXT HINTS (usar estas, nao as keywords listadas nos conjuntos abaixo)

O ChatGPT Ads nao usa keyword. O campo do painel se chama **context hints**, fica no nivel do conjunto (ad group), e o match e semantico contra a conversa inteira, cruzado com LP, titulo e copy do anuncio. Hint e **frase descrevendo a situacao do comprador, na voz dele**, nao termo de busca.

Regra: 5 a 15 hints por conjunto, todas variando a mesma combinacao Audiencia + Intencao + Topico. Uma audiencia por conjunto, nunca misturar. As listas de keywords nos conjuntos abaixo ficam como registro do raciocinio, mas **nao devem ser coladas no painel**.

### Conjunto 1 -- ICP Incorporadoras e Construtoras

1. Diretor comercial de incorporadora de medio porte avaliando trocar de CRM porque o atual nao conversa com o ERP da obra
2. Gestor de incorporadora comparando CRM imobiliario que cubra da reserva da unidade ate a entrega das chaves, nao so o funil de vendas
3. Incorporadora com 5 a 50 empreendimentos ativos tentando unificar comercial, pos-venda e financeiro que hoje rodam em sistemas separados
4. Construtora avaliando software de gestao de vendas com espelho de unidades e controle de reservas em tempo real
5. Diretor de incorporadora cansado de controlar vendas em planilha e querendo sistema integrado ao Sienge ou ao TOTVS
6. Empresa de construcao civil pesquisando alternativa ao CRM atual que para na assinatura do contrato
7. Incorporadora de medio porte querendo saber quanto custa implantar um CRM imobiliario e em quanto tempo entra em operacao
8. Gestor de vendas de incorporadora avaliando CRM que centralize corretores, imobiliarias parceiras e time interno na mesma base

### Conjunto 2 -- Pos-Venda Imobiliario

1. Gerente de relacionamento de incorporadora tentando organizar chamados de assistencia tecnica pos-entrega que hoje chegam por WhatsApp
2. Incorporadora com reclamacoes no Reclame Aqui sobre pos-obra procurando como responder antes do caso escalar
3. Construtora querendo digitalizar vistoria de entrega de imovel com checklist, foto e assinatura eletronica
4. Responsavel pelo SAC de construtora buscando controlar SLA de chamados de garantia e assistencia tecnica
5. Incorporadora que entrega empreendimento nos proximos meses e precisa estruturar o processo de entrega de chaves
6. Gestor de pos-venda imobiliario procurando portal do cliente que reduza ligacao no call center
7. Construtora com volume alto de ocorrencias pos-obra querendo classificar prioridade e escalonar pro time certo
8. Diretor de incorporadora preocupado com a reputacao da marca por causa de reclamacao de cliente na entrega

### Conjunto 3 -- Cobranca e Financeiro

1. Diretor financeiro de incorporadora com inadimplencia na carteira propria procurando regua de cobranca automatizada
2. Construtora que financia direto ao cliente querendo automatizar cobranca de parcelas por WhatsApp e e-mail
3. Incorporadora avaliando sistema que integre negativacao no SPC e Serasa ao controle de contas a receber
4. Gestor financeiro de incorporadora sem visibilidade do fluxo de caixa dos recebiveis dos empreendimentos
5. Construtora com processo manual de renegociacao de divida de cliente querendo historico centralizado
6. Empresa do setor imobiliario procurando como reduzir inadimplencia antes do vencimento da parcela
7. Diretor financeiro de incorporadora avaliando software de gestao de recebiveis integrado ao ERP da empresa

### Conjunto 4 -- ICP Construtoras (isolado de Incorporadoras)

**Motivo (20/08):** Conjunto 1 misturava incorporadoras e construtoras no mesmo ad group. Com 3 conversoes / R$72 investidos, as 3 vieram de imobiliarias/corretoras -- fora do ICP (Multidados vende pra quem constroi e vende direto, nao pra quem intermedia revenda de terceiro). Hint generica de "imobiliario" atrai corretor autonomo, exatamente o erro ja mapeado na tabela abaixo. Isolar construtora com hint que deixa explicito "constroi e vende direto" pra nao puxar corretagem.

1. Construtora que constroi e vende direto as proprias unidades avaliando CRM pra parar de depender de planilha
2. Diretor comercial de construtora incorporadora de medio porte comparando sistema que cubra da reserva ate a entrega das chaves
3. Construtora com obra propria em andamento querendo unificar vendas, pos-obra e cobranca de parcela numa unica plataforma
4. Empresa de construcao civil que vende unidades diretamente ao cliente final pesquisando CRM integrado ao Sienge ou TOTVS
5. Construtora de medio porte (nao corretora) avaliando trocar de sistema porque o atual nao acompanha a obra ate a chave
6. Diretor de construtora com varios empreendimentos proprios simultaneos buscando espelho de unidades em tempo real
7. Construtora que financia direto ao comprador avaliando CRM com cobranca integrada e SPC/Serasa
8. Gestor comercial de construtora (produtora do imovel, nao imobiliaria de revenda) comparando CRM de vendas com pos-venda

### Erros a evitar (fonte: guias de context hints, ago/2026)

| Erro | Por que quebra |
|---|---|
| Hint generica ("melhor CRM imobiliario") | Compete com todo mundo e traz corretor autonomo, nao ICP |
| Keyword solta em vez de frase | O match e semantico sobre a conversa, keyword desperdica o sinal |
| Misturar audiencias no mesmo conjunto | Borra a identidade do ad group e piora a relevancia |
| Hint que nao bate com a copy do anuncio | O sistema cruza hint, titulo, copy e LP; desalinhamento derruba entrega |
| Jargao interno em vez do vocabulario do comprador | Incorporadora nao busca "solucao modular end-to-end" |

> **Alerta de alinhamento de LP:** os 3 conjuntos apontam pra `lp.multidadosti.com.br/crm`. Pro Conjunto 1 esta certo. Pros Conjuntos 2 e 3 a LP fala de CRM enquanto a hint fala de pos-venda e de cobranca, e o proprio sistema usa a LP como sinal de relevancia. Se pos-venda e cobranca nao performarem, a primeira hipotese e desalinhamento de LP, nao copy fraca.

---

## Conjunto 1 -- CRM para Incorporadoras e Construtoras (ICP principal)

**Budget:** R$ 15-20/dia
**Contexto de segmentacao (topics/keywords):** CRM para incorporadoras, CRM para construtoras, software para incorporadoras, ERP para incorporadoras, sistema de gestao imobiliaria, CRM imobiliario, gestao de vendas incorporadora, espelho de unidades, funil de vendas incorporadora, CRM integracao Sienge, CRM integracao TOTVS

### Anuncio 1A -- Jornada completa

**Titulo:** CRM para Incorporadoras -- Do Lead ate a Cobranca
**Texto:**
Plataforma completa para incorporadoras de medio e grande porte. Pra-venda com IA, pos-venda com vistoria digital, cobranca integrada com SPC e Serasa. Tudo na mesma base, sem integrar 5 sistemas diferentes. Even e Trisul na bolsa de valores usam. Implantacao em 30 dias.
**CTA:** Agendar demonstracao
**URL:** `https://lp.multidadosti.com.br/crm?utm_source=chatgpt&utm_medium=cpc&utm_campaign=fundo_crm_incorporadoras&utm_content=jornada_completa`

### Anuncio 1B -- Integracao ERP

**Titulo:** CRM que Integra com o ERP que Voce Ja Usa
**Texto:**
Sienge, TOTVS, UAU, Mega, Senior, SAP, VIMOB e Siecon. A Multidados integra com 8 ERPs imobiliarios. Seu time comercial, pos-venda e financeiro trabalham numa tela so, sincronizados em tempo real com o ERP. 40 anos de especialista em quem constroi o Brasil.
**CTA:** Agendar demonstracao
**URL:** `https://lp.multidadosti.com.br/crm?utm_source=chatgpt&utm_medium=cpc&utm_campaign=fundo_crm_incorporadoras&utm_content=integracao_erp`

### Anuncio 1C -- Alternativa ao concorrente

**Titulo:** Alternativa ao CV CRM com Cobranca e Pos-Venda Integrados
**Texto:**
Seu CRM atual para na venda. A Multidados vai ate a entrega das chaves, a assistencia tecnica e a cobranca com SPC e Serasa. Integra com Reclame Aqui: reclamacao vira ticket automatico antes de viralizar. Cases com Even, Trisul e Helbor.
**CTA:** Comparar solucoes
**URL:** `https://lp.multidadosti.com.br/crm?utm_source=chatgpt&utm_medium=cpc&utm_campaign=fundo_crm_incorporadoras&utm_content=alternativa_concorrente`

---

## Conjunto 4 -- CRM para Construtoras (isolado, nao imobiliaria)

**Budget:** R$ 10-15/dia (retirar do Conjunto 1, que fica so com incorporadoras)
**Contexto de segmentacao (topics/keywords):** CRM para construtoras, software para construtoras, construtora que vende direto, sistema de vendas para construtora, gestao de obra e vendas, construtora incorporadora, CRM integracao Sienge construtora, CRM integracao TOTVS construtora

### Anuncio 4A -- Constroi e vende direto

**Titulo:** CRM para Construtoras (22 chars)
**Texto:** Pra quem constroi e vende direto. (33 chars)
**CTA:** Agendar demonstracao
**URL:** `https://lp.multidadosti.com.br/crm?utm_source=chatgpt&utm_medium=cpc&utm_campaign=fundo_crm_construtoras&utm_content=constroi_vende_direto`

### Anuncio 4B -- Fim da planilha

**Titulo:** Chega de Planilha de Obra (25 chars)
**Texto:** Vendas, pos-obra e cobranca num so lugar. (41 chars)
**CTA:** Agendar demonstracao
**URL:** `https://lp.multidadosti.com.br/crm?utm_source=chatgpt&utm_medium=cpc&utm_campaign=fundo_crm_construtoras&utm_content=fim_planilha`

### Anuncio 4C -- Integracao ERP

**Titulo:** Integra ao Seu ERP (19 chars)
**Texto:** Ja sincroniza com o ERP que voce usa. (37 chars)
**CTA:** Agendar demonstracao
**URL:** `https://lp.multidadosti.com.br/crm?utm_source=chatgpt&utm_medium=cpc&utm_campaign=fundo_crm_construtoras&utm_content=integracao_erp`

> **Correcao 20/08:** o campo Descricao do ad builder aceita ate 100 caracteres (limite duro), mas o aviso "texto pode ser truncado em alguns posicionamentos" nao segue contagem simples de caracteres -- parece ligado a largura visual renderizada. Evidencia: "Vendas, pos-obra e cobranca num so lugar." (41 chars, sem sigla) passou sem aviso; "Sincronizado com seu ERP em tempo real." (39 chars, com sigla ERP) disparou o aviso. Hipotese: maiusculas/siglas (ERP, TOTVS, SPC) ocupam mais largura que minusculas, entao duas siglas na mesma frase curta estoura antes do limite de caracteres normal. Regra pratica: titulo ~20 chars, descricao ~30-35 chars, evitar empilhar 2+ siglas na mesma frase. O contador ao vivo do painel e a fonte final de verdade, nao uma contagem de caracteres calculada fora dele.

---

## Conjunto 2 -- Pos-Venda Imobiliario (carro-chefe, diferencial unico)

**Budget:** R$ 10-15/dia
**Contexto de segmentacao (topics/keywords):** pos-venda imobiliario, assistencia tecnica pos-obra, vistoria de imovel, entrega de chaves incorporadora, SAC incorporadora, atendimento ao cliente construtora, chamados pos-entrega, CRM pos-venda, Reclame Aqui incorporadora, portal do cliente incorporadora, gestao de ocorrencias construtora

### Anuncio 2A -- Entrega de chaves

**Titulo:** Entregue Chaves Sem Virar Refem do WhatsApp
**Texto:**
Checklist de vistoria digital com foto, prazo e assinatura eletronica. Historico completo do cliente desde o lead. Assistencia tecnica com IA que classifica prioridade e escalona pro time certo. Portal do cliente que reduz ligacoes no call center. 40 anos fazendo isso para incorporadoras como Even e Trisul.
**CTA:** Agendar demonstracao
**URL:** `https://lp.multidadosti.com.br/crm?utm_source=chatgpt&utm_medium=cpc&utm_campaign=fundo_pos_venda&utm_content=entrega_chaves`

### Anuncio 2B -- Reclame Aqui (diferencial exclusivo)

**Titulo:** Reclamacao no Reclame Aqui Vira Ticket Automatico no Seu CRM
**Texto:**
A Multidados detecta postagem negativa no Reclame Aqui e abre chamado de SAC antes do cliente ligar. Nenhum outro CRM imobiliario faz isso. SLA controlado, workflow automatizado, Power BI integrado. Seu Gerente de Relacionamento ve tudo numa tela.
**CTA:** Conhecer a solucao
**URL:** `https://lp.multidadosti.com.br/crm?utm_source=chatgpt&utm_medium=cpc&utm_campaign=fundo_pos_venda&utm_content=reclame_aqui`

---

## Conjunto 3 -- Cobranca e Financeiro (gap que nenhum concorrente comunica)

**Budget:** R$ 5-10/dia
**Contexto de segmentacao (topics/keywords):** sistema de cobranca para incorporadora, gestao de inadimplencia construtora, regua de cobranca automatizada, integracao SPC Serasa, cobranca recorrente imobiliaria, fluxo de caixa incorporadora, contas a receber construtora, renegociacao de divida imobiliaria

### Anuncio 3A -- Regua de cobranca

**Titulo:** Regua de Cobranca que Age Antes do Vencimento
**Texto:**
Disparos automaticos por WhatsApp, email e SMS baseados no comportamento do cliente. Dashboard de inadimplencia em tempo real. Integracao com SPC, Serasa e o ERP que voce ja usa. Historico de renegociacoes num lugar so. O Diretor Financeiro ve o fluxo de caixa sem pedir relatorio.
**CTA:** Agendar demonstracao
**URL:** `https://lp.multidadosti.com.br/crm?utm_source=chatgpt&utm_medium=cpc&utm_campaign=fundo_cobranca&utm_content=regua_cobranca`

### Anuncio 3B -- Ciclo completo

**Titulo:** Do Contrato Assinado ate a Ultima Parcela Paga
**Texto:**
A maioria dos CRMs para na venda. A Multidados acompanha o cliente da reserva ate a quitacao: contratos com assinatura eletronica, comissoes automaticas, cobranca integrada com SPC e Serasa. Tudo sincronizado com Sienge, TOTVS ou o ERP que voce usa.
**CTA:** Falar com especialista
**URL:** `https://lp.multidadosti.com.br/crm?utm_source=chatgpt&utm_medium=cpc&utm_campaign=fundo_cobranca&utm_content=ciclo_completo`

---

## ANUNCIOS DENTRO DO LIMITE (versao pronta pra colar -- 14/08)

As copies acima estao acima do limite do ChatGPT Ads (titulo 16-24 chars, copy 32-48 chars conforme doc OpenAI de jun/2026). Servem como briefing e como base pra LP, mas o ad builder recusa. Use as versoes abaixo no painel.

### Conjunto 1 -- ICP Incorporadoras

| Ad | Titulo (chars) | Copy (chars) | utm_content |
|---|---|---|---|
| 1A | `CRM para Incorporadoras` (23) | `Do lead à cobrança na mesma plataforma.` (39) | jornada_completa |
| 1B | `CRM que Integra ao ERP` (22) | `Sienge, TOTVS, UAU, Mega, Senior e SAP.` (39) | integracao_erp |
| 1C | `Seu CRM Para na Venda?` (22) | `O nosso vai até a entrega das chaves.` (37) | alternativa_concorrente |

### Conjunto 2 -- Pos-Venda Imobiliario

| Ad | Titulo (chars) | Copy (chars) | utm_content |
|---|---|---|---|
| 2A | `Pós-Venda Imobiliário` (21) | `Vistoria digital, foto, prazo e assinatura.` (43) | entrega_chaves |
| 2B | `Reclame Aqui Vira Ticket` (24) | `Chamado automático antes do cliente ligar.` (42) | reclame_aqui |
| 2C | `Assistencia com IA` (19) | `Classifica e prioriza o chamado.` (33) | assistencia_ia |

### Conjunto 3 -- Cobranca e Financeiro

| Ad | Titulo (chars) | Copy (chars) | utm_content |
|---|---|---|---|
| 3A | `Cobrança Automatizada` (21) | `Régua por WhatsApp, e-mail e SMS. Com SPC.` (42) | regua_cobranca |
| 3B | `Da Reserva à Quitação` (21) | `Contrato, comissão e cobrança num sistema.` (42) | ciclo_completo |
| 3C | `Cobranca no WhatsApp` (21) | `Disparo automatico antes do vencimento.` (40) | cobranca_whatsapp |

> **Padrao validado em produção (20/08):** titulo curto ~18-22 chars, frase simples sem pontuação e sem empilhar 2+ siglas maiúsculas (ERP, TOTVS, SPC) na mesma frase, descrição ~30-40 chars. Linhas 3A/3B acima ("Régua por WhatsApp, e-mail e SMS. Com SPC." / "Contrato, comissão e cobrança num sistema.") ainda não foram testadas ao vivo e têm sigla (SPC) — se o painel avisar truncamento, aplicar o mesmo ajuste feito no 4C.

### Variantes B (trocar quando CTR < 0,5% em 7 dias)

| Ad | Titulo | Copy |
|---|---|---|
| 1A-v2 | `CRM de Incorporadora` (20) | `Especialista há 40 anos. Even e Trisul.` (39) |
| 1B-v2 | `Integra ao Seu Sienge` (21) | `E ao TOTVS. Sincronizado em tempo real.` (39) |
| 1C-v2 | `CRM que Não Para na Venda` (25→usar `CRM Além da Venda` 17) | `Pós-obra, assistência e cobrança juntos.` (40) |
| 2A-v2 | `Entrega de Chaves` (17) | `Sem virar refém do grupo de WhatsApp.` (37) |
| 2B-v2 | `Antes de Viralizar` (18) | `Reclame Aqui vira chamado automático.` (37) |
| 3A-v2 | `Inadimplência à Vista` (21) | `Dashboard em tempo real. SPC e Serasa.` (38) |
| 3B-v2 | `Contrato até Quitação` (21) | `Assinatura, comissão e régua num lugar.` (39) |

### Especificacoes de criativo (doc OpenAI, ago/2026)

| Campo | Regra |
|---|---|
| Titulo | 16-24 caracteres |
| Copy | 32-48 caracteres |
| Imagem | quadrada 1:1, minimo 256x256, exportar 1024x1024, JPG/PNG/WEBP |
| Favicon | logo Multidados quadrado |
| Nome do anunciante | Multidados TI |
| Obrigatorios | anunciante, favicon, titulo, copy, imagem, URL |

> Limites de caracteres divergem entre fontes (doc OpenAI 16-24/32-48; agencias reportam 30/60). As copies acima cabem no limite mais restrito, entao funcionam nos dois casos. Confirmar no contador ao vivo do ad builder.

---

## Parametros UTM consolidados

| Conjunto | utm_source | utm_medium | utm_campaign | utm_content |
|---|---|---|---|---|
| 1A | chatgpt | cpc | fundo_crm_incorporadoras | jornada_completa |
| 1B | chatgpt | cpc | fundo_crm_incorporadoras | integracao_erp |
| 1C | chatgpt | cpc | fundo_crm_incorporadoras | alternativa_concorrente |
| 2A | chatgpt | cpc | fundo_pos_venda | entrega_chaves |
| 2B | chatgpt | cpc | fundo_pos_venda | reclame_aqui |
| 3A | chatgpt | cpc | fundo_cobranca | regua_cobranca |
| 3B | chatgpt | cpc | fundo_cobranca | ciclo_completo |
| 4A | chatgpt | cpc | fundo_crm_construtoras | constroi_vende_direto |
| 4B | chatgpt | cpc | fundo_crm_construtoras | fim_planilha |
| 4C | chatgpt | cpc | fundo_crm_construtoras | integracao_erp |

---

## Nomenclatura no painel

| Nivel | Nome |
|---|---|
| Campanha | `[V4] [ChatGPT] [FUNDO] CRM Incorporadoras` |
| Conjunto 1 | `[CJ1] ICP Incorporadoras` (renomear -- ver nota abaixo) |
| Conjunto 2 | `[CJ2] Pos-Venda Imobiliario` |
| Conjunto 3 | `[CJ3] Cobranca e Financeiro` |
| Conjunto 4 | `[CJ4] ICP Construtoras` |

> **Se o Conjunto 1 ja estiver no ar:** renomear pra `[CJ1] ICP Incorporadoras`, remover as hints/context de construtora dele e realocar esse budget pro Conjunto 4 novo -- nao deixar os dois competindo pelo mesmo publico.

---

## Checklist de subida

- [ ] Entrar no ChatGPT Ads Manager (ads.chatgpt.com)
- [ ] Criar campanha com objetivo Website Conversions
- [ ] Selecionar pixel `LSCoA4ojyd6mg3ZKks3LYM` e evento `lead_created`
- [ ] Criar os 3 conjuntos com as keywords de contexto listadas
- [ ] Colar os 7 anuncios com as URLs exatas (UTMs ja incluidas)
- [ ] Definir budget por conjunto (total R$30-50/dia)
- [ ] Pais: Brasil / Idioma: Portugues
- [ ] Revisar preview dos anuncios
- [ ] Ativar

## Validacao pos-subida

- [ ] Abrir LP via link do anuncio e confirmar UTMs no GA4 Tempo Real (G-FJ4FF73GK0)
- [ ] Confirmar `page_viewed` no ChatGPT Ads Manager (aba Conversions)
- [ ] Enviar formulario teste e confirmar `lead_created` no painel
- [ ] Monitorar primeiros 3 dias: CTR, CPC, impressoes por conjunto
- [ ] Checkpoint 7 dias: comparar CPL por conjunto e pausar o pior

## Regras de otimizacao (primeiros 14 dias)

| Regra | Acao |
|---|---|
| Conjunto com CPL > R$300 em 7 dias | Pausar e realocar budget |
| Anuncio com CTR < 0.5% em 7 dias | Substituir copy |
| Conjunto sem impressao em 3 dias | Ampliar keywords de contexto |
| Lead com email corporativo | Sinal positivo, manter conjunto |
| Lead sem email corporativo (gmail/hotmail) | Nao pausar por isso, mas monitorar taxa |

---

## Nota sobre budget

O budget aprovado da conta e ~R$200/dia. Google Ads consome ~R$130-145/dia (Search + YouTube + Demand Gen). Meta consome ~R$50/dia (quando ativo). ChatGPT Ads entra como canal incremental.

Opcoes:
1. **Conservador:** R$30/dia (15+10+5) tirando de Meta que esta com entrega zero
2. **Moderado:** R$50/dia pedindo aumento de budget ao Neto na proxima call
3. **Agressivo:** nao recomendado antes de validar o canal

Recomendacao: opcao 1 (realocar da Meta travada). Nao faz sentido aportar verba nova num canal nao validado com o saldo do budget order esgotando entre 28/08 e 01/09.
