# gt-puxa-dados-consolidados — Implementação Fase 1 MVP

**Status:** ✅ Fase 1 MVP (29/06/2026) + integrações reais validadas em produção (28/07/2026, cliente Multidados TI)
**Arquitetura:** TypeScript standalone
**Fontes com dado real confirmado:** Google Ads (API direta), Meta Ads (via MCP, não via este script), Growth Pack (via MCP Google Drive, não via este script)
**Fonte ainda bloqueada:** GA4 (falta credencial dedicada com escopo `analytics.readonly`)

> **Se você está tentando puxar métricas de um cliente novo e não está conseguindo, vá direto pra "🔑 Credenciais por fonte — onde conseguir cada uma" abaixo.** É a seção que documenta exatamente o que funcionou de verdade na Multidados TI.

---

## 📁 Estrutura de arquivos

```
.claude/skills/gt-puxa-dados-consolidados/
├── SKILL.md                    ← User guide (especificação)
├── README.md                   ← Este arquivo
├── types.ts                    ← Tipos TypeScript
├── index.ts                    ← Lógica principal
├── cli.ts                      ← CLI entry point
├── clients/
│   ├── meta-client.ts         ← Integração Meta (mock)
│   ├── google-client.ts       ← Integração Google (mock)
│   ├── ga4-client.ts          ← Integração GA4 (mock)
│   └── sheets-client.ts       ← Integração Growth Pack (mock)
├── utils/
│   ├── validation.ts          ← Validação de clientes
│   └── consolidate.ts         ← Cálculos de resumo
└── __tests__/
    └── consolidation.test.ts  ← Suite de testes
```

---

## 🚀 Como usar

### Rodar via CLI

`ts-node` NÃO está instalado no projeto — use `tsx` (mais leve, não precisa de tsconfig).
Se for a primeira vez rodando no seu ambiente, instale as duas dependências que faltam
(não são dependências permanentes do projeto, por isso `--no-save`):

```bash
npm install --no-save tsx date-fns
```

Depois, sempre carregue o `.env` do cliente (em `squads/{squad}/clientes/{cliente}/.env`)
nas variáveis de ambiente antes de rodar — o script lê `process.env` diretamente, não lê
o arquivo `.env` sozinho:

```bash
# Consolidar últimos 30 dias de um cliente (Google Ads, ex: Multidados TI)
set -a && source "squads/ROI Wolves/clientes/multidados-ti/.env" && set +a
npx tsx .claude/skills/gt-puxa-dados-consolidados/cli.ts --client multidados-ti --days 30 --format json --sources google

# Especificar período (15, 30 ou 90 dias) e múltiplas fontes
npx tsx .claude/skills/gt-puxa-dados-consolidados/cli.ts --client multidados-ti --days 30 --sources google,ga4,growth_pack
```

**Meta Ads e Growth Pack NÃO passam por este CLI** — ver seção de credenciais abaixo,
elas usam MCPs chamados diretamente pelo agente, não este script Node.

### Usar no código TypeScript

```typescript
import { run } from './index';

const result = await run({
  client_slug: 'pincel-atomico',
  days: 30,
  sources: ['meta', 'google', 'ga4', 'growth_pack'],
  format: 'json',
});

if (result.success) {
  console.log(result.data);
} else {
  console.error(result.error);
}
```

---

## 📊 Output exemplo

