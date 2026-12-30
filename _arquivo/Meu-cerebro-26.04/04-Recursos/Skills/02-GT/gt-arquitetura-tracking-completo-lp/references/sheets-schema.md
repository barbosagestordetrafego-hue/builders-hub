
> ← [[gt-arquitetura-tracking-completo-lp|Skill: gt-arquitetura-tracking-completo-lp]] · [[Skills/02-GT/README|02-GT]] · [[HOME]]

# Google Sheets Schema — Estrutura Completa

## Visão Geral

A Google Sheets é o hub de consolidação de dados onde todos os leads são logados, validados e monitorados. Recomenda-se uma pasta com 4 abas principais:

1. **Leads** — Log raw de todos os leads capturados
2. **Dashboard** — Visão consolidada com KPIs
3. **Validation Log** — Detalhe de cada validação (duplicados, fakes, bots)
4. **Settings** — Configurações e listas de referência

---

## Aba 1: Leads

Sheet onde cada linha é um lead capturado. Todas as colunas são preenchidas via n8n webhook.

### Estrutura de Colunas

| Col | Nome | Tipo | Descrição |
|-----|------|------|-----------|
| A | leadId | TEXT | UUID único do lead |
| B | leadFirstName | TEXT | Primeiro nome do lead |
| C | leadEmail | TEXT | Email (validado) |
| D | leadPhone | TEXT | Telefone (validado) |
| E | company | TEXT | Empresa/razão social |
| F | utmSource | TEXT | Origem (google, facebook, direct, etc) |
| G | utmCampaign | TEXT | Campanha |
| H | engagementScore | NUMBER | Score de engajamento 0-100 |
| I | heatScore | NUMBER | Score de "urgência" 0-100 |
| J | isDuplicate | CHECKBOX | Marcado se duplicado |
| K | isFakeLead | CHECKBOX | Marcado se fake |
| L | isBot | CHECKBOX | Marcado se bot |
| M | crmType | TEXT | kommo, pipedrive, hubspot |
| N | crmSyncStatus | TEXT | pending, received, error |
| O | crmLeadId | TEXT | ID retornado pelo CRM |
| P | scrollDepth | NUMBER | % de scroll atingido |
| Q | timeOnPage | NUMBER | Segundos na página |
| R | formSubmissionTime | NUMBER | Milissegundos para submeter form |
| S | sessionId | TEXT | Session UUID |
| T | pageUrl | TEXT | URL da LP |
| U | pageTitle | TEXT | Título da página |
| V | deviceType | TEXT | desktop, mobile, tablet |
| W | deviceOs | TEXT | windows, macos, linux, android, ios |
| X | browserName | TEXT | chrome, firefox, safari, edge |
| Y | screenResolution | TEXT | 1920x1080 |
| Z | ipAddress | TEXT | IP do usuário |
| AA | geoCountry | TEXT | País |
| AB | geoCity | TEXT | Cidade |
| AC | createdAt | DATETIME | Timestamp de captura |
| AD | syncedAt | DATETIME | Timestamp de sync no CRM |
| AE | notes | TEXT | Notas manuais |

### Fórmulas para Validação

#### Coluna J: isDuplicate
```
=OR(
  COUNTIF($C$2:C1, C2) > 0,
  COUNTIF($D$2:D1, D2) > 0
)
```
Marca TRUE se o email ou telefone já existe em linhas anteriores.

#### Coluna K: isFakeLead
```
=IF(OR(
  ISNUMBER(SEARCH("test", C2)),
  ISNUMBER(SEARCH("admin", C2)),
  ISNUMBER(SEARCH("demo", C2)),
  AND(R2 < 3, P2 = 0)  // form < 3s E sem scroll
), TRUE, FALSE)
```
Marca TRUE se padrões suspeitos são detectados.

#### Coluna L: isBot
```
=IF(OR(
  ISNUMBER(SEARCH("bot", X2)),
  ISNUMBER(SEARCH("curl", X2)),
  AND(R2 < 1, Y2 <> "")  // submit < 1s E tem resolution
), TRUE, FALSE)
```
Marca TRUE se indicadores de bot são encontrados.

#### Coluna N: crmSyncStatus (validação via n8n)
Preenchido automaticamente por n8n, mas pode ser atualizado manualmente:
- **pending** — aguardando sync
- **received** — recebido no CRM
- **error** — erro ao sincronizar
- **duplicate_in_crm** — já existe no CRM

