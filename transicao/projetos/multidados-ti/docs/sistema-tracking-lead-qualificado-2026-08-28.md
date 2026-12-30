# Sistema de Tracking de Lead Qualificado — Multidados TI

> **Data:** 28/08/2026  
> **Status:** Pronto para implementar  
> **Objetivo:** garantir que toda qualificacao comercial gere dado de MQL/lead qualificado em GA4, Google Ads, Meta e Growth Pack.

---

## 1. Decisao de arquitetura

A metrica principal da Multidados nao deve ser "lead enviado". Deve ser **lead qualificado**.

Para a conta, o sistema fica assim:

1. LP gera lead bruto.
2. n8n registra o lead com `lead_id`, UTMs, `gclid`, `fbclid`, cookies e respostas do formulario.
3. CRM/SDR qualifica ou desqualifica o lead.
4. Quando o lead entra na aba `Qualificados`, o n8n cria o evento mestre interno `lead_qualified`.
5. O mesmo evento alimenta:
   - GA4 da LP nova, traduzido pelo adapter para `qualify_lead`;
   - Google Ads Offline Conversion;
   - Meta CAPI, se aplicavel;
   - Backup de leads/Growth Pack.

Regra: **nenhum canal otimiza por lead bruto quando houver sinal de MQL disponivel.**

---

## 2. IDs corretos da Multidados

### GA4

Usar a propriedade da LP nova, nao o GA4 do site institucional.

| Uso | ID |
|---|---|
| Measurement ID | `G-FJ4FF73GK0` |
| Property ID | `541534864` |
| Stream ID | `15065270925` |
| Dominio | `lp.multidadosti.com.br` |

Nao usar para atribuicao de midia paga:

| Uso | ID |
|---|---|
| GA4 site institucional | `G-GVCB1HF70R` |
| Property ID institucional | `335380217` |

### Google Ads

Conta Google Ads: `2192656068`.

| Conversao | ID | Uso |
|---|---:|---|
| `Lead Qualificado - Offline` | `7685015922` | MQL/lead com fit |
| `Agendamento - Offline` | `7685076661` | reuniao/agendamento qualificado |

Achado em 28/08/2026: essas conversoes existem, mas nao recebem eventos recentes. Em agosto nao havia nenhum `Lead Qualificado - Offline` nem `Agendamento - Offline`.

---

## 3. Evento mestre

Nome canônico interno: `lead_qualified`.

Nome recomendado no GA4: `qualify_lead`.

Dispara quando:

- uma linha nova aparece na aba `Qualificados`;
- um lead e movido da aba/base de leads brutos para a aba `Qualificados`;
- revisao manual coloca o lead na aba `Qualificados` apos validacao comercial.

Nao dispara quando:

- formulario foi enviado;
- lead entrou no CRM sem validacao;
- email/telefone existe, mas segmento/porte/cargo nao tem fit;
- lead e duplicado, teste, fornecedor, estudante, vaga ou sem contato valido.

Fonte de verdade: **aba `Qualificados`**. Se nao esta nessa aba, nao e MQL para fins de GA4, Google Ads, Meta ou Growth Pack.

Regra anti-duplicidade: antes de disparar, o n8n deve consultar o ledger de eventos pelo `event_id`. Se ja existir, nao dispara de novo.

---

## 4. Criterios de qualificacao

### MQL recomendado para Multidados

Um lead so e MQL se passar pelos criterios abaixo:

| Criterio | Regra |
|---|---|
| Segmento | incorporadora, construtora, loteadora, imobiliario B2B ou empresa com operacao aderente |
| Porte | medio porte ou sinal real de operacao comercial; evitar `0-1` e respostas inconsistentes |
| Email | preferencia para dominio corporativo; Gmail/Hotmail precisa de validacao manual |
| Cargo | decisor, gestor comercial, gestor de relacionamento, financeiro, socio, diretor ou influenciador forte |
| Dor | CRM, pos-venda, cobranca, comercial, ERP/integracao, relacionamento ou atendimento |
| Contato | telefone/email valido e contato possivel |

