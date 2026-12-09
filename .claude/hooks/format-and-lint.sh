#!/usr/bin/env bash
set -u

file=$(jq -r '.tool_input.file_path // .tool_response.filePath // empty')
[ -n "$file" ] && [ -f "$file" ] || exit 0
cd "$CLAUDE_PROJECT_DIR" || exit 0

npx --no-install prettier --write --ignore-unknown --log-level warn "$file" >&2

case "$file" in
  "$CLAUDE_PROJECT_DIR"/src/*.ts | "$CLAUDE_PROJECT_DIR"/src/*.tsx) ;;
  *) exit 0 ;;
esac

touch .claude/.checks-pending

if ! output=$(npx --no-install eslint --max-warnings 0 "$file" 2>&1); then
  printf 'ESLint failed for %s:\n%s\n' "$file" "$output" >&2
  exit 2
fi
