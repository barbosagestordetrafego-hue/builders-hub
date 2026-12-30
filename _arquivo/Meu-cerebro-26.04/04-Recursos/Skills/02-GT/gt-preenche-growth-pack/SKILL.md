
> ← [[Skills/02-GT/README|Skills Gt]] · [[Skills/SKILLS-INDEX|Todas as Skills]] · [[HOME]]

---
name: gt-preenche-growth-pack
description: Puxa MQL (L2), SQL (L3) e Vendas (L4) do Kommo CRM de um cliente e entrega os números prontos para colar no Growth Pack. Salva a config do cliente (subdomínio, token, Sheets ID, célula) para não precisar preencher de novo. Use sempre que for preencher o Growth Pack ou quiser saber quantos MQL/SQL/Vendas um cliente teve num período.
area: gt
author: vitorbarbosa
version: 1.0.0
---

# /gt-preenche-growth-pack

Puxa automaticamente os leads com tag L2 (MQL), L3 (SQL) e L4 (Venda) do Kommo CRM de um cliente e entrega os números prontos para colar no Growth Pack — sem abrir o Kommo, sem contar na mão.

## Como usar

Roda `/gt-preenche-growth-pack` e segue o fluxo abaixo.

---

## Fluxo completo

### Passo 1 — Identificar o cliente

Pergunta:
> "Qual cliente? (ex: multidados-ti, pincel-atomico)"

Com o nome do cliente, descobre o squad lendo os diretórios em `squads/`. Se houver mais de um match, pergunta qual squad.

Caminho da KB do cliente: `squads/{squad}/clientes/{cliente}/`

---

### Passo 2 — Carregar ou criar configuração do Kommo

Verifica se existe o arquivo `squads/{squad}/clientes/{cliente}/.env`:

```bash
cat "squads/{squad}/clientes/{cliente}/.env" 2>/dev/null
```

**Se já existe**, lê as variáveis:
- `KOMMO_SUBDOMAIN` — subdomínio da conta (ex: `minhaempresa`)
- `KOMMO_TOKEN` — token de longa duração do Kommo
- `SHEETS_ID` — ID do Google Sheets do Growth Pack (opcional)
- `SHEETS_ABA` — nome da aba no Sheets (opcional)
- `SHEETS_CELULA_MQL` — célula do MQL ex: `B5` (opcional)
- `SHEETS_CELULA_SQL` — célula do SQL ex: `B6` (opcional)
- `SHEETS_CELULA_VENDA` — célula da Venda ex: `B7` (opcional)

**Se não existe**, coleta e salva:

1. "Qual o subdomínio do Kommo do cliente?" (ex: na URL `empresa.kommo.com`, o subdomínio é `empresa`)
2. "Cole o token de API do Kommo" (Configurações → Integrações → Chaves e tokens → Token de longa duração)
3. "Tem o ID do Google Sheets do Growth Pack? (opcional — pode pular por agora)"
   - Se sim: "Qual a aba e as células? ex: `Resumo`, MQL em `B5`, SQL em `B6`, Venda em `B7`"

Salva no `.env`:

```bash
cat > "squads/{squad}/clientes/{cliente}/.env" << 'EOF'
KOMMO_SUBDOMAIN={subdominio}
KOMMO_TOKEN={token}
SHEETS_ID={sheets_id}
SHEETS_ABA={aba}
SHEETS_CELULA_MQL={celula_mql}
SHEETS_CELULA_SQL={celula_sql}
SHEETS_CELULA_VENDA={celula_venda}
EOF
```

---

### Passo 3 — Definir período

Pergunta:
> "Qual período? (ex: 01/05/2026 até 19/05/2026)"

Aceita formatos:
- `DD/MM/YYYY até DD/MM/YYYY`
- "mês atual" → primeiro ao último dia do mês corrente
- "últimos 15 dias" → hoje menos 15 dias até hoje
- "mês passado" → primeiro ao último dia do mês anterior

