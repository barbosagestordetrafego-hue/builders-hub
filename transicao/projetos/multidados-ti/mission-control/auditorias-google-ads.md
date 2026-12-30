
> ← [[multidados-ti|Multidados TI]] · [[HOME]] · [[ROI-Wolves/INDEX|ROI Wolves]]

# Histórico de Auditorias — Google Ads (Multidados TI)

Registro de rodadas da skill `gt-auditoria-google-ads`. A auditoria estrutural completa de 04/08/2026 (com execução de limpeza) está em `checkins/2026-08-04-execucao-limpeza-google-ads.md` — este arquivo passa a ser o índice vivo a partir daqui.

---

## Auditoria 19/08/2026 — foco últimos 7 dias (12-18/08)

**Camadas avaliadas:** Mensuração ✅ · Campanhas ✅ · Palavras-chave/intenção ✅ · Anúncios ✅ · Negócio (via KB, não recoletado) · Comercial (via mission-control, dado de 17-18/08, não recoletado) · **Página de destino — não avaliada, falta dado/print**

**Fonte dos dados:** API Google Ads v23, query direta via script Node reutilizando credenciais do `.env` (mesmo padrão do CLI da skill `gt-puxa-dados-consolidados`, mas com breakdown por campanha/keyword/termo/anúncio que o CLI não cobre).

**Resumo do período:** gasto R$373,46 · impressões 6.856 · cliques 100 · **conversões: 0** (todos os 7 dias, todas as ações de conversão).

### Diagnósticos

1. **[ALTA] Zero conversões em 7 dias corridos, incluindo a automação offline (GCLID)** — natureza: tracking (hipótese, a confirmar) / comercial (hipótese alternativa). Nenhuma das 9 ações "primary for goal" disparou entre 12-18/08, incluindo `Lead Qualificado - Offline` e `Agendamento - Offline` (vêm do workflow n8n `HalBoCF80TZltf5K`). Hipótese principal: o risco já conhecido do token OAuth do Google Cloud (modo Teste) caindo a cada ~7 dias. **Ação:** checar status do workflow n8n, validade do refresh token, e se chegou lead novo na planilha de backup nos últimos 7 dias — nessa ordem. Bloqueante para julgar qualquer outra métrica de conversão da API neste período.

2. **[ALTA] 3 campanhas Search Fundo por ICP seguem inexistentes** — natureza: mídia. Confirma achado de 18/08 (ver `apostas-vivas.md`): 8 dias depois de virarem "ação da semana", ainda não foram criadas. Specs prontos, sem trabalho de pesquisa pendente.

3. **[ALTA] Demand Gen Remarketing = 59% do gasto de 7 dias (R$218,82), 0 conversões** — natureza: mídia. Reforça achado de 18/08. Como já passou de 7 dias sem conversão desde então, ação recomendada evolui de "considerar pausar" para "reduzir budget pela metade agora".

4. **[MÉDIA] Pós-Venda — Atendimento sem nenhuma negativa de campanha, 15 dias após achado de 04/08** — natureza: mídia. 68% do gasto da campanha no período (R$15,48 de R$22,80) foi para variações de "suporte WhatsApp" não cobertas pela negativa de conta (que só pega frases exatas vistas em 04/08).

5. **[MÉDIA] Pré-Venda: maior gasto do período foi busca por concorrente ("bigin by zoho", R$15,02)** — natureza: mídia. Falta negativa de marca de concorrente (`zoho`, `bigin`) na keyword ampla `crm para leads`.

6. **[BAIXA] YouTube TOPO In-Stream está PAUSED mas gastou R$48,41 no período** — natureza: mídia/operacional. Sem dado suficiente pra saber se foi pausa intencional — só verificação pendente.

### Testes em andamento (aguardando validação)
- Filtro por domínio de e-mail corporativo (decidido 17/08) — métrica: Lead→MQL rate, checkpoint 31/08/2026.
- 3 campanhas Search Fundo ICP (decidido 11/08, reforçado 18/08) — ainda não subiu, sem teste rodando de fato.

