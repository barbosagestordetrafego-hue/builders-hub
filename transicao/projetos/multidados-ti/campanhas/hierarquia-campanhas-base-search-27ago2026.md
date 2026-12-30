# Hierarquia de campanhas — Multidados TI

**Data:** 27/08/2026  
**Objetivo:** estruturar a melhor hierarquia de campanhas para gerar MQL, SQL e vendas usando Search + base propria + remarketing.  
**Contexto:** CRM para pre-vendas e vendas em incorporadoras/construtoras.

## Resposta curta

Nao, nao seria valido usar apenas Search.

Search deve ser o eixo de captura de demanda ativa, mas a Multidados tem uma vantagem que Search sozinho nao aproveita: base propria, lista de incorporadoras, visitantes, leads antigos, eventos, podcasts e autoridade de mercado. Para um B2B SaaS de alto ticket, a melhor estrategia e operar com hierarquia por temperatura:

1. **Base quente e remarketing** para reativar quem ja conhece a Multidados.
2. **Search fundo por ICP** para capturar quem ja esta procurando solucao.
3. **LinkedIn/Meta/YouTube com dor comercial** para criar consciencia em contas-alvo.
4. **Outbound/Apollo + midia de apoio** para transformar conta-alvo em conversa.
5. **Offline conversions** para ensinar os algoritmos com MQL, SQL e agendamento, nao so formulario.

## TOC — a restricao real

**Meta real:** gerar oportunidades qualificadas para CRM de pre-vendas e vendas, com chance real de reuniao e venda.

**Restricao dominante:** a conta nao esta sofrendo por falta de canais; esta sofrendo por falta de orquestracao entre canal, base, ICP e feedback comercial. Agosto tem leads confirmados, mas 0 agendamentos. Isso indica que a metrica de formulario nao pode ser o norte.

**O que mudar:** parar de ler campanha por CPL e passar a ler por `Lead -> MQL -> SQL -> Agendamento`.

**Para o que mudar:** um funil em camadas, onde cada campanha tem papel unico e a base da Multidados vira acelerador de decisao.

**Como causar a mudanca:** subir a hierarquia abaixo com tracking/offline conversions funcionando e revisao semanal de termos, dominios corporativos e status comercial.

## Hierarquia recomendada

### Camada 0 — Fundacao de mensuracao

Sem isso, qualquer campanha fica burra.

**Objetivo:** garantir que Meta, Google e ChatGPT Ads aprendam com qualidade real.

**Eventos minimos:**

- `Lead`
- `Lead Qualificado / MQL`
- `Agendamento`
- `SQL`
- `Venda`

**Regra:** formulario enviado nao pode ser a conversao principal de otimizacao depois da fase inicial. O algoritmo precisa receber MQL/agendamento via offline conversion.

**Acoes:**

- Validar n8n/offline conversions antes de escalar verba.
- Conferir se o token OAuth do Google nao esta caindo.
- Garantir UTMs por campanha, grupo, anuncio e keyword.
- Separar leads por origem: Search, Meta, base, remarketing, LinkedIn, evento, outbound.

**KPI que valida:** eventos de MQL/agendamento chegando corretamente no Google/Meta.

### Camada 1 — Base propria / publico quente

Essa deve ser a primeira camada ativada junto com Search, porque e onde a Multidados ja tem algum nivel de relacao.

**Fontes de publico:**

- Lista `incorporadoras-meta-upload-17jun.csv` com cerca de 104 contatos para upload no Meta.
- Lista maior de leads/backup/Growth Pack, quando validada.
- Visitantes da LP `lp.multidadosti.com.br/crm`.
- Engajados Instagram/Facebook/LinkedIn.
- Participantes de eventos, lives e podcasts.
- Leads antigos sem reuniao.
- Base de empresas que abriram conversa e nao avancaram.

**Campanhas:**

| Campanha | Plataforma | Publico | Papel | CTA |
|---|---|---|---|---|
| RMK Base ICP | Meta | Lista + engajados + visitantes | Reativar contas quentes | Diagnostico/Demo |
| RMK Prova Social | Meta/YouTube | Visitantes LP e video viewers | Reduzir objecao | Ver cases |
| Customer Match | Google Demand Gen/YouTube | Lista propria elegivel | Frequencia em contas conhecidas | Agendar demo |
| LinkedIn Matched | LinkedIn | Empresas/contatos da base, se volume permitir | Impactar decisor B2B | Conversa com especialista |

**Importante:** se a lista tiver so 104 contatos, ela nao sustenta campanha sozinha em Google/LinkedIn. Use como sinal, seed/lookalike/remarketing combinado, nao como unico publico.

**Mensagem:** "sua operacao comercial perde lead porque WhatsApp, SDR, ERP e contrato nao conversam".

**KPI que valida:** taxa de retorno a LP, custo por visita qualificada, MQL por base e agendamento por base.

### Camada 2 — Search fundo de funil

Search continua sendo prioridade, mas com funcao clara: capturar demanda ativa.

**Campanhas principais:**