### Motivos padrao de desqualificacao

Usar valores fixos para permitir relatorio:

- `segmento_sem_fit`
- `porte_pequeno`
- `email_pessoal_sem_validacao`
- `cargo_sem_poder`
- `lead_duplicado`
- `lead_teste`
- `sem_contato_valido`
- `vaga_emprego_fornecedor`
- `sem_resposta`
- `outro`

---

## 5. Estrutura de dados

Para o tracking ficar auditavel, separar quatro entidades logicas. Elas podem comecar em abas de Google Sheets e depois evoluir para banco, se necessario.

### `leads`

Uma linha por lead. Guarda o estado comercial atual.

Campos recomendados:

- `lead_id`
- `created_at`
- `updated_at`
- `crm_lead_id`
- `crm_deal_id`
- `company_name`
- `company_domain`
- `cnpj`
- `declared_segment`
- `declared_company_cep`
- `role`
- `current_stage`
- `qualification_status`
- `qualification_reason`
- `disqualification_reason`
- `qualified_at`

PII deve ficar claramente identificada e nunca ser enviada ao GA4.

### `lead_attribution`

Uma linha por lead com os dados de atribuicao capturados na origem.

Campos recomendados:

- `lead_id`
- `ga_client_id`
- `ga_session_id`
- `gclid`
- `gbraid`
- `wbraid`
- `fbclid`
- `fbc`
- `fbp`
- `oppref`
- `utm_source`
- `utm_medium`
- `utm_campaign`
- `utm_content`
- `utm_term`
- `landing_page`
- `referrer`
- `consent_status`

Regra importante: armazenar os IDs reais (`gclid`, `gbraid`, `wbraid`, `oppref`, `ga_client_id`), nao apenas booleanos do tipo "tem gclid".

### `lead_events`

Ledger canônico de eventos de negocio.

Eventos iniciais:

- `lead_created`
- `lead_qualified`
- `meeting_scheduled`

Campos recomendados:

- `event_id`
- `lead_id`
- `event_name`
- `event_timestamp`
- `stage`
- `qualification_status`
- `qualification_reason`
- `metadata_json`

O `event_id` de MQL deve ser deterministico: `lead_qualified:{{lead_id}}`.

### `event_deliveries`

Ledger de envio por destino. Cada linha representa uma tentativa de entrega de um evento para uma plataforma.

Campos recomendados:

- `delivery_id`
- `event_id`
- `destination`
- `status`
- `attempt`
- `last_attempt_at`
- `next_retry_at`
- `http_status`
- `error_message`
- `payload_hash`

Destinos iniciais:

- `ga4`
- `google_ads`
- `meta`
- `openai`
- `growth_pack`

Status recomendados:

- `pending`
- `processing`
- `success`
- `failed`
- `dead_letter`

Falha em uma plataforma nao pode bloquear as outras. Cada destino tem tentativa, erro e retry proprios.

---

## 6. Payload unico do n8n

O n8n deve montar um objeto unico antes de gerar `lead_events` e `event_deliveries`.

```json
{
  "event_name": "lead_qualified",
  "event_time": "2026-08-28T12:00:00-03:00",
  "lead_id": "mdti_{{crm_lead_id_or_hash}}",
  "crm_lead_id": "{{crm_lead_id}}",
  "crm_deal_id": "{{crm_deal_id}}",
  "qualification_status": "qualified",
  "qualification_reason": "segmento_fit_dominio_corporativo",
  "crm_stage": "MQL",
  "lead_source": "{{utm_source}}",
  "utm_source": "{{utm_source}}",
  "utm_medium": "{{utm_medium}}",
  "utm_campaign": "{{utm_campaign}}",
  "utm_content": "{{utm_content}}",
  "utm_term": "{{utm_term}}",
  "gclid": "{{gclid}}",
  "gbraid": "{{gbraid}}",
  "wbraid": "{{wbraid}}",
  "fbclid": "{{fbclid}}",
  "segmento": "{{segmento}}",
  "porte": "{{porte}}",
  "cargo": "{{cargo}}",
  "produto_interesse": "{{produto_interesse}}",
  "ga_client_id": "{{ga_client_id}}",
  "ga_session_id": "{{ga_session_id}}",
  "fbc": "{{fbc}}",
  "fbp": "{{fbp}}",
  "oppref": "{{oppref}}",
  "event_id": "lead_qualified:{{lead_id}}"
}
```