```json
{
  "client": "Pincel Atômico",
  "squad": "ROI WOLVES",
  "period": {
    "start": "2026-05-30",
    "end": "2026-06-29",
    "days": 30
  },
  "sources": {
    "meta": {
      "status": "OK",
      "last_updated": "2026-06-29T22:00:00Z",
      "data_points": 1
    },
    "google": {
      "status": "OK",
      "last_updated": "2026-06-29T22:00:00Z",
      "data_points": 1
    },
    "ga4": {
      "status": "OK",
      "last_updated": "2026-06-29T22:00:00Z",
      "data_points": 1
    },
    "growth_pack": {
      "status": "OK",
      "last_updated": "2026-06-29T22:00:00Z",
      "data_points": 1
    }
  },
  "consolidated": {
    "meta_ads": {
      "status": "OK",
      "spend": 5420.50,
      "impressions": 245320,
      "clicks": 12845,
      "cpc": 0.42,
      "cpm": 22.11,
      "conversions": 186,
      "conversion_rate": 1.45,
      "roas": 3.20
    },
    "google_ads": {
      "status": "OK",
      "spend": 4424.50,
      "impressions": 98420,
      "clicks": 8950,
      "cpc": 0.49,
      "cpm": 45.00,
      "conversions": 226,
      "conversion_rate": 2.52,
      "roas": 4.80
    },
    "ga4": {
      "status": "OK",
      "sessions": 12450,
      "users": 8920,
      "bounce_rate": 35.40,
      "avg_session_duration": 3.22,
      "conversions": 412,
      "total_revenue": 39840.00,
      "conversion_rate": 3.31
    },
    "growth_pack": {
      "status": "OK",
      "observations": "Dados sincronizados corretamente com APIs",
      "sync_status": "in_sync"
    }
  },
  "summary": {
    "total_spend": 9845.00,
    "total_conversions": 412,
    "total_revenue": 39840.00,
    "roas": 4.05,
    "cost_per_conversion": 23.89,
    "cost_per_lead": 23.89
  }
}
```

---

## 🧪 Rodar testes

```bash
# Rodar todos os testes
npm test

# Rodar testes da skill específica
npm test -- gt-puxa-dados-consolidados

# Rodar com coverage
npm test -- --coverage
```

**Testes inclusos:**
- ✅ Validação de cliente
- ✅ Consolidação de dados
- ✅ Períodos (15, 30, 90 dias)
- ✅ Seleção de fontes
- ✅ Cálculos de resumo
- ✅ Detecção de anomalias
- ✅ Tratamento de erros

---

## 🔄 Estado atual (Fase 1 MVP)

### ✅ Implementado

- [x] Tipos TypeScript (types.ts)
- [x] Lógica principal de consolidação (index.ts)
- [x] Clientes de API com mock data (meta, google, ga4, sheets)
- [x] Validação de clientes
- [x] Cálculo de resumo
- [x] Detecção de anomalias
- [x] CLI entry point
- [x] Testes unitários
- [x] Documentação (SKILL.md + README.md)

### ⏳ Próximos (Fase 2)

- [x] Integração real com Google Ads — API direta, sem Windsor (validado 28/07/2026, Multidados TI)
- [x] Meta Ads real — via MCP dedicado, não via este CLI (validado 28/07/2026)
- [x] Growth Pack real — via MCP Google Drive, não via este CLI (validado 28/07/2026)
- [ ] GA4 Data API real — bloqueado, falta credencial com escopo `analytics.readonly`
- [ ] Consertar bug do `meta-client.ts` deste CLI (endpoint + pixel_id≠ad_account_id) — baixa prioridade, já que Meta funciona via MCP
- [ ] Formatação Markdown / CSV / HTML
- [ ] Caching (Redis/Supabase)
- [ ] Logging & auditoria

### 📋 Backlog (Fase 3+)

- [ ] Comparação com período anterior
- [ ] Ranking de campanhas por ROAS
- [ ] Sugestões de IA automáticas
- [ ] Webhook automático
- [ ] Relatório diário automático

---

## 🔑 Credenciais por fonte — onde conseguir cada uma

Cada cliente tem seu próprio `.env` em `squads/{squad}/clientes/{cliente}/.env` (copie de
`.env.example` na mesma pasta). As credenciais NÃO são as mesmas entre clientes — cada um
tem sua própria conta de anúncios, sua própria propriedade GA4, etc. O que é reutilizável
entre clientes é o **client de código** (`clients/*.ts`), não as credenciais.

### Google Ads — funciona via API direta (Windsor foi descontinuado, jul/2026)

