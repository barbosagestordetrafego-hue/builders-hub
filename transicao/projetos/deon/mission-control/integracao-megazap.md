# Integração MegaZap — Deon

## Diagnóstico técnico — 04/09/2026

### Situação encontrada

- O login `sup.v4` funciona no painel do MegaZap.
- A conta mostra **API Básica** e **API Completa** como módulos disponíveis para contratação, com a orientação “Entre em contato com seu gestor para contratar”.
- Não aparece token de API nem documentação da conta no menu atual.
- A rota de webhooks/configuração não está disponível para essa conta; o acesso direto retorna uma tela sem conteúdo operacional.
- O n8n está saudável e conectado, mas não existe workflow ativo da Deon para receber leads.
- Existe um workflow antigo, arquivado, chamado `MegaZap - Atendimentos e Conversas do Mes`. Ele usa token de sessão fixado no fluxo e não deve ser reutilizado em produção.
- O endpoint oficial `GET https://api.mzworkspace.com/v2/client-token/validate`, usando o valor fornecido no header `client-token`, retornou `401 Unauthorized`.
- O menu **Perfil V4 → Token API** está disponível e exibe o mesmo valor testado; a validação feita também pela interface da documentação retorna `401`. O problema está entre o token emitido/associado à conta e a API v2, não no preenchimento do request.

### Decisão de arquitetura

Para a primeira fase, o fluxo recomendado é:

`GTM/GA4 → webhook n8n → API MegaZap → atendimento/registro de origem`

O n8n será o orquestrador. A integração só deve ser criada depois de obter o contrato oficial da API: URL-base, autenticação, endpoint de criação/atualização de contato, campos obrigatórios, deduplicação e resposta de erro.

### Contrato oficial identificado

- Validação: `GET /client-token/validate` com header `client-token`.
- Contato: `POST /contacts` com `channel` e `contact` obrigatórios.
- Atendimento: `POST /tickets` com `channel`, `contact` e `department` obrigatórios.
- Atendimento ativo: `GET /tickets/active` com `channelId`, `channelType` e `contactId`.
- Servidor: `https://api.mzworkspace.com/v2`.

### O que precisa ser ativado

1. Solicitar ao gestor do MegaZap a ativação da **API Básica** para entrada e atualização de contatos.
2. Gerar/copiar o token no menu próprio de API; o valor testado não passou na validação.
3. Confirmar o número e tipo do canal que receberá o lead, além do UUID do departamento de destino.
4. Confirmar se a API permite gravar campos de origem, campanha, anúncio, `gclid`, `fbclid` e `tracking_id`.
5. Confirmar se existe webhook de saída para mudança de etapa/qualificação.

A API Completa só será necessária se o escopo incluir envio ativo de mensagens, automações de WhatsApp ou fluxos avançados.

### Implementação planejada após a ativação

- Receber no n8n `generate_lead`, telefone, nome, URL, UTMs, `gclid`, `fbclid` e `tracking_id`.
- Normalizar telefone e validar consentimento.
- Criar ou atualizar o contato no MegaZap sem duplicar por telefone.
- Registrar origem/campanha e timestamp.
- Retornar sucesso somente quando o MegaZap devolver identificador do contato/atendimento.
- Manter log de erro e retry controlado; não usar `continueOnFail` em produção.
- Depois, devolver qualificação/venda para o tracking de mídia, separando lead bruto de MQL/SQL/venda.

### Bloqueio atual

Não implementar chamadas reais nem criar workflow produtivo antes de um token que retorne 200, do canal e do departamento definidos. Solicitar ao suporte/gestor do MegaZap a regeneração ou ativação do token para a API v2. Usar o token de sessão do workflow arquivado faria a integração expirar e poderia expor acesso indevido.
