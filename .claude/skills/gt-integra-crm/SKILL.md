---
name: gt-integra-crm
description: Configura e debuga integrações de lead entre LP/formulário, n8n, CRM e Meta CAPI. Cobre dois caminhos validados — LeadLinks (cria contato + empresa + negociação e encaminha pro CRM comercial do cliente via webhook nativo) e Kommo → Meta CAPI (dispara LeadQualificado quando o comercial move o card pra etapa de MQL). Use sempre que precisar conectar uma LP a um CRM, fazer lead chegar no comercial, mandar evento de qualificação pro Meta, ou debugar erro 401/ETIMEDOUT em node HTTP Request do n8n. Dispare também com "lead não chegou no CRM", "otimizar campanha por MQL", "integrar formulário", "webhook n8n não funciona".
area: gt
author: vitorbarbosa
version: 1.0.0
---

# Integrações de CRM via n8n

Duas automações validadas em produção. Ambas passam pelo n8n, mas resolvem problemas diferentes — identifique qual antes de começar.

## Qual caminho seguir

| Objetivo do cliente | Caminho | Leia |
|---|---|---|
| Lead da LP precisa chegar no CRM comercial (ExactSales e afins) | **LeadLinks** | `references/leadlinks-n8n.md` |
| Meta precisa aprender com quem qualificou, não com quem só preencheu | **Kommo → CAPI** | `references/kommo-meta-capi.md` |

**Perguntas que decidem:**
- *"O lead não está chegando no comercial"* → LeadLinks
- *"Quero otimizar campanha por MQL e não por lead bruto"* → Kommo → CAPI
- *"O cliente usa Kommo e quer as duas coisas"* → os dois caminhos, nesta ordem: primeiro a entrada (lead chega), depois a qualificação (evento sobe pro Meta)

## O que os dois têm em comum

- **n8n é o orquestrador**, nunca o dono do dado. Se a integração nativa do CRM já resolve uma perna, não recrie no n8n — é redundância e mais um ponto de falha.
- **Sempre teste via `curl` antes de mexer no node.** Isola se o problema é o payload/autenticação ou o workflow.
- **Erro 401 quase sempre é formato de auth**, não chave inválida. Confira se a API espera `x-api-key` ou `Bearer` antes de gerar chave nova.
- **`continueOnFail: true` só durante debug.** Em produção ele silencia falha real e você descobre tarde.
- **Peça as credenciais ao cliente no início**, em bloco único — ficar voltando pra pedir mais um dado é o que faz esse tipo de projeto arrastar.

## Depois de integrar

Com o evento de qualificação subindo, a otimização de campanha muda: consulte `gt-auditar-campanha` para ler os resultados por MQL em vez de lead bruto, e `gt-preenche-growth-pack` para trazer os números de MQL/SQL/Vendas para o Growth Pack.