**⭐ A MAIORIA DAS CREDENCIAIS É DA AGÊNCIA, NÃO DO CLIENTE.** Descoberto 28/07/2026 ao
configurar Conect Envios depois de Multidados TI — não precisa refazer OAuth do zero
pra cada cliente novo:

| Variável | Escopo | De onde vem |
|---|---|---|
| `GOOGLE_ADS_DEVELOPER_TOKEN` | Agência (V4) | Reuse do `.env` de qualquer cliente que já funcione |
| `GOOGLE_ADS_OAUTH_CLIENT_ID` / `_SECRET` | Agência (V4) | Idem — mesmo app OAuth do Google Cloud |
| `GOOGLE_ADS_OAUTH_REFRESH_TOKEN` | Do login Google que autorizou | Idem, **se** esse login tiver acesso à conta do cliente novo (direto ou via MCC) |
| `GOOGLE_ADS_CUSTOMER_ID` | Por cliente, sempre | Google Ads, logado na conta do cliente, canto superior direito (formato `123-456-7890`, tirar os hifens no `.env`) |
| `GOOGLE_ADS_LOGIN_CUSTOMER_ID` | Por cliente, só se a conta for gerenciada via MCC | Ver "Erro USER_PERMISSION_DENIED" abaixo |

**Fluxo pra configurar um cliente novo:**
1. Copie as 3 credenciais de agência (`DEVELOPER_TOKEN`, `OAUTH_CLIENT_ID`, `OAUTH_CLIENT_SECRET`) e o `OAUTH_REFRESH_TOKEN` de qualquer `.env` de cliente que já funcione (ex: `multidados-ti/.env`).
2. Peça só o `GOOGLE_ADS_CUSTOMER_ID` do cliente novo.
3. Teste. Se der `403 USER_PERMISSION_DENIED` com a mensagem "the manager's customer id must be set in the login-customer-id header" → a conta é gerenciada via MCC. Pergunte ao usuário o Customer ID da conta gerenciadora (MCC) e adicione `GOOGLE_ADS_LOGIN_CUSTOMER_ID` (sem hifens) — **não adivinhe o ID da MCC**, mesmo que já saiba o de outro cliente (MCCs diferentes existem).
4. Se continuar dando `403` mesmo com o header certo, o login Google desse refresh token realmente não tem acesso à conta — aí sim precisa de um consentimento OAuth novo (ou pedir acesso na conta do cliente pro e-mail da V4).

**Se der 404 puro (não 401/403) chamando a API:** a versão hardcoded em
`clients/google-client.ts` (`GOOGLE_ADS_API_VERSION`, default atual `v25`) ficou
desatualizada — a Google Ads API lança uma versão nova a cada poucos meses e aposenta
as antigas. Pesquise "Google Ads API current version" antes de assumir que a credencial
está errada. Pode sobrescrever sem editar código: `GOOGLE_ADS_API_VERSION=v26 npx tsx ...`.

### Meta Ads — usar o MCP, não este script

O `clients/meta-client.ts` deste CLI tem um bug conhecido (chama `graph.instagram.com` em
vez de `graph.facebook.com`, e usa o Pixel ID como se fosse Ad Account ID — os dois são IDs
diferentes na Meta). **Não conserte isso primeiro** — use o MCP Meta Ads diretamente
(ferramentas `mcp__claude_ai_Meta_Ads__*`, ex: `ads_get_ad_entities` com `level: ad_account`
ou `campaign`). Precisa estar autorizado em claude.ai > conectores; se você acabou de
autorizar e as ferramentas não aparecem, **abra uma conversa nova** — autorização no meio
de uma sessão já aberta não recarrega os MCPs disponíveis nela.

### GA4 — bloqueado até ter credencial dedicada

```env
GA4_PROPERTY_ID=      # numérico, NÃO é o Measurement ID (G-XXXXXXX)
                       # GA4 Admin > Configurações da propriedade > ID da propriedade
```

