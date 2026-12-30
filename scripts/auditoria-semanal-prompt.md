# Auditoria Semanal Automatizada — Mídia + Dados + OKRs

Você está rodando de forma não-interativa (headless), disparado por agendamento local. Não peça confirmação ao usuário em nenhum momento — decida e prossiga. Não rode `git push`, `gh pr create/merge`, nem qualquer comando destrutivo.

## Escopo

Leia `scripts/auditoria-semanal-clientes.txt` (um caminho de cliente por linha, ignore linhas em branco ou que comecem com `#`). Para CADA cliente listado ali:

1. **Auditor de dados** — use a skill `gt-puxa-dados-consolidados` pra puxar/consolidar os dados mais recentes do cliente (Meta Ads, Google Ads, GA4, Growth Pack). Se faltar credencial (.env) ou a skill não conseguir puxar algo, registre isso como um achado ("dado indisponível: X") e siga em frente — não trave a auditoria do cliente por isso.

2. **Auditor de mídia** — use a metodologia da skill `gt-auditar-campanha` sobre os dados puxados (ou sobre o que já existir em `campanhas/` se a puxada falhar) pra diagnosticar a saúde das campanhas Meta/Google: estrutura, CPL, ROAS, quality ranking, gargalo principal.

3. **Checagem de OKRs** — leia `mission-control/okr-quarter.md` do cliente e compare a meta declarada com o progresso real observado nos dados puxados. Classifique cada OKR como: 🟢 no caminho, 🟡 atenção, 🔴 fora da meta. Se `okr-quarter.md` não existir ou estiver vazio, registre "sem OKR definido" — não invente uma meta.

## Saída — por cliente

Anexe (não sobrescreva) uma nova seção no topo de `mission-control/auditoria-semanal.md` do cliente (crie o arquivo se não existir), no formato:

```markdown
## Auditoria {AAAA-MM-DD}

**Dados:** {resumo de 1-2 linhas do que foi puxado, ou o que faltou}
**Mídia:** {2-4 bullets com o diagnóstico Pedro Sobral — gargalo, métrica crítica, ação recomendada}
**OKRs:**
- {okr 1}: 🟢/🟡/🔴 — {1 linha justificando}
- {okr 2}: ...

**Ação prioritária da semana:** {1 frase objetiva}
```

## Saída — resumo consolidado

Depois de processar todos os clientes, crie `bases/auditoria-semanal-consolidada/{AAAA-MM-DD}.md` com uma tabela:

| Squad | Cliente | Dados | Mídia (gargalo) | OKRs (pior status) | Ação prioritária |
|---|---|---|---|---|---|

Ordene a tabela colocando primeiro os clientes com pior status de OKR (🔴 antes de 🟡 antes de 🟢) — são os que mais precisam de atenção do gestor essa semana.

## Regras

- Não invente dados. Se não conseguiu puxar ou não existe, diga isso explicitamente.
- Não crie clientes, squads ou OKRs novos — só leia e reporte o que existe.
- Seja objetivo: cada cliente deve caber em poucas linhas no relatório consolidado.
- Se um cliente não tiver nenhum dado de campanha (ex: ainda em setup), pule o auditor de mídia/OKR e apenas registre "cliente em setup, sem dados de campanha ainda".
