#!/bin/bash
# Roda a auditoria semanal (midia + dados + OKRs) de todos os clientes via Claude Code headless.
# Disparado pelo launchd a cada 7 dias — ver ~/Library/LaunchAgents/com.v4.auditoria-semanal.plist
set -uo pipefail

REPO_DIR="/Users/vitorbarbosa/Documents/builders-hub-main"
CLAUDE_BIN="/usr/local/bin/claude"
LOG_DIR="$REPO_DIR/bases/auditoria-semanal-consolidada"
DATE="$(date +%Y-%m-%d)"
LOG_FILE="$LOG_DIR/run-$DATE.log"

mkdir -p "$LOG_DIR"
cd "$REPO_DIR" || exit 1

{
  echo "=== Auditoria semanal iniciada em $(date) ==="
  "$CLAUDE_BIN" -p "$(cat "$REPO_DIR/scripts/auditoria-semanal-prompt.md")" \
    --permission-mode bypassPermissions \
    --disallowedTools "Bash(git push:*)" "Bash(git reset --hard:*)" "Bash(gh pr create:*)" "Bash(gh pr merge:*)" "Bash(rm -rf:*)" \
    --max-budget-usd 8 \
    --model claude-sonnet-5
  echo "=== Auditoria semanal finalizada em $(date) (exit code $?) ==="
} >> "$LOG_FILE" 2>&1
