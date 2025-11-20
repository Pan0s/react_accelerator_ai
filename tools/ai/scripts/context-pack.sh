#!/usr/bin/env bash
set -euo pipefail

ROOT="$(git rev-parse --show-toplevel 2>/dev/null || pwd)"
OUT="$ROOT/.ai/context-pack.md"
CFG="$ROOT/tools/ai/config/agent.config.yaml"

mkdir -p "$ROOT/.ai"
: > "$OUT"

# Snapshot section
{
  echo "# Repo Snapshot"
  echo
  if [ -d "$ROOT/apps" ]; then
    echo "apps/"
    (cd "$ROOT" && ls -1 apps || true)
  fi
  echo
  if [ -d "$ROOT/packages" ]; then
    echo "packages/"
    (cd "$ROOT" && ls -1 packages || true)
  fi
  echo
} >> "$OUT"

# Concatenate context files defined in the config
while IFS= read -r file; do
  [ -n "$file" ] || continue
  [ -f "$ROOT/$file" ] || continue
  printf "\n---\n\n# %s\n\n" "$(basename "$file")" >> "$OUT"
  cat "$ROOT/$file" >> "$OUT"
  echo >> "$OUT"
done < <(awk '/^[[:space:]]-[[:space:]]tools\/ai\/context\//{sub(/^[[:space:]]-[[:space:]]/, "", $0); print}' "$CFG")

echo "Context pack written to $OUT"
