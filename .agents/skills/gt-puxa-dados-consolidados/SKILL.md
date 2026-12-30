---
name: gt-puxa-dados-consolidados
description: Consolida dados de Meta Ads, Google Ads, GA4 e Growth Pack de um cliente num único relatório. Ensina como conectar a API do Google Ads direto (sem Windsor) reusando credenciais de agência entre clientes, e como puxar Meta Ads e Growth Pack via MCP. Use sempre que precisar puxar métricas de campanha de um cliente, configurar acesso a uma conta de Google Ads nova, ou tiver dúvida de "não consigo puxar dado desse cliente".
area: gt
author: vitorbarbosa
version: 1.0.0
---

# gt-puxa-dados-consolidados

Consolida dados de múltiplas fontes (Meta Ads, Google Ads, GA4, Growth Pack) num único
relatório, pra check-ins e análises rápidas — sem precisar abrir 4 painéis diferentes.

**Papel:** Gestor de Tráfego

---

## 📋 O que faz

Puxa dados dos últimos 15/30/90 dias de:

- **Google Ads** — API direta, real (sem depender de Windsor, que foi descontinuado)
- **Meta Ads** — via MCP Meta Ads (não pelo script — ver "Como conectar" abaixo)
- **GA4** — via Data API (precisa de credencial dedicada, ver limitações)
- **Growth Pack** — via MCP Google Drive (lê a planilha direto, sem service account)

---

## 🔌 Como conectar cada fonte

### Google Ads — o principal valor desta skill

A parte mais chata de puxar dado de Google Ads não é código, é credencial. O jeito certo
de pensar nisso: **a maioria das credenciais é da agência, não do cliente** — você não
precisa refazer OAuth do zero pra cada cliente novo.

| Variável | Escopo | De onde vem |
|---|---|---|
| `GOOGLE_ADS_DEVELOPER_TOKEN` | Da agência | Reuse do `.env` de qualquer cliente seu que já funcione |
| `GOOGLE_ADS_OAUTH_CLIENT_ID` / `_SECRET` | Da agência | Idem — mesmo app OAuth do Google Cloud |
| `GOOGLE_ADS_OAUTH_REFRESH_TOKEN` | Do seu login Google | Idem, **se** esse login tiver acesso à conta do cliente novo (direto ou via conta gerenciadora/MCC) |
| `GOOGLE_ADS_CUSTOMER_ID` | Por cliente, sempre | Google Ads, logado na conta do cliente, canto superior direito (formato `123-456-7890`, tire os hifens no `.env`) |
| `GOOGLE_ADS_LOGIN_CUSTOMER_ID` | Por cliente, só se a conta for gerenciada via MCC | Ver fluxo de erro abaixo |

**Fluxo pra configurar um cliente novo:**
1. Copie as 3 credenciais de agência (`DEVELOPER_TOKEN`, `OAUTH_CLIENT_ID`, `OAUTH_CLIENT_SECRET`) e o `OAUTH_REFRESH_TOKEN` do `.env` de qualquer cliente seu que já funcione.
2. Peça (ou descubra no Google Ads, logado na conta certa) só o `GOOGLE_ADS_CUSTOMER_ID` do cliente novo.
3. Teste. Se der `403 USER_PERMISSION_DENIED` com a mensagem "the manager's customer id must be set in the login-customer-id header" → a conta é gerenciada via uma conta gerenciadora (MCC). Descubra o Customer ID dessa MCC (aparece quando você troca de conta no Google Ads) e adicione `GOOGLE_ADS_LOGIN_CUSTOMER_ID` (sem hifens). **Não adivinhe o ID da MCC** — cada agência/time pode ter mais de uma.
4. Se continuar dando `403` mesmo com o header certo, seu login Google realmente não tem acesso a essa conta — aí precisa de um novo consentimento OAuth, ou pedir acesso na conta do cliente pro seu e-mail.
5. **Antes de assumir credencial errada, verifique o erro:** se for `404` puro (não `401`/`403`), é a versão da API que ficou desatualizada (`clients/google-client.ts`, variável `GOOGLE_ADS_API_VERSION`) — a Google Ads API lança versão nova a cada poucos meses. Pesquise "Google Ads API current version" antes de mexer em credencial.

### Meta Ads — via MCP, não por este script

O client `clients/meta-client.ts` deste CLI tem bugs conhecidos e não é o caminho certo.
Use o **MCP Meta Ads** diretamente (ferramentas `mcp__claude_ai_Meta_Ads__*`, ex:
`ads_get_ad_entities` com `level: ad_account` ou `campaign`). Precisa estar autorizado
em claude.ai → conectores. Se você acabou de autorizar e as ferramentas não aparecem,
**abra uma conversa nova** — autorizar no meio de uma sessão já aberta não recarrega os
MCPs disponíveis nela.