`event_id` deve ser estavel. O mesmo lead qualificado nao pode gerar dois MQLs no mesmo canal.

---

## 7. GA4 Measurement Protocol

### Endpoint

```text
POST https://www.google-analytics.com/mp/collect?measurement_id=G-FJ4FF73GK0&api_secret={{GA4_API_SECRET}}
```

### Body

O adapter do GA4 traduz o evento interno `lead_qualified` para `qualify_lead`.

```json
{
  "client_id": "{{ga_client_id}}",
  "timestamp_micros": "{{event_timestamp_micros}}",
  "non_personalized_ads": false,
  "events": [
    {
      "name": "qualify_lead",
      "params": {
        "session_id": "{{ga_session_id}}",
        "qualification_status": "qualified",
        "qualification_reason": "{{qualification_reason}}",
        "crm_stage": "{{crm_stage}}",
        "utm_source": "{{utm_source}}",
        "utm_medium": "{{utm_medium}}",
        "utm_campaign": "{{utm_campaign}}",
        "utm_content": "{{utm_content}}",
        "utm_term": "{{utm_term}}",
        "gclid_present": "{{gclid_present}}",
        "segmento": "{{segmento}}",
        "porte": "{{porte}}",
        "cargo": "{{cargo}}",
        "produto_interesse": "{{produto_interesse}}",
        "value": 1,
        "currency": "BRL"
      }
    }
  ]
}
```

### Regras GA4

- Nunca enviar email, telefone, CPF, CNPJ, nome completo ou WhatsApp para o GA4.
- Nao cadastrar `lead_id`, `crm_lead_id`, `crm_deal_id`, email hash, telefone hash ou qualquer identificador de pessoa/negocio como dimensao customizada.
- Preferir nao enviar IDs internos para o GA4. A correlacao operacional fica no ledger interno, usando `lead_id` e `event_id`.
- Se nao houver `ga_client_id`, ainda registrar o evento na planilha, mas sinalizar `ga4_status = missing_client_id`.
- Marcar `qualify_lead` como **key event** no GA4.
- Criar dimensoes customizadas apenas para campos de baixa/média cardinalidade, como `qualification_status`, `qualification_reason`, `crm_stage`, `segmento`, `porte` e `produto_interesse`.

---

## 8. Google Ads Offline Conversion

Enviar para a conversao `Lead Qualificado - Offline` quando houver `gclid`, `gbraid` ou `wbraid`.

Campos minimos:

```json
{
  "conversion_action_id": "7685015922",
  "conversion_date_time": "{{conversion_date_time_google_ads_format}}",
  "conversion_value": 1,
  "currency_code": "BRL",
  "order_id": "{{event_id}}",
  "gclid": "{{gclid}}",
  "gbraid": "{{gbraid}}",
  "wbraid": "{{wbraid}}"
}
```

Para agendamento qualificado:

```json
{
  "conversion_action_id": "7685076661",
  "conversion_date_time": "{{conversion_date_time_google_ads_format}}",
  "conversion_value": 1,
  "currency_code": "BRL",
  "order_id": "mdti_scheduled_{{crm_deal_id}}",
  "gclid": "{{gclid}}",
  "gbraid": "{{gbraid}}",
  "wbraid": "{{wbraid}}"
}
```

Regras:

