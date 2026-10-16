---
date: 2026-10-16
tipo: conversa
tags: [conversa, protocolo-t, datacrazy, mql]
---

# DataCrazy MQL da LP do Protocolo T

## Intenção do usuário

Executar o roteiro `codex-datacrazy-mql.md`: criar LP MQL, entregar DATACRAZY_TAGS sem aplicar, auditar automações e erro SQL/CAPI sem alterar e testar lead/negócio com exclusão.

## Resumo

Em 2026-10-16 14:26 BRT, a tag LP MQL foi criada e relida (`1d810e2d-175c-4e22-9621-05bf465efafa`). As três tags do teste foram verificadas; lead e negócio de teste foram apagados com 404 confirmado. Foram inventariadas 15 automações (9 ativas e 6 inativas). SQL/CAPI apresentou 25 logs HTTP 404 na última semana: webhook de produção não registrado na instância n8n configurada.

## Decisões e aprendizados

- Não aplicar a propriedade do Apps Script automaticamente.
- O bot LP ativo usa Aplicação LP, não Preencheu Formulário. Boas-vindas usa Preencheu Formulário e está inativa.
- A descrição do bot orienta manter pausado, mas o indicador estava ativo; estado preservado.
- Nenhuma automação/webhook foi salva, ativada, desativada ou executada manualmente. Um rascunho local acidental foi descartado por recarregamento, sem salvar.
- As evidências desta entrega não comprovam a cadeia LP/Apps Script ou recebimento Meta.

## Ações realizadas

Tag criada; inventário e logs lidos no Aside; teste CRM sem contato; exclusão de ambos os registros; atualização de PROXIMOS-PASSOS. Sem commit ou deploy.

## Arquivos e links relacionados

- [[squads/ROI Wolves/clientes/michelle-barbosa-personal-t/AGENTS|Protocolo T]]
- [[squads/ROI Wolves/clientes/michelle-barbosa-personal-t/lp/PROXIMOS-PASSOS|Relatório completo e DATACRAZY_TAGS]]
- [[squads/ROI Wolves/clientes/michelle-barbosa-personal-t/lp/codex-datacrazy-mql|Roteiro autorizado]]
