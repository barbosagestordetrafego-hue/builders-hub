---
cliente: multidados-ti
tipo: plano-operacional
janela: 2026-09-11/2026-09-17
status: aguardando-execucao
---

# Plano de otimização Google Ads — Multidados

## Objetivo

Gerar oportunidades qualificadas para o CRM da Multidados, acompanhando sempre a janela móvel dos últimos 7 dias. A decisão deve usar MQL, SQL e vendas — não apenas cliques ou leads brutos.

## Diagnóstico da rodada

- Growth Pack, semana 10–16/09: R$730,64 e 150 leads manuais; MQL, SQL e vendas sem preenchimento.
- Planilha `[V4] Nova LP`: 4 leads recentes, todos ChatGPT Ads / `fundo_crm_construtoras`, pendentes de validação.
- Google Ads: 0 conversões nas campanhas ativas. O `bd Google Ads` registra R$383,01; a consulta ao vivo soma R$426,12 no mesmo período.
- GA4 `[V4] Nova LP`, 11–17/09: 5 novos leads, 0 qualificados e 0 convertidos.
- RD Station: há tráfego identificado como `RD Station / email` no GA4, mas não há estágio comercial operacional disponível nesta rodada.

## Restrição dominante — TOC

Mensuração e qualificação ponta a ponta. Enquanto as fontes não fecharem por ID único, não há base segura para ligar campanhas ou aumentar orçamento.

## Checklist priorizado

### P0 — Tracking e dados

- [ ] Reconciliar os 4 leads da planilha contra os 150 do Growth Pack.
- [ ] Remover duplicidades, testes e contagens manuais indevidas.
- [ ] Definir a fonte oficial de lead e o ID único de reconciliação.
- [ ] Validar Google Tag/GTM na LP `https://lp.multidadosti.com.br/crm`.
- [ ] Validar a conversão primária do Google Ads.
- [ ] Garantir envio do evento `qualify_lead` para a propriedade GA4 `541534864`.

### P1 — Comercial

- [ ] Classificar os leads de 11–17/09 como MQL, SQL ou desqualificado.
- [ ] Registrar motivo de desqualificação, segmento, decisor e próxima ação.
- [ ] Devolver os estágios ao GA4/Ads usando o mesmo ID do lead.
- [ ] Obter acesso operacional ou export do RD Station com origem, campanha, MQL, SQL e venda.

### P1 — Mídia e palavras-chave

- [ ] Preparar o teste da campanha `23851223986 — ERP/CRM Incorporadoras`.
- [ ] Usar somente correspondência exata e de frase no primeiro teste.
- [ ] Revisar termos e remover broad/genéricas como `funil de vendas`, `gratuito` e buscas fora do ICP.
- [ ] Manter pausadas, por enquanto, Pré-Venda, PMax, Display e Demand Gen.
- [ ] Não aumentar orçamento antes de existir conversão qualificada validada.

## Critério para ativar a primeira campanha

Ativar somente após:

1. tracking validado;
2. lead aparecendo no Ads e GA4;
3. classificação comercial disponível;
4. campanha ERP/CRM Incorporadoras revisada;
5. acompanhamento mínimo de 7 dias com leads válidos e MQL.

## Indicadores da próxima revisão

- investimento e custo por lead válido;
- leads por campanha e keyword;
- MQL, SQL e vendas;
- Lead→MQL e Lead→SQL;
- divergência entre Google Ads, GA4, Growth Pack, planilha e RD Station;
- termos de pesquisa e buscas fora do ICP.

## Regra de acompanhamento

Revisar semanalmente a janela móvel dos últimos 7 dias. Usar o último período fechado para o fechamento financeiro quando o dia atual ainda estiver parcial.

Nenhuma campanha ou planilha foi alterada nesta rodada.

## Adendo multicanal — 17/09/2026

### Validação ao vivo

- Conta Google Ads confirmada: `219-265-6068 — Multidados TI`, usuário `barbosa.vitor@v4company.com`.
- A campanha `23851223986 — ERP/CRM Incorporadoras` está pausada, com orçamento de R$40,25/dia, 6 grupos e 52 keywords — não 20.
- A estrutura contém grupos duplicados (`Variações Gestão Imobiliaria` e `#2`) e keywords amplas/genéricas; há 109 negativas, majoritariamente concorrentes em nível de grupo.
- A exportação atual da aba `[V4] Nova LP` trouxe 87 registros, coluna `Data` com `#ERROR!` e não reproduziu os 4 registros ChatGPT citados na auditoria. A divergência precisa ser resolvida na fonte antes de editar a planilha.
- A lista de clientes já foi usada no Meta em um semelhante de 1% criado em maio. O trabalho agora é atualizar a fonte, separar clientes de prospects e excluir clientes atuais da aquisição.