### Descartado nesta rodada (não recomendar de novo sem novo motivo)
- Reativar PMax — pausada em definitivo 11/08, dados desta rodada não mudam esse quadro (PMax não aparece nos últimos 7 dias, corretamente).
- Aplicar segmentos personalizados `[SITE]` em campanhas Search — já comprovado tecnicamente impossível via API (11/08).

### Não avaliado nesta rodada
- **Página de destino:** falta PageSpeed/print da LP dos últimos 7 dias.
- **Comercial (Growth Pack):** não recoletado nesta sessão — planilha grande demais para leitura confiável no formato bruto disponível. Usado como referência o dado já registrado em `apostas-vivas.md` (checkpoint 17/08: Lead→MQL 0%, 20 leads reais).

## Auditoria 08/09/2026 — Growth Pack + Display + mensuração

**Camadas avaliadas:** Mensuração ✅ · Campanhas ✅ · Negócio (via KB) ✅ · Comercial/Growth Pack ⚠️ parcial · Palavras-chave/intenção — não avaliada, falta relatório de termos · Anúncios — não avaliada, falta relatório de anúncios · Página de destino — não avaliada, falta PageSpeed/print.

**Fontes:** Growth Pack 3.0 (abas `5.0 Acompanhamento Mensal`, `5.1 Acompanhamento Semanal`, `Growth`, `bd Google Ads`), Google Ads ao vivo, GA4 da LP nova `G-FJ4FF73GK0`.

### Diagnósticos

1. **[ALTA] Display concentrou a entrega, mas não gerou resultado de lead**

**Natureza:** mídia + tracking  
**Problema encontrado:** A campanha `[V4] [REDE DE DISPLAY] Remarketing` passou a dominar impressões e cliques sem conversões registradas.  
**Evidência nos dados:** últimos 30 dias no Google Ads: 130.025 impressões, 16.076 cliques, CTR 12,36%, CPC médio R$0,01, custo R$128,47 e 0 conversões. Isso representa 85,4% das impressões e 97,0% dos cliques da conta no período, com apenas 9,7% do investimento.  
**Hipótese:** expansão de Display/posicionamentos gerando cliques de baixa intenção ou acidentais; o CTR e CPC são atípicos para uma leitura de demanda qualificada.  
**Impacto:** a conta aparenta escalar tráfego, mas o volume não se transforma em lead.  
**Ação recomendada:** separar Display como objetivo de awareness/remarketing, validar posicionamentos e qualidade dos cliques e não usar esses cliques para justificar aumento de orçamento de geração de leads.  
**Prioridade:** alta  
**Métrica que vamos acompanhar:** leads, MQLs e taxa de conversão por campanha; Display só será considerado saudável se gerar conversões confirmadas sem deteriorar a qualidade.

2. **[ALTA] Conversão do Google Ads não está confiável para medir a conta**

**Natureza:** tracking  
**Problema encontrado:** O Google Ads registra 0 conversões nas três campanhas ativas no período de 30 dias.  
**Evidência nos dados:** total da conta: R$1.319,67, 152.225 impressões, 16.575 cliques e 0 conversões; a campanha Search aparece com o alerta “Seu site não tem uma tag do Google”. No GA4, a LP nova apresenta 18 novos leads e 0 leads qualificados nos últimos 28 dias.  
**Hipótese:** tag/conversões do Google Ads estão apontando para configuração antiga ou não estão recebendo corretamente os eventos da LP; o evento de qualificação server-side também não está chegando ao GA4.  
**Impacto:** CPA, taxa de conversão e otimização automática ficam sem base confiável.  
**Ação recomendada:** validar a tag Google/GTM na LP, as ações primárias de conversão e o fluxo n8n → GA4 Measurement Protocol usando `qualify_lead` na propriedade `G-FJ4FF73GK0`.  
**Prioridade:** alta  
**Métrica que vamos acompanhar:** primeiro evento de conversão confirmado no Google Ads e evento `qualify_lead` visível no GA4 em tempo real/relatórios.

