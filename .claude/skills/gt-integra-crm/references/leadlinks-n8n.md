# LeadLinks via n8n

Automação validada que conecta uma Landing Page (via n8n) → LeadLinks → CRM comercial do cliente (ex: ExactSales). A LeadLinks tem um endpoint **unificado** que cria contato + empresa + negociação numa chamada só e, se o cliente já tiver um webhook de saída configurado no painel da LeadLinks (evento `deal.created`), o lead é encaminhado automaticamente pro CRM comercial — sem precisar programar essa segunda perna.

## Quando usar

- Cliente pede pra conectar formulário/LP a um CRM comercial e a agência de tráfego usa LeadLinks como camada intermediária de tracking/roteamento.
- Node HTTP Request no n8n retornando `401 Invalid API key`.
- Node retornando `ETIMEDOUT` ao chamar a API da LeadLinks.
- Lead aparece na planilha de backup / Google Chat mas não chega no CRM comercial do cliente.
- Payload retorna `200 OK` mas nada é criado do lado da LeadLinks (geralmente falta um campo obrigatório).

## Pré-requisitos

- [ ] Chave de API da LeadLinks gerada em **Configurações → API / Integrações** dentro do painel da LeadLinks
- [ ] Webhook de saída já configurado no painel LeadLinks pro evento `deal.created` apontando pro CRM comercial (ex: ExactSales) — **isso é feito no painel da LeadLinks, não no n8n**. Sem isso, o lead fica só na LeadLinks e não é encaminhado.
- [ ] n8n com webhook recebendo os dados do formulário/LP

## Endpoint e autenticação

```
POST https://api.leadlinks.app/public/tracking/create-lead
```

- **Domínio correto:** `api.leadlinks.app` — **não** `api.leadlinks.com.br`. Usar o domínio errado resulta em `ETIMEDOUT` (a conexão nem completa, porque o host não existe/não responde nessa rota).
- **Header de autenticação:** `x-api-key: {SUA_CHAVE}` — **não** `Authorization: Bearer {SUA_CHAVE}`. Usar Bearer resulta em `401 Invalid API key` mesmo com a chave certa, porque o esquema de auth está errado, não a chave.

## Payload — estrutura mínima que funciona

O ponto mais fácil de errar: **o campo `deal` é obrigatório para a criação unificada completa.** Um payload só com `contact` + `company` retorna `200 OK` com `success: true`, mas sem `deal` a negociação não é criada — e como o webhook de saída da LeadLinks dispara no evento `deal.created`, **nada é encaminhado pro CRM comercial** mesmo a chamada "tendo dado certo".

```json
{
  "integration_source": "lp-nome-do-cliente",
  "contact": {
    "name": "Nome do Lead",
    "email": "lead@empresa.com",
    "phone": "(11) 99999-9999"
  },
  "company": {
    "name": "Empresa do Lead"
  },
  "deal": {
    "title": "Nome do Lead — (11) 99999-9999"
  }
}
```

- `integration_source`: obrigatório. Identifica a origem (ex: `"lp-multidados-v4"`). Usar um valor único por cliente/LP ajuda a filtrar depois no painel da LeadLinks.
- `contact`: obrigatório. Precisa de pelo menos `email` **ou** `phone`. Aceita também `position` e `custom_fields`.
- `company`: opcional, mas recomendado sempre que a LP capturar nome da empresa — melhora a deduplicação.
- `deal`: **obrigatório na prática** para o fluxo de encaminhamento automático funcionar. `title` é o campo mínimo.
- **Blocos opcionais adicionais** que a LeadLinks aceita e que a agência normalmente já tem disponível na LP: `utm` (source/medium/campaign/term/content — vale mandar sempre que a LP captura UTM, fecha o loop de atribuição), `conversion`, `consents`.

### Resposta de sucesso (200)

```json
{
  "success": true,
  "contact_id": "uuid",
  "company_id": "uuid",
  "deal_id": "uuid"
}
```

Se a resposta não tiver `deal_id`, o payload não incluiu (ou incluiu incorreto) o bloco `deal` — corrija e reteste antes de investigar o lado do CRM comercial.

## Montando o node HTTP Request no n8n

- **Method:** `POST`
- **URL:** `https://api.leadlinks.app/public/tracking/create-lead`
- **Send Headers:** ativado, com:
  - `x-api-key`: a chave gerada no painel
  - `Content-Type`: `application/json`
- **Send Body:** JSON, com o payload acima usando expressões `{{ $json.Campo }}` pra puxar os dados do node anterior.
- **Continue on Fail:** deixar **desligado** enquanto estiver debugando — com essa opção ligada, o node engole erros silenciosamente e a execução aparece como "sucesso" mesmo quando a chamada pra LeadLinks falhou. Só religar depois de confirmar que o fluxo está 100% funcional, e mesmo assim considerar se vale a pena (erro silencioso em produção também esconde problema real).

