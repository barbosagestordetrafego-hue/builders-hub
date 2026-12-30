#!/usr/bin/env bash

set -euo pipefail

ROOT="$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)"
MAP="$ROOT/obsidian-vault/00-Mapa-do-Vault.md"
TEMP_FILE="$(mktemp /private/tmp/obsidian-map.XXXXXX)"

cleanup() {
  rm -f "$TEMP_FILE"
}

trap cleanup EXIT

link_note() {
  local relative_path="$1"
  local note_path="${relative_path%.md}"
  local label="${note_path##*/}"
  printf '%s\n' "- [[${note_path}|${label}]]"
}

is_archived_note() {
  case "$1" in
    obsidian-vault/clients/*|obsidian-vault/conversas/codex-legacy/*)
      return 0
      ;;
    *)
      return 1
      ;;
  esac
}

{
  printf '%s\n' '---'
  printf '%s\n' 'type: mapa'
  printf '%s\n' 'tags: [índice, navegação, builders-hub]'
  printf '%s\n' 'generated: '"$(date +%F)"
  printf '%s\n' '---'
  printf '\n'
  printf '%s\n' '# Builders Hub — Mapa vivo do Vault'
  printf '\n'
  printf '%s\n' '> Índice gerado automaticamente a partir dos arquivos Markdown ativos do repositório.'
  printf '%s\n' '> Porta de entrada: [[HOME]]. Registro de conversas: [[obsidian-vault/conversas/README|Conversas e decisões]].'
  printf '\n'
  printf '%s\n' '## Como usar'
  printf '\n'
  printf '%s\n' '- Use a busca do Obsidian para encontrar qualquer nota.'
  printf '%s\n' '- Abra os backlinks de uma nota para navegar pelas conexões.'
  printf '%s\n' '- Rode `bash scripts/sync-obsidian-vault.sh` após criar ou mover muitos arquivos.'
  printf '\n'

  printf '%s\n' '## Portas principais'
  printf '\n'
  link_note 'HOME.md'
  link_note 'bases/estrategia/PAINEL-RESTRICOES.md'
  link_note 'squads/ROI Wolves/MOC-ROI-Wolves.md'
  link_note 'bases/produtos-v4/MOC-Produtos-V4.md'
  link_note 'bases/cerebro-insights/MOC-Insights.md'
  link_note 'obsidian-vault/INDEX.md'
  link_note 'obsidian-vault/conversas/README.md'
  printf '\n'

  for top_level in bases squads memory docs outputs obsidian-vault _contexto-2026-06-10; do
    directory="$ROOT/$top_level"
    [ -d "$directory" ] || continue

    printf '%s\n' "## ${top_level}"
    printf '\n'

    last_directory=''
    while IFS= read -r file; do
      relative_path="${file#"$ROOT/"}"
      [ "$relative_path" = 'obsidian-vault/00-Mapa-do-Vault.md' ] && continue
      is_archived_note "$relative_path" && continue

      note_directory="${relative_path%/*}"
      if [ "$note_directory" = "$relative_path" ]; then
        note_directory='(raiz)'
      fi

      if [ "$note_directory" != "$last_directory" ]; then
        printf '\n'
        printf '%s\n' "### $note_directory"
        printf '\n'
        last_directory="$note_directory"
      fi

      link_note "$relative_path"
    done < <(find "$directory" -type f -name '*.md' -print | LC_ALL=C sort)

    printf '\n'
  done

  printf '%s\n' '## Notas Markdown na raiz'
  printf '\n'
  while IFS= read -r file; do
    relative_path="${file#"$ROOT/"}"
    link_note "$relative_path"
  done < <(find "$ROOT" -maxdepth 1 -type f -name '*.md' -print | LC_ALL=C sort)

  printf '\n'
  printf '%s\n' '---'
  printf '%s\n' '*Gerado por `scripts/sync-obsidian-vault.sh`.*'
} > "$TEMP_FILE"

mv "$TEMP_FILE" "$MAP"
trap - EXIT