3. **[MÉDIA] Growth Pack mostra deterioração após o pico de Display**

**Natureza:** mídia + comercial  
**Problema encontrado:** O aumento de cliques veio acompanhado de queda para zero em leads nas semanas mais recentes.  
**Evidência nos dados:** semana 06–12/08: 34.827 impressões, 699 cliques e 4 leads; 13–19/08: 34.424 impressões, 406 cliques e 1 lead; 27/08–02/09: 43.394 impressões, 5.933 cliques e 0 leads; 03–09/09, parcial: 117.112 impressões, 12.330 cliques e 0 leads.  
**Hipótese:** o pico começou com a ativação da Display, elevando cliques baratos e não intencionais.  
**Impacto:** o CPC caiu, mas a eficiência de geração de demanda piorou.  
**Ação recomendada:** avaliar o experimento em janela separada de Search/Demand Gen, sem misturar métricas de topo com geração de leads.  
**Prioridade:** média  
**Métrica que vamos acompanhar:** CTR, CPC, leads, CPL e Lead→MQL por campanha e por tipo de inventário.

### Testes em andamento (aguardando validação)

- Display Remarketing — validar qualidade de posicionamentos e conversão real — métrica: leads/MQLs por campanha — desde: 31/08/2026.
- Correção da mensuração Google Ads/GA4 — métrica: conversões Google Ads > 0 e `qualify_lead` recebido no GA4 — desde: 08/09/2026.

### Descartado nesta rodada (não recomendar de novo sem novo motivo)

- Aumentar orçamento com base apenas no salto de impressões/cliques — descartado porque o salto foi acompanhado de 0 leads e 0 conversões.

### Limitações

- A aba `Growth` não tem resultado preenchido para o experimento de Display.
- As abas `bd Analytics` e `bd Leads LP` estão apenas com cabeçalhos, sem base operacional carregada.
- Palavras-chave, termos de pesquisa, anúncios e página de destino não foram avaliados nesta rodada.

### Adendo 08/09/2026 — validação de públicos da Display

**Achado:** a campanha `[V4] [REDE DE DISPLAY] Remarketing` não está restrita às listas próprias de remarketing.

- `[SITE] Concorrentes CRMS` — segmento personalizado: 69.112 impressões, 9.474 cliques, R$76,53.
- `[SITE] ERPs Integrados` — segmento personalizado: 18.344 impressões, 2.290 cliques, R$17,66.
- `[SITE] LP NOVA Visitantes 30D` — visitantes do site: 45 impressões, 16 cliques, R$0,13.
- `[SITE] Visitantes 1D` — visitantes do site: 3 impressões, 2 cliques, R$0,01.
- Segmentação otimizada/expansão: 42.520 impressões, 4.291 cliques, R$34,11.

Conclusão: os segmentos personalizados responderam por aproximadamente 73% dos cliques da campanha e as listas próprias por aproximadamente 0,1%. Alteração aplicada em 08/09/2026: removidos `[SITE] Concorrentes CRMS`, `[SITE] ERPs Integrados` e `[Videoview] Anúncios últimos 30 dias`; mantidos `[SITE] LP NOVA Visitantes 30D` e `[SITE] Visitantes 1D`. Também aplicado limite de frequência de 3 impressões por usuário por semana. A leitura dos 30 dias anteriores continuará exibindo o histórico de expansão, que não é retroativo.

### Adendo 08/09/2026 — campanha de reativação da lista RD

Criada a campanha `[V4] [GOOGLE] [CRM] Reativação Lista RD` (ID `24234208024`) por cópia da Display de referência, mantendo o anúncio responsivo e o objetivo existente de envio de formulário de lead.

- Status: pausada, aguardando validação/ativação.
- Público único: `[INC] Lista Jun/26` (lista de clientes; tamanho exibido de 900–1,3 mil, aproximadamente 1.100 na Rede de Display).
- Local: Brasil; idioma: Português.
- Orçamento: R$15/dia; CPC manual.
- Frequência: 3 impressões por usuário por semana.
- A campanha original não foi alterada por essa criação.

