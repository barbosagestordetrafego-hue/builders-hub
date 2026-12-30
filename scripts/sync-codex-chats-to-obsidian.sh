#!/usr/bin/env bash

set -euo pipefail

ROOT="${CODEX_OBSIDIAN_ROOT:-$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)}"
CODEX_SESSIONS_DIR="${CODEX_SESSIONS_DIR:-/Users/vitorbarbosa/.codex/sessions}"
CONVERSATIONS_DIR="$ROOT/obsidian-vault/conversas/codex"
USER_HOME="${HOME:-/Users/vitorbarbosa}"
QUEUE_DIR="${CODEX_OBSIDIAN_QUEUE_DIR:-$USER_HOME/.codex/obsidian-sync-pending}"
POLL_SECONDS="15"

usage() {
  printf '%s\n' "Uso: $0 [--once|--watch|--file caminho]"
}

session_id_for() {
  local session_file="$1"
  jq -rs 'first(.[] | select(.type == "session_meta") | (.payload.session_id // .payload.id // empty)) // empty' "$session_file" 2>/dev/null
}

session_timestamp_for() {
  local session_file="$1"
  jq -rs 'first(.[] | select(.type == "session_meta") | (.timestamp // .payload.timestamp // empty)) // empty' "$session_file" 2>/dev/null
}

session_title_for() {
  local session_file="$1"
  jq -rs 'first(.[] | select(.type == "event_msg" and .payload.type == "user_message") | (.payload.message // empty)) // empty' "$session_file" 2>/dev/null \
    | tr '\n' ' ' \
    | sed 's/[[:space:]][[:space:]]*/ /g; s/^ //; s/ $//' \
    | cut -c 1-140
}

last_agent_message_for() {
  local session_file="$1"
  jq -rs '[.[] | select(.type == "event_msg" and .payload.type == "agent_message") | (.payload.message // empty)] | .[-1] // empty' "$session_file" 2>/dev/null
}

pending_file_for() {
  printf '%s/%s\n' "$QUEUE_DIR" "$(basename "$1")"
}

stage_pending() {
  local source_file="$1"
  local target_file="$2"
  local pending_file

  mkdir -p "$QUEUE_DIR"
  pending_file="$(pending_file_for "$target_file")"
  if [ -f "$pending_file" ] && [ "$source_file" -ot "$pending_file" ]; then
    rm -f "$source_file"
    return 0
  fi
  if mv "$source_file" "$pending_file"; then
    printf '%s\n' "sync: acesso bloqueado; pendente em $pending_file" >&2
    return 0
  fi
  printf '%s\n' "sync: não foi possível guardar $target_file" >&2
  return 1
}

install_note() {
  local source_file="$1"
  local target_file="$2"

  if mv "$source_file" "$target_file" 2>/dev/null; then
    return 0
  fi
  stage_pending "$source_file" "$target_file"
}

flush_pending() {
  local pending_file
  local target_file

  [ -d "$QUEUE_DIR" ] || return 0
  while IFS= read -r -d '' pending_file; do
    target_file="$CONVERSATIONS_DIR/$(basename "$pending_file")"
    if [ -f "$target_file" ] && [ "$pending_file" -ot "$target_file" ]; then
      rm -f "$pending_file"
      continue
    fi
    if mv "$pending_file" "$target_file" 2>/dev/null; then
      printf '%s\n' "sync: pendente aplicado em $target_file" >&2
    fi
  done < <(find "$QUEUE_DIR" -maxdepth 1 -type f -name '*.md' -print0 2>/dev/null)
}

