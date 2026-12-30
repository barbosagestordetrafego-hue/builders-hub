# Briefing Tech — Integração LP Conectenvios → Pipefy (via rota NimbusLab)

**Cliente:** Conectenvios (Squad ROI Wolves)
**Solicitante:** Vitor Barbosa (GT)
**Data:** 10/08/2026
**Destinatário:** Time de Tech V4
**Fornecedor do lado do cliente:** NimbusLab
**Contato tech NimbusLab:** Rafael Pinheiro | `rafael@nimbuslab.com.br` | WhatsApp (61) 93618-1516
> Falar direto com o Rafael é liberado. Manter o Vitor em cópia/ciente das decisões.

---

## 1. Objetivo em uma frase

Fazer o lead que preenche o formulário da nossa LP cair **direto no Pipefy da Conectenvios**, no mesmo lugar onde cai o lead do formulário do site institucional deles — sem perder o backup na planilha nem o tracking de campanha.

## 2. Problema hoje

- O lead da LP de **Pontos de Coleta** cai numa planilha (Google Sheets) que a V4 controla.
- Da planilha, o repasse pro comercial da Conectenvios é **manual, via WhatsApp** — o que já causou bloqueio de conta e atrasa o contato.
- O CRM deles (Pipefy) não recebe nada automaticamente da nossa LP. Resultado: lead esfria, e a gente não consegue medir lead → MQL → SQL com confiabilidade.

## 3. Solução acordada com a NimbusLab

A NimbusLab (fábrica de software da Conectenvios) **abriu uma rota HTTP dedicada** pra gente. O desenho combinado:

```
Formulário da LP  →  rota da NimbusLab (API)  →  sanitização/validação  →  Pipefy da Conectenvios
                                                        ↓
                                              erro retornado se o payload
                                              estiver inválido
```

Pontos confirmados por eles no WhatsApp (23–31/07):

1. É uma rota que recebe as informações capturadas no formulário e envia direto pro banco/Pipefy da Conectenvios.
2. A rota tem **key de autorização**. Rota, método de acesso seguro e formato do payload foram enviados por e-mail pro `barbosa.vitor@v4company.com` em 29/07 (caiu no spam, já recuperado).
3. Eles pediram a **URL de onde os dados serão enviados** pra liberar o acesso à rota — ou seja, existe restrição de origem. Precisamos definir e informar essa origem (ver seção 6).
4. **Escopo atual da integração: só PONTOS DE COLETA.** A frente Sistema/Varejo não está contemplada. Rafael foi explícito: "a integração foi feita apenas para o registro de pontos de coleta no Pipefy". Se quisermos Sistema, precisa ser tratado direto com a Conectenvios (Gabi), não com a NimbusLab.
5. **A base de leads fica com a Conectenvios**, não com a NimbusLab e não conosco. Não vamos ter leitura desse banco.

> **Insumo pendente:** o conteúdo do e-mail do Rafael (URL da rota, header/method de autenticação, key e schema do payload) ainda não foi repassado ao time de tech. **É o bloqueio nº 1 pra começar.** Vitor repassa o e-mail encaminhado.

## 4. O que precisa ser construído

### 4.1 Espelho do formulário
O formulário da nossa LP tem que ser um **espelho do formulário do site da Conectenvios** — mesmos campos, mesmos nomes, mesma obrigatoriedade — pra que o payload seja aceito pela rota sem tratamento adicional.

Formulário atual da nossa LP (só 3 campos): `nome`, `email`, `telefone`.
O formulário de Pontos da Conectenvios provavelmente pede mais (endereço/CEP, cidade, tipo de estabelecimento, etc.).

**Ação:** mapear campo a campo o payload esperado pela rota (vem do e-mail) e ajustar o form da LP pra cobrir 100% dos campos obrigatórios. Campo obrigatório faltando = lead rejeitado pela API.

> ⚠️ Cuidado de conversão: cada campo novo derruba taxa de preenchimento. Só entram campos que a rota exige de fato. Se a rota permitir campo opcional, ele não entra no form.

### 4.2 Não chamar a rota direto do navegador
A rota usa key de autorização. Se o `fetch` sair do front-end da LP, **a key fica exposta no código-fonte** pra qualquer visitante. Isso não é aceitável.

