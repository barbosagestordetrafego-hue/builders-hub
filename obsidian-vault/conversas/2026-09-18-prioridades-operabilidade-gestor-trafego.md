---
date: 2026-09-18
hora: 11:20
tipo: conversa
tags: [conversa, traffic-hub, control-room, toc, operabilidade]
---

# Conversa — prioridades de operabilidade para gestor de tráfego

## Intenção do usuário

Definir o que adicionar ao Traffic Hub para torná-lo realmente operável no dia a dia de um gestor de tráfego, usando o mapeamento do Obsidian.

## Diagnóstico TOC

Meta: reduzir o tempo entre dado, decisão e ação que move receita.

Restrição dominante: ciclo de decisão confiável ainda incompleto — cobertura e saúde das fontes, fila priorizada, execução registrada e revisão de resultado não estão fechadas em um único fluxo.

## Prioridades

1. Data Health: última sincronização, erro por fonte, cobertura de investimento até receita e estado `SEM DADO` visível.
2. Control Room como tela inicial operacional, com fila do dia, limite de trabalho em andamento e prioridade por impacto.
3. Ciclo da decisão: proposta, aprovação humana, execução, responsável, prazo, revisão e resultado.
4. Experimentos e prova de receita: hipótese, baseline, mudança, janela, MQL/SQL/venda/receita e comparação posterior.
5. Contexto seletivo do Obsidian anexado à decisão, com fonte, frescor e classe de privacidade.
6. Autonomia somente depois: recomendação, aprovação, execução limitada, kill switch e rollback.

## Não fazer agora

- Chat como tela principal.
- Sincronização indiscriminada de todo o Obsidian.
- Agente alterando campanhas sem trilha de auditoria e rollback.
- Mais integrações ou gráficos antes de a fila funcionar com dados confiáveis.

## Evidência

- [[2026-09-17-looply-growth-pack-control-room]]
- [[2026-09-18-traffic-control-room-prioridades]]
- [[2026-09-18-traffic-control-room-proximos-passos]]
- [[2026-09-18-looply-frontend-integrado-no-traffic-hub]]

## Limitação

GBrain não foi consultado nesta sessão porque o servidor MCP mantém o lock PGlite ativo. A análise foi baseada nas notas locais, stories e código validado do Traffic Hub.

## Implementação desta sessão

- Redesenhada a tela Control Room com hierarquia visual, contraste semântico, cards de resumo, filtros e seção operacional de campanhas.
- Criada a tabela de campanhas usando `MetaMetricsData.campaigns` do endpoint real existente; sem fallback silencioso para números inventados.
- Adicionada revisão segura por campanha: gasto, leads, CPL, CTR, CPC, atualização/cache e recomendação relativa ao próprio recorte.
- Mantida a aprovação humana: o botão apenas abre a revisão; não altera campanhas.
- Adicionado timeout de 8s no cliente e 4s no lookup de cliente do endpoint Meta para que falhas de fonte retornem `SEM DADO` em vez de congelar a fila.

## Próximo desbloqueio

O ambiente local ainda não carregou campanhas reais porque o host configurado do Supabase não resolve DNS. Antes de otimizar dentro do sistema, corrigir a conectividade/mapeamento `clients.meta_account_id` e validar o token Meta.

## IDs Meta verificados

Consulta somente-leitura pelo conector autenticado de Ads confirmou:

| Cliente | `meta_account_id` | Evidência |
|---|---|---|
| Multidados TI | `act_326853646451222` | nome `MultidadosTI`, Business Law & Ps Multidados |
| Pincel Atômico | `act_1353811288999299` | nome `Pincel Atomico`, Business Pincel Atômico |
| Prime Assessoria Imobiliária | `act_1162659504755395` | nome `CA - 1 - Principal Prime Imobiliária` |
| Conect Envios | `act_679195080975261` | nome `Conectenviosoficial` |
| Hospi | `act_1450213249217676` | nome `Hospi (Hospital de Olhos) - Geral` |
| Mega Pastel Gourmet | `act_1761647107927996` | nome `CA 01 Mega Pastel Pimentas` |
| Vimase | `act_867479925507548` | nome `Vimase Motos` |

Galli, Odonto Ataya, 2MG Motors, Emagrecentro, JF Fisioterapia, MerchanMe e Superpão não receberam ID nesta rodada porque não houve correspondência inequívoca na lista de contas acessíveis. O migration `traffic-hub/supabase/migrations/20260918000001_link_verified_meta_accounts.sql` grava somente os sete vínculos confirmados.