Converte para Unix timestamp (segundos):
```bash
# Exemplo para 01/05/2026 00:00:00 e 19/05/2026 23:59:59
date -j -f "%d/%m/%Y %H:%M:%S" "01/05/2026 00:00:00" "+%s"   # macOS
date -d "2026-05-01 00:00:00" "+%s"                            # Linux
```

---

### Passo 4 — Puxar leads do Kommo por tag

Para cada tag (L2, L3, L4), faz a chamada à API com paginação:

```bash
# Substituir: SUBDOMINIO, TOKEN, TAG, FROM_TS, TO_TS
curl -s -X GET \
  "https://{SUBDOMINIO}.kommo.com/api/v4/leads?limit=250&page=1&filter[tags][]={TAG}&filter[created_at][from]={FROM_TS}&filter[created_at][to]={TO_TS}" \
  -H "Authorization: Bearer {TOKEN}" \
  -H "Content-Type: application/json"
```

**Trata a resposta:**
- Se `_embedded.leads` existe → conta os leads retornados
- Se há `_links.next` na resposta → tem mais páginas, repete com `page=2`, `page=3`... até não ter mais `_links.next`
- Se a resposta for vazia ou `total_count: 0` → 0 leads com essa tag no período

Faz isso para:
- `L2` → MQL
- `L3` → SQL  
- `L4` → Venda

**Alternativa se o filtro por tag não funcionar diretamente:**
Usa o endpoint de tags para descobrir os IDs:
```bash
curl -s "https://{SUBDOMINIO}.kommo.com/api/v4/leads/tags?filter[name]=L2" \
  -H "Authorization: Bearer {TOKEN}"
```
Então filtra por `filter[tags][id][]={tag_id}` em vez de nome.

---

### Passo 5 — Exibir resultado

Mostra o resultado formatado:

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📊 {NOME DO CLIENTE} — {período}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
MQL (L2):   {N}
SQL (L3):   {N}
Venda (L4): {N}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

Pergunta:
> "Quer rodar para outro cliente também?"

---

### Passo 6 — (Opcional) Escrever no Google Sheets

Se `SHEETS_ID` estiver configurado, pergunta:
> "Quer que eu tente escrever direto no Google Sheets? (precisa da CLI `gcloud` ou `oauth2l` configurada)"

Se o usuário aceitar e a autenticação estiver disponível, usa a Sheets API via curl:

```bash
curl -s -X PUT \
  "https://sheets.googleapis.com/v4/spreadsheets/{SHEETS_ID}/values/{ABA}!{CELULA_MQL}?valueInputOption=USER_ENTERED" \
  -H "Authorization: Bearer $(gcloud auth print-access-token)" \
  -H "Content-Type: application/json" \
  -d '{"values": [["{N_MQL}"]]}'
```

Repete para SQL e Venda.

Se não tiver autenticação Google configurada, informa:
> "Não encontrei autenticação Google configurada. Os números estão acima — é só copiar."

---

## Erros comuns

| Erro | Causa | Solução |
|------|-------|---------|
| `401 Unauthorized` | Token expirado ou errado | Gera novo token no Kommo → Configurações → Integrações |
| `0 leads` quando esperava mais | Filtro de data usa `created_at` — leads criados antes do período com tag adicionada depois não aparecem | Use o endpoint `/api/v4/leads` sem filtro de data e filtre por tag + data de atualização do contato |
| Tag não encontrada | Nome diferente no Kommo (maiúscula, espaço) | Confere com `GET /api/v4/leads/tags` e usa o ID em vez do nome |
| Subdomínio errado | URL digitada errada | Pega diretamente da URL do navegador quando estiver logado no Kommo |

## Observações técnicas

- O Kommo retorna no máximo 250 leads por página — sempre verificar `_links.next` para paginação
- O token de longa duração do Kommo não expira a menos que seja revogado manualmente
- O filtro `filter[created_at]` filtra pela data de criação do lead, não pela data que a tag foi adicionada
- Para contar leads que receberam a tag num período específico, seria necessário usar o log de eventos da API (`/api/v4/events`) — mais complexo, implementar se o usuário pedir