**Arquitetura recomendada — proxy server-side no meio:**

```
Form da LP  →  POST  →  nosso endpoint intermediário  →  rota NimbusLab (com a key)  →  Pipefy
                        (n8n webhook ou serverless        ↓
                         function na Vercel)          resposta OK/erro
                             ↓
                        Google Sheets (backup)
                             ↓
                        Meta CAPI / GA4 (evento server-side)
```

Ganhos dessa camada:
- A key vive só no servidor (variável de ambiente), nunca no browser.
- **Dual-write garantido:** grava na planilha E manda pra rota. Como a base de leads fica com o cliente e a gente não terá leitura dela, a planilha continua sendo nossa única fonte pra medir volume e CPL. **A planilha não morre.**
- Se a rota der erro (validação, timeout, key expirada), o lead **não se perde**: fica na planilha e a gente é alertado.
- Se o destino mudar, a LP não precisa ser tocada (ver seção 7 — o Pipefy tem prazo de validade).

**Stack sugerida:** n8n (já temos instância rodando pra esse cliente — workflow CAPI `pkPnR0D8GHid8trN`). Alternativa: route handler na Vercel, se a LP já estiver hospedada lá.

### 4.3 Tracking não pode quebrar
Junto com o envio, manter/garantir:
- Evento de Lead no **Meta Pixel** (`1492149955935763`) + **CAPI server-side** disparado do proxy, com `event_id` compartilhado pra deduplicação.
- Evento de conversão no **GA4** e importação pro Google Ads.
- Captura e persistência de `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `gclid`, `fbclid`, `fbp`, `fbc`, página de origem e timestamp.
- Se a rota da NimbusLab aceitar campos livres/observação, mandar UTMs junto — assim o comercial da Conectenvios vê no card do Pipefy de qual campanha o lead veio. **Se não aceitar, insistir com eles:** sem origem no CRM, a gente perde a leitura de MQL por campanha, que é justamente o pivot de métrica do Q3 desse cliente.

### 4.4 Tratamento de erro e resiliência
- Retry com backoff em falha de rede/5xx (2 a 3 tentativas).
- Erro 4xx (validação) → logar o corpo do erro, não repetir, alertar.
- Nunca travar a experiência do usuário: o lead vê a tela de sucesso assim que o backup grava; o envio pra rota acontece em background.
- Alerta (e-mail ou WhatsApp) pro Vitor quando houver falha, pra não descobrir uma semana depois que parou de cair lead.
- Chave de idempotência (e-mail + telefone + timestamp) pra evitar card duplicado no Pipefy em caso de retry ou duplo clique.

## 5. Critério de aceite

- [ ] Lead de teste preenchido na LP aparece como card no Pipefy da Conectenvios (validado com a Gabi ou com o Rafael).
- [ ] O mesmo lead aparece na planilha de backup.
- [ ] Evento de Lead chega no Meta (Pixel + CAPI, sem duplicação) e no GA4.
- [ ] Key de autorização não aparece em nenhum lugar do código servido ao browser (validar com "ver código-fonte" e aba Network).
- [ ] Payload com campo obrigatório faltando retorna erro tratado, e o lead ainda assim cai na planilha.
- [ ] UTM/gclid chegam junto com o lead (no Pipefy se possível, na planilha obrigatoriamente).
- [ ] 3 leads reais consecutivos chegam corretamente após go-live.

## 6. Decisões que precisamos tomar antes de responder a NimbusLab

**"Qual a URL de onde os dados serão enviados?"** — essa é a pergunta que está travando a liberação do acesso.

Se adotarmos o proxy (recomendado), a origem das chamadas passa a ser o **servidor** (n8n ou Vercel), não a LP. Então a resposta correta pra eles inclui:
- domínio da LP: `fretebarato.conectenvios.com.br` (e o domínio da LP de Pontos, se for outro);
- endpoint/host do proxy: instância n8n `n8n-n8n.xoavmo.easypanel.host` ou o domínio Vercel;
- se a liberação for por **IP** e não por domínio, precisamos do IP fixo de saída do servidor — **verificar se a nossa instância n8n tem IP estável**. Se não tiver, ou pedimos liberação por header/key apenas, ou usamos uma function na Vercel.

**Decisão do time de tech:** n8n ou Vercel function. Recomendação: n8n, pelo reuso do que já existe nesse cliente e pela facilidade de trocar o destino depois.

## 7. Riscos e contexto que o time precisa saber

| Risco | Detalhe | Mitigação |
|---|---|---|
| **O Pipefy tem prazo de validade** | A Conectenvios coloca **CRM próprio no ar em 18/08/2026**, que absorve o Pipefy (informado pela Gabi no check-in de 05/08). O destino final desse lead vai mudar em semanas. | Construir desacoplado. Com o proxy no meio, trocar o destino é mudar um nó, sem tocar na LP. Confirmar com o Rafael se a rota continua válida depois da migração ou se muda. |
| **Escopo só cobre Pontos** | Sistema/Varejo fica de fora e ninguém do lado deles tratou disso. | Vitor leva pra Gabi. Não prometer Sistema pro time de tech agora. |
| **Sem acesso à base** | A base de leads é da Conectenvios; não temos leitura. Não conseguimos auditar se o lead entrou de fato, só se a API respondeu 200. | Planilha de backup como fonte de verdade nossa + pedir à Gabi acesso de leitura ao Pipefy/CRM novo (já é pendência aberta na KB). |
| **Fricção de cadastro** | Root cause já mapeada nesse cliente: formulário longo derruba conversão. Espelhar o form deles pode significar mais campos. | Só campos obrigatórios da rota. Se a lista vier grande, negociar redução com a Conectenvios antes de implementar. |
| **Key sem rotação definida** | Se expirar sem aviso, para de cair lead silenciosamente. | Alerta de falha + perguntar validade/rotação da key. |
| **Sem ambiente de homologação** | Testar direto em produção suja o Pipefy do cliente com cards falsos. | Perguntar se há sandbox; se não houver, combinar com a Gabi uma janela de teste e a limpeza dos cards de teste. |

## 8. Perguntas abertas pra NimbusLab (Vitor envia)

1. A rota continua valendo depois que o CRM próprio da Conectenvios entrar no ar em 18/08, ou o endpoint muda?
2. A liberação de acesso é por domínio de origem (CORS), por IP ou apenas pela key? Se for IP, precisamos saber pra providenciar IP fixo.
3. Existe ambiente de homologação/sandbox pra testar sem sujar o Pipefy de produção?
4. Quais campos são obrigatórios e qual o formato esperado de cada um (máscara de telefone, CEP, etc.)?
5. A rota aceita campos extras de origem (utm_source, utm_campaign, gclid)? Eles aparecem no card do Pipefy?
6. Qual o comportamento em lead duplicado — cria card novo, atualiza o existente ou rejeita?
7. Rate limit da rota? Validade e processo de rotação da key?
8. Qual o formato exato das respostas de erro (código + corpo), pra tratarmos corretamente?

## 9. Próximos passos

| # | Ação | Responsável | Prazo |
|---|---|---|---|
| 1 | Encaminhar o e-mail do Rafael (rota + key + payload) pro time de tech | Vitor | imediato — **bloqueia tudo** |
| 2 | Decidir proxy: n8n vs Vercel function | Tech | após #1 |
| 3 | Responder à NimbusLab com a(s) origem(ns) pra liberação de acesso | Vitor + Tech | após #2 |
| 4 | Mapear payload da rota × campos do form atual e ajustar a LP | Tech | após #1 |
| 5 | Implementar proxy com dual-write (rota + planilha) + CAPI/GA4 | Tech | — |
| 6 | Teste ponta a ponta com validação do card no Pipefy (com Gabi/Rafael) | Vitor + Tech | — |
| 7 | Go-live + monitoramento dos 3 primeiros leads reais | Vitor | — |
| 8 | Levar a frente Sistema/Varejo pra Gabi (fora do escopo atual) | Vitor | paralelo |

---

**Regra de marca:** o nome do cliente é `Conectenvios` — uma palavra só. Nunca "Conect Envios" ou "ConectEnvios", em nenhum lugar (código, comentário, e-mail, card, nome de workflow).
