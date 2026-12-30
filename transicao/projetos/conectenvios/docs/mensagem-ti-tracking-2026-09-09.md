# Mensagem para TI — Tracking Conectenvios

Olá, pessoal. Precisamos da ajuda de vocês para corrigir e completar o tracking do projeto Conectenvios. Hoje temos dois pontos relacionados, mas distintos:

## 1. Incidente atual — Pontos → Pipefy

Os leads enviados pela landing page de Pontos não estão chegando corretamente ao Pipefy. A Gabi identificou que:

- não está chegando nenhum lead identificado como vindo da landing page;
- alguns registros aparecem como “desconhecidos”;
- há registros sem a ordenação/etiqueta esperada;
- o combinado é que ninguém faça cadastro manual: todos devem entrar pelo formulário para preservar a origem e a ordem.

Precisamos fazer um teste conjunto para localizar a quebra entre:

`LP → n8n/V4 → rota de integração → Pipefy`.

**Solicitação:** disponibilizar uma pessoa do site, uma pessoa da tecnologia da plataforma e uma pessoa da V4 num grupo único. Para um lead de teste, precisamos conferir o payload na origem, a resposta da rota e o card criado no Pipefy. A causa ainda está **[A CONFIRMAR]**.

## 2. Tracking de Sistema — cadastro até receita

Hoje a mídia registra como lead a confirmação do e-mail. Na call de 09/09, o Google reportou 6 cadastros, mas apenas 2 usuários foram confirmados no Pipefy. Esse evento não permite saber quem realmente usou a plataforma.

Precisamos acompanhar a jornada completa:

`clique → cadastro → confirmação/login → primeiro envio → receita`.

O objetivo é identificar, por usuário e por campanha, quem apenas se cadastrou e quem efetivamente começou a enviar.

### Dados que precisam ser preservados

- `utm_source`
- `utm_medium`
- `utm_campaign`
- `utm_content`
- `utm_term`
- `gclid`
- `fbclid`
- identificador do usuário/cadastro
- e-mail ou telefone, conforme a política de dados aplicável
- timestamp de cada evento
- valor e referência da receita/envio, quando houver

### Eventos desejados

- `sign_up` ou `cadastro`
- `email_verified` ou `login`
- `first_shipment` / `primeiro_envio`
- `purchase` / `revenue`

O evento `first_shipment` deve ser o principal sinal de qualidade para a mídia. Cadastro e confirmação de e-mail são etapas intermediárias.

### Implementação esperada

1. A LP captura e persiste as UTMs e identificadores de clique no momento do cadastro.
2. A plataforma associa esses dados ao usuário criado.
3. A plataforma disponibiliza os eventos de login, primeiro envio e receita via webhook, API ou exportação estruturada.
4. A V4 envia os eventos server-side para GA4 e Meta CAPI, usando `event_id` compartilhado quando houver Pixel + CAPI, para evitar duplicidade.
5. A planilha de backup continua recebendo os dados, mesmo quando o Pipefy/endpoint falhar.

A chave de autenticação, caso exista, não pode ficar exposta no navegador. O envio deve passar por um endpoint server-side, n8n ou função equivalente.

## Perguntas para fechar a implementação

1. Qual é o endpoint atual de Pontos e qual método/header de autenticação ele exige?
2. A integração de Pontos continua válida após a migração do Pipefy para o CRM próprio? Se não, qual será o novo endpoint?
3. Existe ambiente de homologação ou precisamos combinar uma janela de teste em produção?
4. Quais campos são obrigatórios no payload de Pontos?
5. A rota aceita campos de origem como `utm_campaign`, `gclid` e `fbclid`? Eles aparecem no card do Pipefy/CRM?
6. Como a plataforma informa o identificador do usuário e o primeiro envio?
7. O evento de receita informa valor, moeda, data e identificador do envio?
8. Como são tratados duplicidade, retry, timeout e erros 4xx/5xx?
9. Existe limite de requisições e processo de rotação da chave?

## Critérios de aceite

- Um lead de teste da LP de Pontos aparece corretamente no Pipefy/CRM e na planilha de backup.
- O mesmo lead mantém sua origem e UTMs.
- A chave não aparece no código-fonte nem nas requisições públicas do navegador.
- Um usuário de Sistema pode ser acompanhado até login, `primeiro_envio` e receita.
- O evento chega ao GA4 e à Meta CAPI sem duplicidade.
- Três leads reais consecutivos passam pelo fluxo sem perda ou cadastro manual.

Obrigado. A prioridade imediata é identificar a quebra de Pontos e, em seguida, fechar o contrato técnico dos eventos de Sistema. A V4 fica responsável por consolidar os testes e validar os resultados com a Gabi.