O `clients/ga4-client.ts` reusa o token OAuth do Google Ads como fallback — **isso falha**
com `403 ACCESS_TOKEN_SCOPE_INSUFFICIENT`, porque o consentimento original só concedeu
escopo `adwords`/`datamanager`, não `analytics.readonly`. Pra funcionar de verdade,
precisa de uma credencial dedicada: ou uma service account com acesso à propriedade GA4
(Admin > Gerenciamento de acesso à propriedade), ou um novo OAuth consent pedindo o escopo
`https://www.googleapis.com/auth/analytics.readonly`.

### Growth Pack (Google Sheets) — usar MCP Google Drive, não parsing automático

Não existe `GOOGLE_SERVICE_ACCOUNT` configurado pra nenhum cliente hoje, e não é
necessário: leia a planilha direto com `mcp__claude_ai_Google_Drive__read_file_content`
usando o file ID da URL da planilha (já em `links.md`/`.env` de cada cliente que tem
Growth Pack configurado). **Não confie em parsing automático cego** — planilhas reais
geralmente têm várias abas concatenadas no texto retornado (dashboards antigos com
`#REF!` quebrado, misturados com a tabela mestre real). Localize a tabela com linhas
`Ano` / `Mês` (série mensal contínua) e, se o arquivo for grande, salve em disco e alinhe
cada métrica ao cabeçalho por índice via script (Python/Node) — nunca alinhando colunas de
uma tabela de 50+ colunas de cabeça, o risco de erro de offset é real (já aconteceu).

---

## 🔗 Referências

| Documento | Descrição |
|-----------|-----------|
| [SKILL.md](./SKILL.md) | User guide (como usar a skill) |
| [IMPLEMENTATION-ROADMAP.md](../docs/IMPLEMENTATION-ROADMAP.md) | Detalhes técnicos de implementação |
| [API-SPECS.md](../api-specs/README.md) | Endpoints e autenticação de cada API |
| [response-examples.json](../api-specs/response-examples.json) | Exemplos de respostas reais |

---

## 💡 Notas

### Estado real por cliente

Ter o client de código funcionando (`google-client.ts`) não significa que TODO cliente
já tem dado real — cada cliente precisa das próprias credenciais no `.env` dele. Antes de
assumir que "não funciona", confira se o `.env` daquele cliente específico tem as
variáveis certas (ver seção de credenciais acima) — a causa mais comum de "não consigo
puxar de outro projeto" é `.env` incompleto ou desatualizado pro cliente em questão, não
um bug no código compartilhado.

### Parallelização

Todos os fetches rodam em paralelo com `Promise.allSettled()`:
- Meta + Google + GA4 + Sheets simultaneamente
- Se uma falhar, outras continuam
- Resultado consolidado mesmo com falhas parciais

---

## 🐛 Troubleshooting

### "Cliente não encontrado"

```
❌ Cliente não encontrado: cliente-fake
```

Solução: Usar slug correto. Ver lista com:
```bash
npx ts-node -e "import { listClients } from './utils/validation'; console.log(listClients().map(c => c.slug).join(', '))"
```

### "Funciona num cliente mas não em outro"

Google Ads, GA4 e Growth Pack usam credenciais **por cliente** — não existe uma credencial
global que funcione pra todos. Confira o `.env` do cliente específico (
`squads/{squad}/clientes/{cliente}/.env`) contra a seção "Credenciais por fonte" acima:
o nome exato das variáveis importa (`GOOGLE_ADS_CUSTOMER_ID` ≠ `GOOGLE_ADS_ACCOUNT_ID`,
por exemplo — um erro de nome faz a credencial parecer "ausente" mesmo estando preenchida).

### "Dados mock ou erro de rede?"

`google-client.ts` já é real (não mock) desde 28/07/2026. `meta-client.ts`,
`ga4-client.ts` e `sheets-client.ts` ainda têm código de chamada real mas sem
credencial funcionando pra todo cliente — ver seção de credenciais acima pra saber
qual caminho usar de fato pra cada fonte hoje.

### TypeScript erros de compilação?

```bash
npm run typecheck
```

---

**Criado:** 29 de junho de 2026  
**Última atualização:** Fase 1 MVP completa