- Se nao houver `gclid`, `gbraid` ou `wbraid`, nao tentar forcar atribuicao por clique.
- Gravar `google_ads_status = skipped_missing_click_id` na planilha.
- Usar `order_id` para deduplicar.
- Alertar no Google Chat quando a API retornar erro.

---

## 9. Enriquecimento e fit

Criar uma camada `enrichment_engine` antes da qualificacao final. Ela nao substitui a decisao comercial, mas ajuda o SDR e melhora a leitura de MQL.

Sinais recomendados:

- CNPJ
- CNAE principal e secundario
- status cadastral
- porte da empresa
- cidade, UF e CEP da empresa
- dominio corporativo
- site da empresa
- segmento declarado
- cargo declarado
- produto de interesse
- CEP da empresa ou do projeto

Campos derivados:

- `cnpj_status`
- `cnpj_cnae_primary`
- `cnpj_cnae_secondary`
- `cnpj_company_size`
- `cnpj_city`
- `cnpj_state`
- `cnpj_zipcode`
- `website_segment`
- `website_keywords`
- `website_confidence`
- `enriched_segment`
- `is_construtora`
- `is_incorporadora`
- `is_target_company`
- `fit_score`
- `fit_confidence`
- `fit_reason`
- `geo_company_match`

Para Multidados, CNAEs como `4110-7/00` e `4120-4/00` sao sinais fortes para construcao/incorporacao, mas nao devem ser a unica regra de classificacao. O fit final deve combinar CNPJ, site, dominio, formulario e validacao comercial.

IP pode ser capturado server-side no webhook/backend/n8n para geo, fraude e qualidade, mas nao deve ser capturado via GTM JS nem enviado ao GA4 como identificador. Definir retencao e finalidade antes de usar.

---

## 10. Planilha de auditoria

Criar ou atualizar abas equivalentes a `lead_events` e `event_deliveries`. Se for necessario manter simples no inicio, a aba `qualified_events` pode consolidar os principais campos.

Colunas minimas para `qualified_events`:

| Coluna | Descricao |
|---|---|
| `event_time` | data/hora da qualificacao |
| `event_name` | `lead_qualified` ou `qualified_appointment` |
| `event_id` | chave unica do evento |
| `lead_id` | ID interno |
| `crm_lead_id` | ID do lead no CRM |
| `crm_deal_id` | ID do negocio |
| `qualification_status` | qualified/unqualified |
| `qualification_reason` | motivo padronizado |
| `disqualification_reason` | motivo padronizado, quando houver |
| `crm_stage` | etapa atual |
| `utm_source` | origem |
| `utm_medium` | midia |
| `utm_campaign` | campanha |
| `utm_content` | criativo/conjunto |
| `utm_term` | termo |
| `gclid_present` | sim/nao |
| `ga_client_id_present` | sim/nao |
| `ga4_status` | sent/error/skipped |
| `google_ads_status` | sent/error/skipped |
| `meta_status` | sent/error/skipped |
| `growth_pack_status` | updated/error |
| `error_message` | erro bruto resumido |

Essa aba vira a fonte de verdade para:

- taxa Lead -> MQL;
- custo por MQL;
- MQL por campanha;
- MQL com/sem `gclid`;
- falhas de envio por canal.

---

## 11. Fluxo n8n recomendado

### Workflow A — Entrada do lead

1. Recebe lead da LP.
2. Normaliza email/telefone.
3. Gera `lead_id`.
4. Captura UTMs, `gclid`, `fbclid`, `_ga`, `_gl`, `fbc`, `fbp`.
5. Salva no Backup de Leads.
6. Envia ao CRM.
7. Registra `lead_created`.

### Workflow B — Qualificacao do lead