### Auditoria de ativação 08/09/2026

**Camadas avaliadas:** Negócio — via KB; Mensuração — tracking ainda não confiável; Campanha — avaliada; Público — avaliado; Anúncios — status de revisão avaliado; Página de destino — não avaliada em PageSpeed; Conversão comercial — não avaliada nesta janela.

**Status após ativação:** campanha `24234208024` está **Ativada** e **Qualificada**. O público `[INC] Lista Jun/26` aparece como **Qualificada** e é o único segmento vinculado ao grupo `Ad group 1`. O anúncio responsivo está **Pendente / Em análise**, portanto ainda não há entrega.

**Eficácia neste momento:** não é possível concluir eficácia porque a campanha foi iniciada em 08/09/2026 e registra 0 impressões, 0 cliques, R$0,00 de custo e 0 conversões. Isso é ausência de janela de dados, não evidência de falha da campanha.

**Critério de validação do teste:** acompanhar, após a aprovação do anúncio, impressões elegíveis da lista, cliques, CTR, custo, leads, MQLs/SQLs e taxa Lead→MQL. A decisão de manter, ajustar ou pausar deve usar pelo menos 7 dias de entrega ou volume suficiente de cliques, sempre cruzando com GA4/CRM.

### Auditoria DIP — janela de 11/09 a 17/09/2026

**Camadas avaliadas:** negócio, Growth Pack, planilha de leads, Google Ads, palavras-chave, GA4 e disponibilidade de dados comerciais/RD Station.

1. **[CRÍTICA] A base de conversão não fecha entre as fontes**

**Natureza:** tracking + dados + comercial  
**Problema encontrado:** não há uma contagem única e confiável de leads, MQLs e SQLs para decidir otimização.  
**Evidência nos dados:** no Growth Pack semanal de 10–16/09 aparecem 150 leads manuais, MQL/SQL/vendas em branco e `#DIV/0!` na conversão; na aba `[V4] Nova LP` da planilha de backup há 4 leads brutos no mesmo ciclo, todos com `Status_Triagem = pendente_validacao`, origem ChatGPT e campanha `fundo_crm_construtoras`; no fechamento `bd Google Ads` do Growth Pack aparecem R$383,01, 125.783 impressões, 13.246 cliques e 0 conversões. A consulta ao vivo retorna outra soma para o mesmo período, detalhada no achado 2.  
**Hipótese:** duplicidade/contagem manual no Growth Pack e ausência de retorno de qualificação ao tracking.  
**Impacto:** CPL/CPA e qualquer decisão de ligar campanha podem ser falsos.  
**Ação recomendada:** reconciliar os 4 registros da planilha contra a origem do Growth Pack, remover testes/duplicidades, definir a fonte oficial de lead e preencher MQL/SQL por ID único.  
**Prioridade:** crítica  
**Métrica que vamos acompanhar:** divergência entre planilha, Growth Pack, GA4 e CRM menor que 5%; Lead→MQL e Lead→SQL por campanha.

2. **[ALTA] Google Ads entrega tráfego, mas não prova conversão**

**Natureza:** tracking + mídia  
**Problema encontrado:** as três campanhas ativas tiveram 0 conversões na janela de 10–16/09.  
**Evidência nos dados:** na consulta estruturada da conta ao vivo, Demand Gen remarketing retornou R$220,95, 5.593 impressões e 82 cliques; Display remarketing, R$114,25, 131.157 impressões e 14.222 cliques; Search institucional, R$90,92, 100 impressões e 34 cliques — todas com 0 conversões. O somatório ao vivo é R$426,12, enquanto o `bd Google Ads` do Growth Pack registra R$383,01, 125.783 impressões e 13.246 cliques para 10–16/09. A Search exibe alerta de tag do Google ausente.  
**Hipótese:** tag/ação primária não está vinculada corretamente à LP nova ou o evento de lead não está importado para Ads.  
**Impacto:** o algoritmo não recebe sinal de otimização e o orçamento é alocado por clique, não por oportunidade.  
**Ação recomendada:** validar Google tag/GTM na LP, conversão primária e fluxo de `qualify_lead` para a propriedade GA4 `541534864` antes de reativar Search de fundo.  
**Prioridade:** alta  
**Métrica que vamos acompanhar:** primeira conversão confirmada no Google Ads, evento de qualificação no GA4 e taxa Lead→MQL.

