---
date: 2026-09-16
hora:  
tipo: conversa
tags: [conversa, captura, aiox]
---

# Conversa — 2026-09-16 — Busca de agentes AIOX

## Intenção do usuário

Localizar os agentes AIOX disponíveis no Builders Hub e em outras instalações locais do AIOX Core, especialmente o agente de copy/masterchief e os agentes diferentes.

## Resumo

Foram encontradas três instalações locais com `.aiox-core`: `builders-hub-main`, `Documents/Aiox` e `Documents/Cerebro-TESTE`. A instalação `Documents/Aiox` contém os agentes extras; `Cerebro-TESTE` possui apenas o conjunto padrão.

## Decisões e aprendizados

- O agente chamado informalmente de masterchief copy está nomeado `copy-chief`.
- `copy-chief` existe em Claude e Codex dentro de `Documents/Aiox`.
- O `.aiox-core` padrão de `Documents/Aiox` coincide com o do Builders Hub; `Cerebro-TESTE` é uma variante divergente em vários agentes padrão.
- A consulta ao GBrain não foi possível porque o banco PGlite já estava aberto pelo processo MCP ativo; o levantamento foi feito por busca local somente leitura.

## Ações realizadas

- Inventário dos diretórios de agentes em Claude, Codex, Gemini, Antigravity e `.aiox-core`.
- Comparação dos nomes dos agentes entre as três instalações.
- Localização e leitura do cabeçalho de `copy-chief` e dos principais agentes extras.
- Duplicação de 21 agentes extras em `.claude/agents/` e `.codex/agents/` do hub.
- Duplicação do comando auxiliar `.claude/commands/traffic-masters/agents/traffic-masters-chief.md`.
- Verificação: 21/21 pares Claude+Codex idênticos aos arquivos de `Documents/Aiox`.
- Limitação: vários wrappers referenciam squads/comandos privados ausentes no projeto destino; os arquivos estão disponíveis, mas alguns fluxos podem exigir essas dependências.

## Esclarecimento sobre o Copy Chief

- Fluxo obrigatório: diagnóstico Tier 0, execução Tier 1–3, auditoria Hopkins com mínimo de 85/100 e validação de 30 gatilhos com mínimo de 80% de cobertura.
- Missões previstas: diagnóstico, anúncios, headlines, páginas de venda, e-mails, VSL, webinar, lead magnet, lançamentos PLF, revisão e recomendação de copywriter.
- No hub atual existem o arquivo do agente e os arquivos base do AIOX, mas não existem ainda `squads/copy/`, `.claude/commands/Copy/` nem os arquivos separados dos copywriters/personas citados pelo Copy Chief.

## Arquivos e links relacionados

- [[.aiox-core/development/agents/aiox-master|Agentes padrão do AIOX Core no hub]]
- [[../HOME|Builders Hub]]
- `/Users/vitorbarbosa/Documents/Aiox/.claude/agents/copy-chief.md`
- `/Users/vitorbarbosa/Documents/Aiox/.codex/agents/copy-chief.toml`