---

## Aba 2: Dashboard

Sheet de resumo executivo com KPIs consolidados. Usa QUERY, SUMIF, COUNTIF para agregar dados da aba "Leads".

### Seção 1: Métricas de Volume

```
Total de Leads:
=COUNTA(Leads!A2:A1000)

Novos Leads (últimos 7 dias):
=COUNTIFS(Leads!AC2:AC1000, ">="&TODAY()-7, Leads!AC2:AC1000, "<="&TODAY())

Leads Duplicados:
=COUNTIF(Leads!J2:J1000, TRUE)

Taxa de Duplicação:
=IFERROR(COUNTIF(Leads!J2:J1000, TRUE) / COUNTA(Leads!A2:A1000), 0)
```

### Seção 2: Qualidade de Leads

```
Fake Leads Detectados:
=COUNTIF(Leads!K2:K1000, TRUE)

Taxa de Fake:
=IFERROR(COUNTIF(Leads!K2:K1000, TRUE) / COUNTA(Leads!A2:A1000), 0)

Bots Detectados:
=COUNTIF(Leads!L2:L1000, TRUE)

Taxa de Bot:
=IFERROR(COUNTIF(Leads!L2:L1000, TRUE) / COUNTA(Leads!A2:A1000), 0)
```

### Seção 3: Engajamento

```
Engagement Score Médio:
=AVERAGEIF(Leads!H2:H1000, ">0", Leads!H2:H1000)

Heat Score Médio:
=AVERAGEIF(Leads!I2:I1000, ">0", Leads!I2:I1000)

Tempo Médio na Página:
=AVERAGE(Leads!Q2:Q1000)

Scroll Médio:
=AVERAGE(Leads!P2:P1000)
```

### Seção 4: CRM Sync

```
Leads Sincronizados:
=COUNTIF(Leads!N2:N1000, "received")

Taxa de Sync:
=IFERROR(COUNTIF(Leads!N2:N1000, "received") / COUNTA(Leads!A2:A1000), 0)

Erros de Sync:
=COUNTIF(Leads!N2:N1000, "error")

Pendentes:
=COUNTIF(Leads!N2:N1000, "pending")
```

### Seção 5: Attribution

```
Top UTM Sources:
=QUERY(Leads!A:G, "SELECT F, COUNT(A) WHERE A <> '' GROUP BY F ORDER BY COUNT(A) DESC LIMIT 10")

Top Campaigns:
=QUERY(Leads!A:G, "SELECT G, COUNT(A) WHERE A <> '' GROUP BY G ORDER BY COUNT(A) DESC LIMIT 10")

Top Devices:
=QUERY(Leads!A:G, "SELECT V, COUNT(A) WHERE A <> '' GROUP BY V ORDER BY COUNT(A) DESC")

Top Countries:
=QUERY(Leads!A:G, "SELECT AA, COUNT(A) WHERE A <> '' GROUP BY AA ORDER BY COUNT(A) DESC LIMIT 10")
```

---

## Aba 3: Validation Log

Sheet com detalhes de cada validação. n8n popula esta aba com registros de:
- Tentativas de duplicação
- Fake leads detectados
- Bots detectados
- Erros de CRM

### Estrutura de Colunas

| Col | Nome | Tipo | Descrição |
|-----|------|------|-----------|
| A | validationId | TEXT | UUID único |
| B | leadId | TEXT | Referência ao lead |
| C | validationType | TEXT | duplicate, fake, bot, crm_error |
| D | reason | TEXT | Descrição do motivo |
| E | severity | TEXT | low, medium, high, critical |
| F | status | TEXT | flagged, blocked, allowed |
| G | score | NUMBER | Score de confiança 0-100 |
| H | metadata | TEXT | JSON com detalhes |
| I | createdAt | DATETIME | Timestamp |
| J | resolvedAt | DATETIME | Quando foi resolvido |

### Fórmula de Alerta (condicional)

```
// Células com severity = "critical" destacadas em vermelho
Conditional Format:
- Format cells if... formula is custom formula
- =$E2="critical"
- Fill color: Red
```

---

## Aba 4: Settings

Configurações, listas de referência, e documentação de manutenção.

### Seção 1: Email Domains Temporários

Lista atualizada de domínios de email temporários para detecção de fake leads:

```
temporaryEmailDomains (uma por linha):
guerrillamail.com
tempmail.com
throwaway.email
10minutemail.com
mailinator.com
maildrop.cc
trashmail.com
yopmail.com
sharklasers.com
grr.la
testing.com
test.com
```