| Ordem | Campanha | Por que existe | KPI |
|---:|---|---|---|
| 1 | Search Fundo — CRM Incorporadoras | Maior aderencia ao ICP e mensagem vertical | MQL/SQL |
| 2 | Search Fundo — CRM Construtoras | Isola quem constroi e vende direto, evitando corretor/imobiliaria | MQL/SQL |
| 3 | Search Fundo — Pre-vendas e Vendas | Captura dor de lead, WhatsApp, funil e venda transacional | MQL/Agendamento |
| 4 | Search Fundo — Concorrentes | Pega comparacao com CV CRM/Hypnobox, com verba menor | SQL |
| 5 | Search Marca — Multidados | Protege demanda existente e mede marca | CPL/MQL |

**Regra de match:** frase + exata no inicio. Ampla so com verba pequena e negativas agressivas.

**Negativas obrigatorias:** `funil de vendas` ampla, `central atendimento whatsapp`, `suporte whatsapp`, `zoho`, `bigin`, `curso`, `gratis`, `corretor autonomo`, `aluguel`, `clinica`, `agronegocio`.

**KPI que valida:** MQL rate minimo de 10% em 2 semanas. Se nao bater, o problema nao e "falta de campanha"; e LP/oferta/qualificacao/comercial.

### Camada 3 — Criacao de demanda em contas-alvo

Aqui entram Meta, YouTube, Demand Gen e LinkedIn. Nao e para jogar qualquer criativo B2B aberto; e para martelar dores especificas em decisores que ainda nao estao pesquisando no Google.

**Campanhas:**

| Campanha | Canal | Publico | Criativo | KPI |
|---|---|---|---|---|
| Dor Comercial | Meta/LinkedIn | Diretores comerciais, vendas, incorporadoras | Perda de leads, SLA, WhatsApp sem controle | Visita qualificada |
| Dor Operacional | Meta/YouTube | Operacoes/relacionamento | Retrabalho, historico, atendimento e contrato | Video view + LP view |
| ERP/Integração | Demand Gen/YouTube | Sinais de Sienge, TOTVS, Senior, UAU | "Integra com o ERP que voce ja usa" | Engajamento qualificado |
| Prova/Autoridade | Meta/LinkedIn | Base + semelhantes | Cases, logos, 40 anos se validado | Retorno a LP |

**O que nao fazer:** campanha de conversao fria ampla em Meta prometendo "CRM". Vai repetir o problema de lead ruim.

**KPI que valida:** crescimento de busca de marca, crescimento de visitantes recorrentes e MQL assistido por remarketing.

### Camada 4 — ABM leve com base + outbound + midia

Essa e a camada mais importante quando falamos daquela lista de base da Multidados.

**Logica:** a lista nao deve ser vista como "publico para campanha". Ela deve virar lista de contas-alvo.

**Fluxo recomendado:**

1. Segmentar a base em 3 grupos:
   - Incorporadoras/construtoras com fit alto.
   - Leads antigos/empresas que ja falaram com a Multidados.
   - Empresas que parecem fit, mas sem decisor identificado.
2. Subir lista para Meta como publico personalizado.
3. Rodar anuncios de dor/prova por 7 dias antes do contato ativo.
4. SDR/Comercial aborda a conta com referencia contextual:
   - "Estamos falando com incorporadoras que estao tentando organizar pre-vendas, WhatsApp e ERP..."
5. Quem abrir email, clicar, visitar LP ou engajar entra em remarketing de demo.
6. Quem virar MQL recebe sequencia de prova: case, demo curta, comparativo com CRM generico.

**Campanhas de apoio:**

| Campanha | Canal | Publico | Papel |
|---|---|---|---|
| ABM Aquecimento | Meta/LinkedIn | Lista de contas/contatos | Aquecer antes do SDR |
| ABM Prova | Meta/YouTube | Quem engajou da lista | Mostrar autoridade/cases |
| ABM Demo | Meta/Google RMK | Visitantes da lista | Converter em agenda |
| Outbound Assistido | Apollo/CRM | Contas aquecidas | Gerar conversa ativa |

**KPI que valida:** taxa de resposta do SDR, custo por conta engajada, reunioes marcadas por lista e SQL por conta-alvo.

### Camada 5 — Conteudo e evento como acelerador

Ebook pode existir, mas nao como eixo principal de Search fundo. Para Multidados, melhor usar conteudo como ativo de aquecimento e autoridade.

**Melhores ativos:**

- Diagnostico: "Onde sua incorporadora perde leads no pre-vendas?"
- Checklist: "7 pontos para saber se seu CRM acompanha a jornada ate o contrato"
- Mini-demo: WhatsApp + SLA + funil + ERP.
- Conteudo de evento/podcast com decisores do setor.
- Comparativo: CRM generico vs CRM para incorporadora.

**Uso por etapa:**

- Topo: diagnostico e dor.
- Meio: checklist/comparativo.
- Fundo: demo, case e conversa com especialista.

## Distribuicao de budget sugerida

Considerando referencia de R$200/dia:

| Camada | Canais | Percentual | Valor/dia | Motivo |
|---|---|---:|---:|---|
| Search fundo | Google Search | 45% | R$90 | Captura demanda ativa e valida intencao |
| Base/remarketing | Meta + Google RMK | 25% | R$50 | Acelera quem ja conhece ou esta na lista |
| Criacao de demanda | Meta/YouTube/Demand Gen | 20% | R$40 | Educa decisores fora da busca ativa |
| Concorrentes/testes | Search concorrentes + LinkedIn | 10% | R$20 | Fundo caro, mas pode gerar SQL bom |

Se o budget real cair abaixo de R$120/dia, cortar primeiro criacao de demanda fria e manter:

1. Search fundo.
2. Remarketing/base.
3. Marca.

## Estado atual vs recomendado

| Etapa | Estado atual | Recomendado | Gap |
|---|---|---|---|
| Topo | YouTube/Demand Gen existem, mas sem conversao direta clara | Topo por dor e autoridade, medindo visitantes qualificados | Falta leitura de assistencia |
| Meio | Remarketing/base aparecem como oportunidade, mas sem hierarquia central | Base + visitantes + engajados com prova social | Falta orquestracao com SDR |
| Fundo | Search existe, mas historico tem termo amplo e lead ruim | Search fundo por ICP, frase/exata e negativas fortes | Falta qualidade de intencao |
| Comercial | Leads chegam, mas agendamento trava | SDR prioriza contas aquecidas e MQLs por dominio/CNPJ/CNAE | Falta SLA/feedback de qualidade |
| Dados | Conversao por formulario pode enganar | Offline conversions por MQL, SQL e agendamento | Falta aprendizado correto |

## Sequencia de implementacao

### Hoje

- [ ] Validar se offline conversions estao funcionando.
- [ ] Subir Search Fundo: Incorporadoras, Construtoras, Pre-vendas/Vendas.
- [ ] Subir negativas obrigatorias.
- [ ] Subir publico de base no Meta com a lista de incorporadoras.
- [ ] Criar campanha Meta de remarketing/base com prova e CTA de diagnostico/demo.

### Essa semana

- [ ] Separar a base por tipo: cliente, lead antigo, prospect, incorporadora, construtora.
- [ ] Rodar campanha ABM de aquecimento para a base por 7 dias.
- [ ] Criar rotina SDR para abordar quem engajar/visitar LP.
- [ ] Ativar campanha de prova social para visitantes da LP.
- [ ] Criar painel semanal por origem: Lead, MQL, SQL, agendamento.

### Proximos 14 dias

- [ ] Avaliar Lead -> MQL por campanha.
- [ ] Pausar termos com clique e 0 qualidade.
- [ ] Expandir base com Apollo/listas de incorporadoras.
- [ ] Testar LinkedIn apenas se houver lista suficiente ou segmentacao por cargo/empresa.
- [ ] Criar LP/ancora mais especifica para pre-vendas/vendas se a LP atual ficar generica.

## Hierarquia final de campanhas

```text
FUNDO IMEDIATO
├── Google Search | CRM Incorporadoras
├── Google Search | CRM Construtoras
├── Google Search | Pre-vendas e Vendas
├── Google Search | Marca
└── Google Search | Concorrentes (verba menor)

BASE E REMARKETING
├── Meta | Base Incorporadoras SP
├── Meta | Visitantes LP CRM
├── Meta | Engajados redes sociais
├── Google/YouTube | Customer Match como sinal
└── LinkedIn | Matched/segmentacao por cargo se volume permitir

CRIACAO DE DEMANDA
├── Meta | Dor Comercial
├── Meta/YouTube | Prova Social
├── Demand Gen | ERP/Integracoes
└── Conteudo | Diagnostico, checklist e mini-demo

COMERCIAL ASSISTIDO
├── Apollo/Outbound | Contas aquecidas
├── SDR | Follow-up em ate 5 minutos para lead quente
├── CRM | Classificacao MQL/SQL
└── Offline conversions | Feedback para Google/Meta
```

## Criterio de decisao

Nao avaliar por CPL isolado.

**Manter/escalar campanha se:**

- Lead -> MQL acima de 10% em 2 semanas.
- Ha dominios corporativos e empresas com fit.
- Pelo menos parte dos leads gera conversa real com SDR.
- Search terms continuam dentro de incorporadora/construtora.

**Cortar/reduzir se:**

- Leads seguem vindo de Gmail/Hotmail sem empresa real.
- Termos puxam corretor, imobiliaria, curso, suporte ou atendimento generico.
- Campanha gera clique barato mas 0 MQL.
- Conversoes offline nao estao voltando para a plataforma.

## Minha recomendacao final

Subir Search e base juntos.

Se subir so Search, a Multidados depende apenas de demanda ativa existente, que no nicho e pequena. Se subir so base/Meta, tende a gerar interesse frio e lead ruim. A arquitetura mais forte e:

1. Search captura quem ja esta procurando.
2. Base e remarketing fazem frequencia e prova em quem ja conhece.
3. Meta/YouTube/LinkedIn criam consciencia nas contas certas.
4. SDR aborda contas aquecidas.
5. Offline conversions ensinam o algoritmo com MQL/SQL/agendamento.

Essa e a forma mais curta de transformar lista em pipeline, nao so em impressao.