### GA4 — hoje bloqueado, precisa de credencial dedicada

Reusar o token OAuth do Google Ads **não funciona** pra GA4 — dá `403
ACCESS_TOKEN_SCOPE_INSUFFICIENT`, porque o consentimento original não pediu o escopo
`analytics.readonly`. Pra funcionar de verdade: ou uma service account com acesso à
propriedade GA4 (Admin → Gerenciamento de acesso à propriedade), ou um novo consentimento
OAuth pedindo `https://www.googleapis.com/auth/analytics.readonly`. Também vale confirmar
`GA4_PROPERTY_ID` (numérico) — não confundir com o Measurement ID (`G-XXXXXXX`), são
coisas diferentes.

### Growth Pack (Google Sheets) — via MCP Google Drive

Não precisa de service account: leia a planilha direto com
`mcp__claude_ai_Google_Drive__read_file_content`, usando o file ID da URL da planilha.
**Cuidado com planilhas grandes/antigas** — geralmente têm várias abas concatenadas no
texto retornado (dashboards quebrados com `#REF!` misturados com a tabela real). Ache a
tabela com linhas `Ano` / `Mês` (série mensal contínua) e, se for grande, salve em disco
e alinhe cada métrica ao cabeçalho por índice via script — nunca alinhando colunas de
uma tabela de 50+ colunas de cabeça.

---

## 🚀 Como usar (CLI)

`ts-node` não vem instalado — use `tsx`:

```bash
npm install --no-save tsx date-fns
```

Carregue o `.env` do cliente antes de rodar (o script lê `process.env`, não lê o arquivo sozinho):

```bash
set -a && source "squads/{seu-squad}/clientes/{seu-cliente}/.env" && set +a
npx tsx .claude/skills/gt-puxa-dados-consolidados/cli.ts --client {slug-do-cliente} --days 30 --sources google
```

Opções: `--days 15|30|90`, `--sources meta,google,ga4,growth_pack` (ou combine),
`--format json|markdown|csv|html`.

**Pré-requisito:** o cliente precisa estar cadastrado em `bases/traffic-data/clients-reference.json`
(arquivo pessoal seu, gitignored — não vem preenchido com clientes de outra pessoa). Se
você é um gestor de tráfego diferente rodando esta skill pela primeira vez, crie esse
arquivo com os seus próprios clientes (slug + nome), seguindo o formato que o
`utils/validation.ts` espera.

Meta Ads e Growth Pack **não passam por este CLI** — são chamados via MCP direto pelo
agente (ver seção "Como conectar" acima).

---

## 📊 Output exemplo (JSON)

```json
{
  "client": "Meu Cliente",
  "period": { "start": "2026-06-28", "end": "2026-07-28", "days": 30 },
  "consolidated": {
    "google_ads": {
      "status": "OK",
      "spend": 4428.38,
      "impressions": 18409,
      "clicks": 732,
      "conversions": 40,
      "cpc": 6.05,
      "cpm": 240.55
    }
  },
  "summary": {
    "total_spend": 4428.38,
    "total_conversions": 40,
    "cost_per_conversion": 110.71
  }
}
```

---

## 🐛 Troubleshooting

| Sintoma | Causa provável |
|---|---|
| `404` puro chamando Google Ads | Versão da API desatualizada em `GOOGLE_ADS_API_VERSION` |
| `403 USER_PERMISSION_DENIED` + menção a "login-customer-id" | Conta gerenciada via MCC — falta `GOOGLE_ADS_LOGIN_CUSTOMER_ID` |
| `403` mesmo com `LOGIN_CUSTOMER_ID` certo | Seu login não tem acesso real a essa conta — precisa de novo consentimento OAuth |
| `403 ACCESS_TOKEN_SCOPE_INSUFFICIENT` no GA4 | Token do Google Ads não serve pra GA4 — precisa de credencial com escopo `analytics.readonly` |
| "Cliente não encontrado" | Slug não está em `bases/traffic-data/clients-reference.json` (arquivo pessoal, cadastre o seu) |
| Funciona num cliente, não em outro | Confira nome exato das variáveis no `.env` daquele cliente — erro de nome (`CUSTOMER_ID` vs `ACCOUNT_ID`) é a causa mais comum |

---

## 🔗 Mais detalhes técnicos

Ver [README.md](./README.md) desta skill pra estrutura de arquivos, estado de cada
integração e notas de implementação.