### Restrição única do ciclo

Identidade e qualificação ponta a ponta do lead. Google, Meta, LinkedIn e ChatGPT Ads ficam subordinados ao mesmo evento mestre: `lead_qualified`, com `event_id`, origem, campanha e devolução do estágio comercial.

### Plano por canal após o P0

| Canal | Preparar agora | Só publicar após o gate |
|---|---|---|
| Google Search | Reduzir `23851223986` para 2–3 grupos e 8–12 keywords exata/frase de CRM/ERP para incorporadoras; consolidar duplicações; criar negativas de baixa intenção | Ativar teste de 7 dias com conversão primária de MQL validada |
| Meta Ads | Atualizar a lista-fonte de clientes, manter exclusão de clientes atuais e revisar o semelhante 1% já existente | Novo teste somente com audiência atualizada e evento MQL retornando via CAPI |
| LinkedIn Ads | Preparar lista de empresas/contatos; exige pelo menos 300 linhas e 300 contas correspondidas; usar clientes como exclusão do seed quando criar audiência preditiva | Ativar ABM/preditiva somente se a audiência ficar elegível e o Insight Tag/conversão de MQL estiver validado |
| ChatGPT Ads | Criar audiência customizada com e-mail/telefone; abaixo de 25 mil usuários correspondidos, usar apenas para exclusão | Inclusão ou ajuste de lance somente com 25 mil+ correspondidos e `lead_created`/MQL reconciliados |

Fontes oficiais de elegibilidade: [Google Customer Match](https://support.google.com/google-ads/answer/7476585), [LinkedIn Contact Lists](https://www.linkedin.com/help/lms/answer/a1489764/) e [ChatGPT Ads Custom Audiences](https://help.openai.com/en/articles/20001346-set-up-custom-audiences-for-your-campaign).

### Ordem de execução

1. Corrigir a coluna de data/fonte da aba `[V4] Nova LP` e localizar os 4 leads ChatGPT sem apagar histórico.
2. Reconciliar cada lead com o comercial e preencher MQL/SQL/desqualificação usando ID único.
3. Validar `qualify_lead` no GA4 `541534864` e a entrega offline em Google Ads, Meta CAPI e ChatGPT Ads.
4. Preparar os CSVs de audiência separados: `clientes_atuais` para exclusão e `melhores_clientes` para seed.
5. Limpar a Search `23851223986`, mantendo-a pausada.
6. Publicar um canal por vez; revisar custo por MQL e reunião realizada após 7 dias.

### Pacote preparado — Search `23851223986`

Manter somente 2 grupos no primeiro teste:

**01 — CRM Incorporadoras**

- `[crm para incorporadoras]` e `"crm para incorporadoras"`
- `[crm para construtoras]` e `"crm para construtoras"`
- `[crm imobiliário para incorporadoras]` e `"crm imobiliário para incorporadoras"`

**02 — ERP Incorporadoras**

- `[erp para construção civil]` e `"erp para construção civil"`
- `[erp incorporadora]` e `"erp incorporadora"`
- `[erp para construtoras]` e `"erp para construtoras"`

Pausar no primeiro ciclo:

- grupos duplicados `Variações Gestão Imobiliaria`, `Variações Gestão Imobiliaria #2` e `05 - CRM Incorporadoras 08.07`;
- grupo `06 - CRM para Incorporadoras com WhatsApp`, até haver volume e mensagem específica;
- todas as correspondências amplas, inclusive `gestor de leads imobiliários`;
- termos genéricos ou de baixa intenção, como `programa`, `ferramenta`, `plataforma imobiliária`, `funil`, `gestão de leads` e `gratuito`.

Adicionar negativas em nível de campanha, preservando a lista de concorrentes existente: `gratuito`, `grátis`, `curso`, `vaga`, `emprego`, `salário`, `download`, `planilha`, `excel`, `open source`, `pirata` e `crack`.

Este pacote está preparado para aprovação, mas continua sem publicação enquanto o gate de MQL estiver aberto.

### Não fazer agora

- Não ligar as quatro plataformas simultaneamente.
- Não aumentar verba de Demand Gen, Display ou remarketing sem MQL rastreável.
- Não usar a lista completa como inclusão sem separar clientes atuais de prospects e sem validar consentimento.
- Não otimizar por CPL bruto, clique ou formulário enviado.
