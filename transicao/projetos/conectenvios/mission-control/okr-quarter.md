# OKR 2026 — Q3 (Jul–Set)

**Status:** Setembro/2026 — mês 3 de 3 (Jul=estrutura ✅ | Ago=otimização ✅ | **Set=escala condicionada à qualidade da medição**). Pivot estratégico formalizado no Replanejamento de Quarter (08/07): sai de "volume de leads" e entra "taxa lead→MQL + faturamento/CAC/LTV". Budget **congelado** desde 08/07 até a qualificação melhorar.

**Fonte:** `checkins/Replanejamento de Quarter 08.07.26.md` + `PLANO-ACAO-Q3-2026-PILARES.md` + `campanhas/mql-sql-julho/resumo-mql-sql-julho.md`

## Objetivo Geral
Subir taxa lead→MQL de 15% para 40-60% (mesmo com menos cadastros brutos); consolidar faturamento Sistema em R$2.000+/semana consistente; manter/qualificar Pontos.

## Key Results Q3

| KR | Métrica | Baseline (jun) | Target Q3 | Real (jul, dados reais) | Status |
|---|---|---|---|---|---|
| KR1: Taxa lead→MQL (Sistema) | MQL→SQL | 15% | 40-60% | **6,25%** (80 MQL → 5 SQL) | 🔴 Piorou, não melhorou |
| KR2: Taxa MQL→Ganho (Pontos) | Negociação→Ganho | ~15% estimado | subir | **10%** (50 MQL → 5 Ganho, 01-21/07) | 🔴 Abaixo do esperado |
| KR3: Faturamento Sistema/semana | R$/semana | volátil (R$0-8,2k) | R$2.000+ consistente | ~R$19.000/mês jul (~R$4.750/sem) — perto mas mês fechou no vermelho | 🟡 Ambíguo — investigar |
| KR4: Budget | Investimento/mês | R$2.000 | congelado até KR1 melhorar | R$2.000, sem aumento formalizado | ✅ Trava respeitada |
| KR5: Google Sistema — keywords transportadora | Ad groups ativos | 0 | 2+ dedicados | 2 ativos desde 28/07 ("Comparação de Transportadoras" + "Alto Volume") | ✅ Lançado, aguardando 45 dias de leitura |
| KR6: Root cause inativos mapeado | Causa identificada | Integrações (11/06) | Refinar + agir | Refinado 21/07: fricção de cadastro é causa primária (15+ campos) | ✅ Mapeado, ação de ativação/medição segue pendente |

## Leitura crítica dos dados reais de julho

O KR1 (lead→MQL) **piorou** em vez de melhorar desde o pivot: 94% dos 80 cadastros de Sistema em julho seguem em "Boas-Vindas" sem nenhum envio. A pior semana (12-18/07, 23 cadastros) teve **zero conversão**. Isso reforça que o gargalo é do lado do produto/cadastro da Conect (fricção, sem integração), não de volume ou qualidade de mídia — antes de qualquer discussão de budget, essa é a conversa a ter com Gabi/Daiane.

Nenhuma das duas planilhas de julho tem UTM/origem por linha — não dá pra saber qual campanha específica gerou os 5 SQL de Sistema ou os 5 Ganho de Pontos. Pedir à Gabi export do Pipefy com origem/UTM por negociação na próxima rodada.

**Achado crítico sobre o KR4 (budget):** o número de investimento Meta usado até agora na Growth Pack (R$164,21/jul) está muito abaixo do gasto real da conta (R$886,83/jul, puxado direto do Meta MCP) — o pull automático via Windsor está errado. Qualquer decisão de budget baseada na Growth Pack até 05/08 deve ser revalidada com o número real.

## Funil necessário para meta varejo (referência, JC)
Meta declarada por JC: R$7.000/dia = 85 envios/dia adicionais no varejo (não é meta formal do quarter, é visão de sócio de longo prazo).

## Leitura de setembro (atualizada 14/09)

- **Growth Pack:** as abas de Sistemas e Pontos não apresentam coluna de setembro; MQL, SQL e faturamento de setembro estão **não disponíveis**, não são zero.
- **Google Sistemas:** na janela 07–13/09, a PMax reportou 14 conversões. O número ainda não pode ser tratado como primeiro envio ou receita.
- **Meta Sistemas:** na mesma janela, reportou 3 leads. A reconciliação entre plataforma, CRM e usuários ativos ainda depende dos dados semanais da Conect.
- **Dados viáveis agora:** Gabriela informa semanalmente quantidade de envios e receita; falta acrescentar a data do primeiro envio. Origem/UTM histórica desde fevereiro não existe e não é recuperável.
- **Tracking daqui para frente:** a atribuição por campanha será implementada a partir do novo rastreamento; até lá, é possível medir qualidade agregada, não receita por campanha.
- **Pontos:** a integração aparenta estar normal na semana recente; permanece uma validação específica sobre a API rejeitar identificadores alfanuméricos como `455 Loja 2`.
- **Acesso Meta:** resolvido em 14/09/2026.

## Leitura de agosto (atualizada 13/08)

- **🟢 CPL de Sistema normalizou:** o susto de ~R$36-38 (início de ago) era ruído de início de mês, não tendência. Semana de 06-12/08 fechou em **CPL R$22** (R$150 investidos, 7 leads) — de volta ao patamar de fim de julho, ajudado pela campanha PMax nova (baratear CPM via mais impressão mantendo o CTR).
- **🟢 Ação de elevação da restrição já começou do lado Conect:** o diagnóstico TOC de 06/08 nomeou a fricção do formulário (15+ campos) como a restrição do sistema. Na call de 13/08, Gabi confirmou que o cadastro de Sistema **já foi reduzido pra só e-mail + nome** no primeiro passo — a ação #1 de elevação recomendada já foi executada, sem precisar de escalada formal. Falta agora medir se isso sobe a taxa de conclusão de cadastro — ainda **SEM DADO**, mesmo blocker de visão de produção.
- **🆕 Novo gargalo aparecendo um passo antes:** JC nomeou que 254 cliques na semana geraram só 7 leads — clique→cadastro virou o ponto de atenção mais imediato, ao lado (não no lugar) da fricção pós-cadastro. Ainda não quantificado como taxa formal, mas é o próximo item a medir.
- **🟡 Gap de UTM/origem:** a atribuição por campanha está sendo construída agora; o histórico anterior não armazenava a informação e não pode ser recuperado.
- **Duas datas que mudam o quarter:** em **18/08** entram no ar o CRM próprio da Conect e o disparo de mensagem por WhatsApp — mas Gabi corrigiu em 13/08 que esse CRM é ferramenta interna de atendimento, **não** a rota de dados de produção que a V4 pede desde maio (TI segue sem previsão pra isso). A cotação e a geração de etiqueta por WhatsApp sem cadastro seguem sendo a maior chance de destravar o root cause.
- **Remarketing:** acesso à Página do Meta foi resolvido em 14/09; Customer Match do Google continua bloqueado pela necessidade de upload/aceite na interface.
- **Nova cadência:** check-ins passam a ser semanais (toda quarta 11h), com JC presente e pedindo foco só em estratégia — deve acelerar a velocidade de leitura desses KRs daqui pra frente.

## Fonte
Replanejamento de Quarter 08/07/2026 + Check-in 22/07/2026 + dados MQL/SQL julho processados 05/08/2026 + Check-in 05/08/2026 + Check-in 13/08/2026.

**Último update:** 14/09/2026.