## Testando

1. **Valide a chave e o payload fora do n8n primeiro**, com curl — isola se o problema é a integração LeadLinks ou o workflow n8n:

```bash
curl -X POST "https://api.leadlinks.app/public/tracking/create-lead" \
  -H "x-api-key: SUA_CHAVE_AQUI" \
  -H "Content-Type: application/json" \
  -d '{
    "integration_source": "teste-curl",
    "contact": { "name": "Teste", "email": "teste@teste.com", "phone": "(11) 99999-9999" },
    "company": { "name": "Empresa Teste" },
    "deal": { "title": "Teste — (11) 99999-9999" }
  }'
```

Se isso retornar `deal_id`, o problema está no n8n (payload malformado, header não configurado, etc), não na LeadLinks.

2. **No n8n, execute o node isoladamente** ("Execute Step") em vez de só confiar que o webhook disparou — uma execução "success" no nível do workflow não garante que cada node individual funcionou, especialmente com `continueOnFail` ligado em algum node anterior.

3. **Confirme nos dois lados:** o deal precisa aparecer no painel da LeadLinks **e** o card correspondente precisa chegar no CRM comercial (ex: ExactSales). Se aparecer só na LeadLinks, o problema é o webhook de saída (configurado no painel da LeadLinks, fora do n8n) — não tem o que ajustar no lado do n8n.

## Erros comuns e soluções

| Erro | Causa | Solução |
|------|-------|---------|
| `401 - Invalid API key` | Header usando `Authorization: Bearer` em vez de `x-api-key` | Troca o header pra `x-api-key: {chave}` — sem prefixo `Bearer` |
| `401 - Invalid API key` (mesmo com `x-api-key` certo) | Chave errada/expirada, ou copiada de outro ambiente (ex: chave de outra LP do mesmo cliente) | Gera chave nova em Configurações → API/Integrações e confirma que é a chave certa pro app-key daquela integração |
| `ETIMEDOUT` ao chamar a API | Domínio errado — usou `api.leadlinks.com.br` em vez de `api.leadlinks.app` | Corrige o domínio no node HTTP Request |
| `200 OK` mas nada chega no CRM comercial | Payload sem o bloco `deal` — sem `deal_id` na resposta, o evento `deal.created` nunca dispara | Adiciona `deal: { title: "..." }` no payload |
| `200 OK`, `deal_id` presente, mas nada chega no CRM comercial | Webhook de saída não configurado (ou desativado) no painel da LeadLinks pro evento `deal.created` | Confirma no painel da LeadLinks (não no n8n) que existe um webhook ativo apontando pro CRM comercial |
| Node HTTP Request roda mas parece não fazer nada / erro real não aparece | `continueOnFail: true` está engolindo o erro | Desativa `continueOnFail` temporariamente, reexecuta e lê o erro real |
| Header configurado mas some depois de uma atualização automatizada (via API/MCP) | Ao atualizar o node programaticamente, `headerParameters` foi enviado como string JSON em vez de objeto — alguns clients de API do n8n descartam silenciosamente o campo nesse formato | Sempre envie `headerParameters` como objeto aninhado (`{"parameters":[{"name":"x-api-key","value":"..."}]}` como objeto, não como string), e releia o node depois de salvar pra confirmar que persistiu |
| Fluxo inteiro parou de funcionar do nada (planilha, chat, tudo) | Alguém editou o workflow manualmente na UI do n8n (ex: adicionou um node de teste) e a conexão `Webhook → primeiro node` foi desfeita no processo | Sempre confira a estrutura de conexões inteira (`n8n_get_workflow` modo `structure`) depois de qualquer edição manual — não assuma que só o node novo mudou |

## Observações técnicas importantes

- **`deal` não é cosmético** — é o gatilho de todo o encaminhamento automático. Contact e Company sozinhos criam registros na LeadLinks mas não geram o evento que os webhooks de saída escutam.
- **Auth da LeadLinks é `x-api-key`, ponto.** Não confundir com o padrão Bearer que outras APIs de CRM usam — é o erro mais comum e mais rápido de resolver quando lembrado.
- **O roteamento pro CRM comercial (ExactSales ou outro) não é responsabilidade do n8n.** A LeadLinks já faz isso nativamente via webhook de saída configurado no painel dela. Não tente recriar essa perna via HTTP Request separado no n8n — é redundante e mais um ponto de falha.
- **`continueOnFail: true` em produção decide silenciar erros reais.** Útil só durante debug ativo; fora disso, prefira deixar o node falhar visivelmente pra você saber quando algo quebrou.
- **Teste sempre via curl antes de mexer no n8n** quando o erro for de autenticação/payload — isola se o problema é a integração ou o workflow, evitando ficar testando o node no n8n repetidamente pra um problema que está no payload.
