# Mapa do workspace pessoal

Este repositório tem duas funções: biblioteca de skills compartilhadas do Builders Hub e ambiente local de trabalho para bases de squads, clientes e projetos. Ele não é o repositório do produto RIS Tracking.

## Fonte oficial por tipo de trabalho

| Tipo de trabalho | Repositório oficial | Local principal |
|---|---|---|
| Skills compartilhadas e ferramentas do hub | `builders-hub-main` | `.agents/`, `.claude/`, `.aiox-core/`, `docs/` |
| Bases pessoais de squads e clientes | `builders-hub-main` | `squads/{squad}/clientes/{cliente}/` (local, ignorado pelo Git) |
| LP e Apps Script da Michelle Barbosa / Protocolo T | `builders-hub-main` | `squads/ROI Wolves/clientes/michelle-barbosa-personal-t/lp/` |
| API, dashboard, SDK e tracking comportamental RIS | `ris-tracking` | `~/Documents/ris-tracking/packages/` |

## Regra para escolher o checkout

- LP, Apps Script, CRM e operação de cliente: abra `~/Documents/builders-hub-main` e leia o `AGENTS.md` da base específica do cliente, se existir.
- Sistema RIS Tracking (API, dashboard, SDK, tracking): abra `~/Documents/ris-tracking` e leia o `AGENTS.md` da raiz.
- Não copie fontes entre os dois repositórios para unificar o histórico. São checkouts Git independentes. Uma tarefa que toque ambos mantém suas alterações separadas em cada checkout.
- `squads/` e `bases/` são arquivos pessoais locais. Não aparecem no Git por design e não devem ser commitados.

## Organização e arquivo

- Pastas ativas: `.agents/`, `.claude/`, `.aiox-core/`, `docs/`, `scripts/`, `squads/`, `bases/`, `obsidian-vault/`. Leia os guias locais antes de alterar cada sistema.
- Pastas com sufixo ou raiz `_arquivo` são arquivo/histórico; consultar referências e histórico antes de restaurar, apagar ou mover conteúdo.
- Não reorganize arquivos durante migração em andamento sem comparar status Git, conteúdo e referências. Preserve alterações locais e não reverta exclusões em massa automaticamente.
- Para atualizar este mapa, confirme os caminhos absolutos e o `git rev-parse --show-toplevel` de ambos os repositórios.

Consulte também `docs/architecture/workspace-map.md` em `ris-tracking` para a fronteira vista pelo repositório de tracking.