3. **[ALTA] Search ICP está pausada e a estrutura atual não deve ser ligada sem limpeza**

**Natureza:** mídia + intenção  
**Problema encontrado:** as campanhas de fundo mais aderentes estão pausadas, enquanto a campanha ativa de Search é institucional/brand.  
**Evidência nos dados:** há apenas 3 keywords ativas na Search institucional (`[multidados]`, `[multidadosti]`, `[multidado]`), todas sem conversão na janela; ERP/CRM Incorporadoras (ID `23851223986`), Pré-Venda (ID `23713695042`) e CRM Incorporadoras Fundo (ID `24181300234`) estão pausadas.  
**Hipótese:** o tráfego atual captura marca e inventário de remarketing, mas não demanda ICP de fundo.  
**Impacto:** a conta não testa intenção de compra de incorporadoras/construtoras.  
**Ação recomendada:** após tracking, escolher ERP/CRM Incorporadoras como primeiro teste controlado, mantendo exata/frase e removendo broad/genéricas como “funil de vendas”, “gratuito” e termos fora do ICP.  
**Prioridade:** alta  
**Métrica que vamos acompanhar:** termos de pesquisa, CTR, CPC, leads válidos, MQLs e custo por MQL em 7 dias.

4. **[MÉDIA] GA4 registra leads, mas nenhum avanço comercial**

**Natureza:** tracking + comercial  
**Problema encontrado:** o GA4 registra o evento de lead, mas não recebe a etapa de qualificação.  
**Evidência nos dados:** na propriedade `[V4] Nova LP` (`541534864`), período de 11–17/09, há 5 novos leads: Paid Other 3, Paid Search 1 e Unassigned 1; Leads qualificados 0 e Leads convertidos 0. O próprio GA4 recomenda concluir a implementação do Lead Gen Key Event/importação offline.  
**Hipótese:** lead está sendo disparado no topo, mas MQL/SQL do comercial não retorna ao GA4.  
**Impacto:** não é possível avaliar canal, campanha ou keyword por receita/oportunidade.  
**Ação recomendada:** conectar o status comercial por evento offline/Measurement Protocol e garantir `gclid`, UTM e identificador do lead.  
**Prioridade:** média  
**Métrica que vamos acompanhar:** MQL/SQL por origem, campanha e janela de 7 dias.

### Backlog da rodada

- **P0 — Vitor/Tracking:** reconciliar 4 leads da planilha versus 150 do Growth Pack e eliminar duplicidades/testes.
- **P0 — Vitor/Tracking:** corrigir Google tag/GTM, conversão primária e `qualify_lead` no GA4.
- **P1 — Comercial:** classificar os leads de 11–17/09 em MQL/SQL e devolver status com ID único.
- **P1 — Mídia:** preparar, sem ativar ainda, o teste da campanha `23851223986` com exata/frase e negativas ICP.
- **P1 — Dados:** obter uma fonte operacional do RD Station; nesta rodada não há link, export ou integração acessível no contexto do cliente.

### Decisão de ativação

Nenhuma campanha foi ligada nesta rodada. A primeira candidata, depois dos gates de tracking e qualidade, é `23851223986 — ERP/CRM Incorporadoras`; Pré-Venda fica em segundo teste após reescrita de termos. Display, Demand Gen, PMax e Reativação Lista RD permanecem sem aumento de verba até haver conversão qualificada.
