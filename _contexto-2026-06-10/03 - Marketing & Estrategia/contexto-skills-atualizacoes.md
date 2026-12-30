---
tags: [skills, setup, builders-hub, obsidian, claude-code]
date: 2026-06-10
status: ativo
---

# Skills & Setup — Atualizações do Dia

## designer-criar-lp v2.0.0 (atualizado hoje)

Nova seção "Skills integradas (auto-load)" — o skill carrega automaticamente as skills certas no momento certo:

| Momento | Skill carregada |
|---------|----------------|
| Briefing → identidade visual | `design-system` |
| Paleta, tipografia, estilo | `ui-ux-pro-max` |
| HTML/CSS | `ui-styling` (Tailwind + shadcn) |
| Ícones, logos, visuais | `design` |

**Duplo-write feito:** `.claude/skills/` e `.agents/skills/` idênticos.

## Superpão — migrado para estrutura correta

- Migrado de arquivo solto para `squads/ROI Wolves/clientes/superpao/`
- 24 arquivos organizados: 6 mission-control, 7 docs handoff, 10 checkins, links.md + MOC
- Grafo: ~60 nós ativos todos conectados (MerchanMe, Conectenvios, Superpão)

## Vault Obsidian — estrutura configurada

Estrutura base criada no vault:
```
00-Inbox/
01-Diário/
02-Projetos/
03-Áreas/
04-Recursos/
05-Arquivo/
Templates/
```

Templates criados: `projeto.md`, `reunião.md`, `recurso.md`

CLAUDE.md configurado com regras de operação e comandos slash:
- `/hoje` — abre/cria nota diária + lista tarefas + sugere 3 prioridades
- `/captura [texto]` — cria nota em Inbox com sugestões de tags e backlinks
- `/fechar` — resume o dia, extrai tarefas não completadas

## Kommo API — documentação

Pasta criada: `07 - Recursos/Kommo API/` com 8 arquivos:
- Autenticação OAuth 2.0
- Endpoints principais
- Modelos de dados
- Exemplos JavaScript + casos de uso
- Error handling