Fórmula para validação (usar em outra aba):
```
=COUNTIF(Settings!A:A, LOWER(RIGHT(C2, LEN(C2) - FIND("@", C2)))) > 0
```

### Seção 2: Generic Patterns (Fake Detection)

```
genericEmails:
test@
admin@
demo@
contact@contact
info@info
noreply@

genericNames:
test
admin
demo
usuario
cliente
joão silva
maria santos

genericPhones:
11999999999
21999999999
85999999999
9999999999
1111111111
0000000000
```

### Seção 3: Data Center IP Ranges

```
AWS Ranges:
52.0.0.0/8
54.0.0.0/8

Google Cloud:
34.0.0.0/10
35.0.0.0/8

Linode:
45.33.32.0/20
...
```

### Seção 4: Documentação de Manutenção

```
Última atualização: [data]
Responsável: [nome]
Próxima revisão: [data]

Tarefas de manutenção semanal:
☐ Verificar taxa de duplicação
☐ Revisar fake leads
☐ Monitorar erros de CRM
☐ Atualizar email domains temporários
☐ Limpar dados antigos (> 90 dias)
```

---

## Automatização com Apps Script

Script para automatizar limpeza e consolidação:

```javascript
function cleanupOldLeads() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Leads');
  const range = sheet.getDataRange();
  const values = range.getValues();
  const now = new Date();
  const ninetydaysAgo = new Date(now.getTime() - (90 * 24 * 60 * 60 * 1000));
  
  let rowsToDelete = [];
  for (let i = values.length - 1; i > 0; i--) {
    const createdDate = new Date(values[i][28]); // Column AC
    if (createdDate < ninetydaysAgo) {
      rowsToDelete.push(i + 1);
    }
  }
  
  rowsToDelete.forEach(row => {
    sheet.deleteRow(row);
  });
}

function updateDashboard() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  const dashboardSheet = spreadsheet.getSheetByName('Dashboard');
  dashboardSheet.getRange('A1').setValue(new Date());
  SpreadsheetApp.flush();
}

// Agendar:
// Diariamente às 1:00 da manhã: cleanupOldLeads()
// A cada 6 horas: updateDashboard()
```

---

## Integração com Data Studio

Recomenda-se criar um dashboard visual no Google Data Studio apontando para esta Sheets:

1. **Data Source**: Conectar ao Google Sheets (Leads + Dashboard)
2. **Charts recomendados**:
   - Line chart: Volume de leads por dia
   - Pie chart: Distribuição por UTM source
   - Gauge: Taxa de sincronização CRM
   - Scoreboard: Engagement score médio
   - Table: Top leads por heat score
3. **Filters**: Date range, utm_source, crm_type, validation_status

---

## Checklist de Implementação

- [ ] Criar Spreadsheet com 4 abas (Leads, Dashboard, Validation Log, Settings)
- [ ] Adicionar headers em cada aba
- [ ] Implementar todas as fórmulas de validação
- [ ] Testar n8n webhook → Sheets append
- [ ] Configurar conditional formatting (critical = vermelho)
- [ ] Criar Apps Script para limpeza automática
- [ ] Testar importação de dados de exemplo
- [ ] Agendar jobs no Apps Script
- [ ] Criar Data Studio dashboard
- [ ] Documentar acesso e permissões de compartilhamento
- [ ] Fazer backup inicial

---

## Segurança e Permissões

- **Permissão de view**: Times de analysts e managers
- **Permissão de edit**: Only GT lead + data engineer
- **Permissão de admin**: Only account owner + CTO
- **Dados PII**: Mascarar emails/phones em versão compartilhada
- **Auditoria**: Ativar revision history (automaticamente no Sheets)
- **Backup**: Scripts diários para backup em GCS

---

## Troubleshooting Comum

### Problema: Fórmulas retornam #REF!
**Solução**: Renomear abas, verificar range references, usar absolute references ($)

### Problema: n8n não consegue escrever em Sheets
**Solução**: Validar OAuth2 token, verificar permissões do service account, testar webhook

### Problema: Dashboard lento (QUERY com muitos dados)
**Solução**: Limpar dados antigos, usar FILTER em vez de QUERY, particionar dados por mês

### Problema: Duplicação de dados na aba Leads
**Solução**: Implementar leadId unique constraint em n8n, adicionar validação antes de append