1. Monitora a aba `Qualificados` na planilha de leads.
2. Detecta linha nova ou lead movido para `Qualificados`.
3. Busca o lead original pelo `lead_id`, email normalizado, telefone ou `crm_lead_id`.
4. Confere se o `event_id` ainda nao existe na aba `qualified_events`.
5. Se for novo MQL:
   - monta payload unico;
   - cria evento interno `lead_qualified` em `lead_events`;
   - cria entregas pendentes em `event_deliveries`;
   - envia `qualify_lead` para GA4;
   - envia `Lead Qualificado - Offline` para Google Ads quando houver click id;
   - envia CAPI para Meta quando houver fbc/fbp ou dados permitidos;
   - atualiza `qualified_events`, se a aba consolidada continuar existindo;
   - atualiza Growth Pack.
6. Se estiver duplicado:
   - grava/atualiza `duplicate_ignored`;
   - nao envia conversao novamente para canais.

Observacao: a regra de MQL continua documentada, mas o gatilho operacional e a aba `Qualificados`. Isso evita discussao subjetiva no tracking: mover para a aba e o ato que confirma o MQL.

### Workflow C — Auditoria diaria

Rodar todo dia as 08h:

- leads brutos ontem;
- leads qualificados ontem;
- taxa Lead -> MQL;
- quantos MQLs foram enviados ao GA4;
- quantos MQLs foram enviados ao Google Ads;
- quantos falharam por falta de `gclid`/`ga_client_id`;
- alerta se `lead_qualified` = 0 por mais de 3 dias com leads brutos > 0.

---

## 12. Recomendações GTM

O GTM nao deve ser responsavel por dizer se um lead e qualificado. Ele mede comportamento e captura identificadores da sessao. A qualificacao vem do processo comercial/CRM/aba `Qualificados`.

Pontos de auditoria:

- Garantir que a tag base use `G-FJ4FF73GK0`.
- `generate_lead` deve representar lead bruto criado, preferencialmente apos sucesso real do formulario ou callback do webhook, nao apenas pageview de thank-you page.
- Meta `Lead` e OpenAI `Lead Created` continuam sendo eventos de lead bruto.
- CTA deve usar evento semantico `cta_click` com parametros como `cta_name`, `cta_location` e `cta_destination`.
- Preferir atributos HTML como `data-gtm-cta`, `data-gtm-location` e `data-gtm-label`.
- Scroll pode evoluir de quatro eventos separados (`mdti_scroll_25/50/75/90`) para um unico evento `scroll_depth` com parametro `percent_scrolled`.
- Capturar/preservar `lead_id`, `ga_client_id`, `ga_session_id`, `gclid`, `gbraid`, `wbraid`, `fbclid`, `fbc`, `fbp`, `oppref` e UTMs.

---

## 13. QA de implementacao

### Teste 1 — Lead bruto

- Enviar lead de teste pela LP.
- Conferir linha no Backup de Leads.
- Conferir `lead_id`, UTMs, `gclid` e `_ga`.
- O lead bruto nao deve disparar `lead_qualified`.

### Teste 2 — MQL manual

- Mover o lead teste para a aba `Qualificados`.
- Conferir linha nova em `qualified_events`.
- Conferir `ga4_status = sent`.
- Conferir `google_ads_status = sent` se houver `gclid`.

### Teste 3 — Desqualificado

- Marcar lead como sem fit.
- Conferir `qualification_status = unqualified`.
- Conferir `disqualification_reason`.
- Confirmar que nao disparou conversao no Google Ads/Meta.

### Teste 4 — Duplicidade

- Mover o mesmo lead para MQL duas vezes.
- Deve manter 1 unico `event_id`.
- Nao pode dobrar conversao.

### Teste 5 — Relatorio GA4

- Abrir GA4 Realtime/DebugView.
- Confirmar evento `qualify_lead`.
- Depois de processamento, validar em Reports/Explore por `utm_campaign`.

### Teste 6 — Google Ads

- Em Google Ads, conferir diagnostico de offline conversion.
- Confirmar que `Lead Qualificado - Offline` recebeu upload apos o teste.
- Se houver erro, registrar mensagem na aba `qualified_events`.

---

## 14. Alertas obrigatorios

Criar alerta no Google Chat:

```text
[Multidados Tracking]
Data: {{date}}
Leads brutos ontem: {{raw_leads}}
Leads qualificados ontem: {{qualified_leads}}
Lead -> MQL: {{lead_to_mql_rate}}%
GA4 enviados: {{ga4_sent}} / erros: {{ga4_errors}}
Google Ads enviados: {{gads_sent}} / erros: {{gads_errors}} / sem click id: {{gads_skipped}}
Meta enviados: {{meta_sent}} / erros: {{meta_errors}}
Principal motivo de descarte: {{top_disqualification_reason}}
```

Alerta vermelho:

```text
[ALERTA Multidados]
Existem leads brutos, mas nenhum lead qualificado enviado nos ultimos 3 dias.
Verificar CRM/n8n/API antes de otimizar campanhas.
```

---

## 15. Checklist para considerar pronto

- [ ] `lead_id` persistido desde a LP ate o CRM.
- [ ] UTMs e click ids gravados no Backup de Leads.
- [ ] `ga_client_id` e `ga_session_id` gravados quando disponiveis.
- [ ] `oppref`, `fbc` e `fbp` gravados quando disponiveis.
- [ ] Processo CRM/SDR alimentando a aba `Qualificados`.
- [ ] Monitoramento da aba `Qualificados` ativo.
- [ ] Regra de MQL documentada, mas disparo condicionado a entrada na aba `Qualificados`.
- [ ] Evento interno `lead_qualified` criado uma unica vez por lead.
- [ ] Evento `qualify_lead` enviado para GA4 da LP nova.
- [ ] `qualify_lead` marcado como key event no GA4.
- [ ] Conversao `Lead Qualificado - Offline` recebendo uploads no Google Ads.
- [ ] `lead_events` alimentado.
- [ ] `event_deliveries` registrando status por destino.
- [ ] Growth Pack atualizado a partir de MQL, nao so lead bruto.
- [ ] Alerta diario no Google Chat ativo.
- [ ] Teste de duplicidade aprovado.
- [ ] Teste de lead desqualificado aprovado.
- [ ] Reprocessamento do mesmo lead nao duplica conversao.

---

## 16. Donos e prazo sugeridos

| Item | Dono sugerido | Prazo |
|---|---|---|
| Criar API secret do GA4 da LP nova | Vitor / acesso GA4 | 28/08 |
| Ajustar workflow n8n de qualificacao | Vitor / time tech | 29/08 |
| Criar abas `lead_events` e `event_deliveries` | Vitor | 29/08 |
| Testar lead bruto + MQL + desqualificado | Vitor + Rosangela | 29/08 |
| Validar evento no GA4 DebugView | Vitor | 29/08 |
| Validar upload no Google Ads | Vitor | 30/08 |
| Ativar alerta diario | Vitor | 30/08 |

---

## 17. Regra final para operacao

Se houver lead bruto e nao houver `lead_qualified`, a conta nao esta pronta para escala.

Antes de aumentar budget, conferir:

1. quantos leads brutos entraram;
2. quantos viraram MQL;
3. quais campanhas geraram MQL;
4. quais campanhas geraram apenas lead ruim;
5. se GA4 e Google Ads receberam o mesmo sinal de qualificado.

---

## 18. Criterio de aceite final

O sistema so deve ser considerado implementado quando passar no teste ponta a ponta:

1. criar lead de teste pela LP;
2. preservar `lead_id`, UTMs, `ga_client_id`, `gclid`/`gbraid`/`wbraid` quando existirem;
3. registrar `lead_created`;
4. mover o lead para a aba `Qualificados`;
5. criar exatamente um evento interno `lead_qualified`;
6. criar entregas por destino em `event_deliveries`;
7. enviar `qualify_lead` ao GA4;
8. enviar `Lead Qualificado - Offline` ao Google Ads quando houver click id;
9. registrar sucesso/erro por destino sem bloquear os demais;
10. reprocessar o mesmo lead e confirmar que nenhuma conversao duplica;
11. atualizar Growth Pack a partir de MQL, nao de lead bruto.