sync_session() {
  local session_file="$1"
  local session_name
  local session_id
  local timestamp
  local title
  local note_file
  local pending_file
  local temp_file
  local resolution_file

  [ -f "$session_file" ] || return 0

  session_name="${session_file##*/}"
  session_name="${session_name%.jsonl}"
  session_id="$(printf '%s' "$session_name" | sed -E 's/.*-([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/\1/')"
  if [ "$session_id" = "$session_name" ] || [ -z "$session_id" ]; then
    session_id="$(session_id_for "$session_file")"
  fi
  [ -n "$session_id" ] || return 0

  note_file="$CONVERSATIONS_DIR/${session_name}.md"

  if [ -f "$note_file" ] && [ "$session_file" -ot "$note_file" ]; then
    return 0
  fi
  pending_file="$(pending_file_for "$note_file")"
  if [ -f "$pending_file" ] && [ "$session_file" -ot "$pending_file" ]; then
    return 0
  fi

  timestamp="$(session_timestamp_for "$session_file")"
  [ -n "$timestamp" ] || timestamp="$(stat -f '%Sm' -t '%Y-%m-%dT%H:%M:%S' "$session_file")"

  title="$(session_title_for "$session_file")"
  [ -n "$title" ] || title='Conversa sem título'

  temp_file="$(mktemp /private/tmp/codex-obsidian-note.XXXXXX)"
  resolution_file="$(mktemp /private/tmp/codex-obsidian-resolution.XXXXXX)"

  if ! jq -e . "$session_file" >/dev/null 2>&1; then
    rm -f "$temp_file" "$resolution_file"
    return 0
  fi

  last_agent_message_for "$session_file" > "$resolution_file"

  {
    printf '%s\n' '---'
    printf '%s\n' 'type: conversa-codex'
    printf '%s\n' "thread_id: $session_id"
    printf '%s\n' "started: $timestamp"
    printf '%s\n' 'source: codex-local-session'
    printf '%s\n' 'tags: [conversa, codex, resolução, captura-automática]'
    printf '%s\n' '---'
    printf '\n'
    printf '%s\n' "# $title"
    printf '\n'
    printf '%s\n' '> Captura automática do histórico local do Codex. A última resposta do agente aparece em “Resolução / resultado”.'
    printf '\n'
    printf '%s\n' '## Resolução / resultado'
    printf '\n'
    if [ -s "$resolution_file" ]; then
      sed -e 's/^/> /' "$resolution_file"
    else
      printf '%s\n' '_A sessão ainda não possui uma resposta final registrada._'
    fi
    printf '\n'
    printf '%s\n' '## Histórico da conversa'
    printf '\n'
  } > "$temp_file"

  jq -r '
    select(.type == "event_msg" and (.payload.type == "user_message" or .payload.type == "agent_message"))
    | if .payload.type == "user_message" then
        "### Usuário\n\n" + (.payload.message // "")
      else
        "### Codex\n\n" + (.payload.message // "")
      end
    | . + "\n"
  ' "$session_file" >> "$temp_file" 2>/dev/null || true

  printf '\n%s\n' '---' >> "$temp_file"
  printf '%s\n' '*Gerado por `scripts/sync-codex-chats-to-obsidian.sh`.*' >> "$temp_file"

  mkdir -p "$CONVERSATIONS_DIR"
  install_note "$temp_file" "$note_file" || printf '%s\n' "sync: temporário preservado em $temp_file" >&2
  rm -f "$resolution_file"
}

sync_all() {
  [ -d "$CODEX_SESSIONS_DIR" ] || return 0
  flush_pending
  while IFS= read -r session_file; do
    sync_session "$session_file"
  done < <(find "$CODEX_SESSIONS_DIR" -type f -name '*.jsonl' -print | LC_ALL=C sort)
}

sync_conversations_index() {
  local index_file="$CONVERSATIONS_DIR/INDEX.md"
  local temp_file
  temp_file="$(mktemp /private/tmp/codex-obsidian-index.XXXXXX)"

  {
    printf '%s\n' '# Conversas do Codex — Índice automático'
    printf '\n'
    printf '%s\n' '> Uma nota por sessão local. A resolução fica dentro de cada nota, na seção “Resolução / resultado”.'
    printf '\n'
    while IFS= read -r -d '' note_file; do
      note_path="${note_file#"$ROOT/"}"
      note_name="${note_path%.md}"
      label="${note_name##*/}"
      printf '%s\n' "- [[${note_name}|${label}]]"
    done < <(find "$CONVERSATIONS_DIR" -maxdepth 1 -type f -name '*.md' ! -name 'INDEX.md' -print0 | LC_ALL=C sort -z)
  } > "$temp_file"

  if [ -f "$index_file" ] && cmp -s "$temp_file" "$index_file"; then
    rm -f "$temp_file"
  else
    install_note "$temp_file" "$index_file" || printf '%s\n' "sync: índice temporário preservado em $temp_file" >&2
  fi
}

watch_sessions() {
  while true; do
    sync_all
    sleep "$POLL_SECONDS"
  done
}

mkdir -p "$CONVERSATIONS_DIR"

case "${1:---watch}" in
  --once)
    sync_all
    sync_conversations_index
    ;;
  --watch)
    while true; do
      sync_all
      sync_conversations_index
      sleep "$POLL_SECONDS"
    done
    ;;
  --file)
    [ "$#" -eq 2 ] || { usage >&2; exit 2; }
    flush_pending
    sync_session "$2"
    sync_conversations_index
    ;;
  -h|--help)
    usage
    ;;
  *)
    usage >&2
    exit 2
    ;;
esac
